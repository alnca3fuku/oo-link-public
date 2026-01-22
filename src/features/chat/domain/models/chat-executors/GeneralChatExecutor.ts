import { ChatApp, ChatHistoryMessage, ChatHistoryWithMessages, GenAIModel } from "@/features/chat/domain/models"
import { AIMessage, AIMessageChunk, BaseMessage, HumanMessage, MessageStructure } from "@langchain/core/messages"
import { ChatOpenAI, ChatOpenAIFields } from "@langchain/openai"
import { ChatGoogleGenerativeAI, GoogleGenerativeAIChatInput } from "@langchain/google-genai"
import { BaseMessagePromptTemplateLike, ChatPromptTemplate } from "@langchain/core/prompts"
import { RunnablePassthrough, RunnableSequence } from "@langchain/core/runnables"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client"
import { logger } from "@/infrastructure/logger"
import { IChatExecutor } from "./IChatExecutor"
import { IChatHistoryRepository, NewMessage } from "../../repositories/IChatHistoryRepository"

export type ChatReadableResponseData = {
  type: "chunk" | "completed"
  text?: string
  history?: ChatHistoryWithMessages
}

export class GeneralChatExecutor implements IChatExecutor {
  private readonly chatHistoryRepository: IChatHistoryRepository
  private readonly userId: string
  private readonly inputs: { key: string, content: string }[]
  private readonly isNewChat: boolean
  private readonly history: ChatHistoryWithMessages
  private readonly model: GenAIModel
  private readonly chatApp: ChatApp
  private readonly tools: string[]

  constructor(
    chatHistoryRepository: IChatHistoryRepository,
    userId: string,
    inputs: { key: string, content: string }[],
    isNewChat: boolean,
    history: ChatHistoryWithMessages,
    model: GenAIModel,
    chatApp: ChatApp,
    tools: string[],
  ) {
    this.chatHistoryRepository = chatHistoryRepository
    this.userId = userId
    this.inputs = inputs
    this.isNewChat = isNewChat
    this.history = history
    this.model = model
    this.chatApp = chatApp
    this.tools = tools
  }

  private getMessages(historyMessages: ChatHistoryMessage[]) {
    const messages: (HumanMessage<MessageStructure> | AIMessage<MessageStructure>)[] = []
    historyMessages.forEach(message => {
      const { fullContent, content, ioType } = message
      if (ioType === "error") {
        messages.splice(0)
      }
      if (ioType === "input") {
        messages.push(new HumanMessage({ content: fullContent || content || "" }))
      }
      if (ioType === "output") {
        messages.push(new AIMessage({ content: fullContent || content || ""}))
      }
    })

    return messages
  }

  private getOpenAIModelSetting(): ChatOpenAIFields {
    const modelName = this.model.name
    if (["gpt-5", "gpt-5.1"].includes(modelName)) {
      return {
        model: modelName,
        maxCompletionTokens: 128000,
        useResponsesApi: true,
      }
    } else if (modelName === "gpt-4.1") {
      return {
        model: "gpt-4.1",
        maxCompletionTokens: 128000,
        verbosity: "medium",
        useResponsesApi: true,
      }
    } else if (modelName === "gpt-4.1-nano") {
      return {
        model: "gpt-4.1-nano",
        maxCompletionTokens: 4096,
        useResponsesApi: true,
      }
    }
    throw new Error("Failed to initialize ChatOpenAIFields setting.")
  }

  private getGoogleModelSetting(): GoogleGenerativeAIChatInput {
    const modelName = this.model.name
    if (["gemini-3-pro-preview", "gemini-2.5-pro", "gemini-2.5-flash"].includes(modelName)) {
      return {
        model: modelName,
        temperature: 1,
        maxRetries: 2,
        apiVersion: "v1alpha",
      }
    }
    throw new Error("Failed to initialize GoogleGenerativeAIChat setting.")
  }

  private getChatModel() {
    let chatModel
    const hasTools = this.tools.length !== 0
    if (this.model.serviceName === "ChatGPT") {
      const bindingTools = this.tools.map(tool => {
        if (tool === "web") {
          return { type: "web_search" }
        }
        throw new Error("Tool is invalid.")
      })
      chatModel = hasTools
        ? new ChatOpenAI(this.getOpenAIModelSetting()).bindTools(bindingTools)
        : new ChatOpenAI(this.getOpenAIModelSetting())
    } else if (this.model.serviceName === "Gemini") {
      const bindingTools = this.tools.map(tool => {
        if (tool === "web") {
          return {google_search: {}}
        }
        throw new Error("Tool is invalid.")
      })
      chatModel = hasTools
        ? new ChatGoogleGenerativeAI(this.getGoogleModelSetting()).bindTools(bindingTools)
        : new ChatGoogleGenerativeAI(this.getGoogleModelSetting())
    }
    if (!chatModel) {
      throw new Error("Chat model setting is invalid.")
    }
    return chatModel
  }

  /** チャット処理を実行する */
  public async execute() {
    const { userId, history, inputs, model, chatApp, getGeminiCitation, chatHistoryRepository } = this
    const { id: modelId, name: modelName } = model
    const chatHistory = this.getMessages(history.messages)
    const chatModel = this.getChatModel()

    // 履歴を含めたプロンプトの生成
    const systemPrompt: BaseMessagePromptTemplateLike = ["system", this.chatApp.promptPersona] // ペルソナ
    const promptHistory: BaseMessagePromptTemplateLike = ["placeholder", "{chat_history}"] // 履歴
    const humanPrompt: BaseMessagePromptTemplateLike = ["human", this.isNewChat ? this.chatApp.promptTemplate : "{input}"] // プロンプト（2回目以降は素のプロンプト）

    const chatChain = RunnableSequence.from([
      RunnablePassthrough.assign({
        chat_history: ({ chat_history }: { chat_history: BaseMessage[] }) => (chat_history)
      }),
      ChatPromptTemplate.fromMessages([systemPrompt, promptHistory, humanPrompt]),
      chatModel,
    ])

    // チャット履歴保存用の入力プロンプト文字列取得
    const input = inputs.reduce((prev, input) => (input.key === "input" ? input.content : prev), "")
    const inputPrompt = await ChatPromptTemplate.fromMessages([humanPrompt]).invoke({ input })
    const inputFullContent = inputPrompt.messages[0].text

    const ioMessages: NewMessage[] = []
    ioMessages.push({ ioType: "input", content: input, fullContent: inputFullContent, modelId, modelName })

    // チャット実行処理
    const encoder = new TextEncoder()
    return new ReadableStream<Uint8Array<ArrayBuffer>>({
      async start(controller) {
        let finalChunk: AIMessageChunk<MessageStructure> | undefined
        const sendEvent = (payload: ChatReadableResponseData) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`))
        }
        try {
          const chainStream = await chatChain.stream({
            chat_history: chatHistory,
            input,
          } as { chat_history: BaseMessage[], input: string })

          for await (const chunk of chainStream) {
            finalChunk = finalChunk ? finalChunk.concat(chunk) : chunk
            const textChunk = chunk.text || ""
            if (textChunk.length > 0) {
              // テキストがあればテキストデータを送信する
              sendEvent({ type: "chunk", text: textChunk })
            }
          }

          if (!finalChunk || finalChunk.text === "") {
            // レスポンスが返ってきていないのでエラー判定
            const content = "回答の取得に失敗しました。\n#### ヒント\n\n- 使用できるトークン数が上限に達している可能性があります。"
            const usageMetadata = finalChunk?.usage_metadata
            ioMessages.push({ ioType: "error", content, modelId, modelName, usageMetadata })
          } else {
            // 回答が正常終了した場合のみ回答データ保存
            const citation = getGeminiCitation(finalChunk)
            if (citation) {
              sendEvent({ type: "chunk", text: citation })
            }
            const content = citation ? `${finalChunk.text}${citation}` : finalChunk.text
            const usageMetadata = finalChunk?.usage_metadata
            ioMessages.push({ ioType: "output", content, modelId, modelName, usageMetadata })
          }

          logger("info", `Completed chat conversation. [historyId: ${history.id}]`, {
            userId,
            filename: __filename,
          })
        } catch (error) {
          logger("error", `Failed to complete chat conversation. [historyId: ${history.id}]`, {
            userId,
            filename: __filename,
            error,
          })
          let errorMessage = ""
          if (error instanceof PrismaClientKnownRequestError) {
            errorMessage = "回答の取得に失敗しました。\n#### ヒント\n\n- 処理が完了しませんでした。可能な限り回答が短くなるよう調整してください。"
          } else if (error && typeof error === "object" && "status" in error && error.status === 429) {
            errorMessage = "回答の取得に失敗しました。\n#### ヒント\n\n- モデルまたはトークンの使用量が上限に達した可能性があります。"
          } else {
            errorMessage = "回答の取得に失敗しました。\n#### ヒント\n\n- アクセスできない機能を使用している可能性があります。"
          }
          // 途中まで回答生成されてエラーになった場合は中断した回答結果も保存
          if (finalChunk) {
            ioMessages.push({ ioType: "output", content: finalChunk.text, modelId, modelName })
          }
          ioMessages.push({ ioType: "error", content: errorMessage, modelId, modelName })
        } finally {
          const updatedHistory = await chatHistoryRepository.saveWithMessages(
            history.id,
            ioMessages,
            chatApp.id
          )
          sendEvent({ type: "completed", history: updatedHistory })
          controller.close()
        }
      }
    })
  }

  /** 回答生成後、Geminiの参照が見つかる場合は string / 見つからなければ undefined を返す */
  private getGeminiCitation(finalChunk: AIMessageChunk<MessageStructure>): string | undefined {
    if (
      finalChunk.response_metadata.groundingMetadata &&
      typeof finalChunk.response_metadata.groundingMetadata === "object" &&
      "groundingChunks" in finalChunk.response_metadata.groundingMetadata &&
      Array.isArray(finalChunk.response_metadata.groundingMetadata.groundingChunks)
    ) {
      const citations = ["---", "**参照**"]
      const urls = finalChunk.response_metadata.groundingMetadata.groundingChunks
      urls.forEach(web => {
        if (
          "web" in web &&
          "uri" in web.web &&
          "title" in web.web
        ) {
          const { uri, title } = web.web
          citations.push(`\n- [${title}](${uri})`)
        }
      })
      const citationStr = `\n\n${citations.join("\n")}`
      return citationStr
    }
    return undefined
  }
}