import { User } from "@supabase/supabase-js"
import { GeneralChatExecutor } from "../domain/models/chat-executors/GeneralChatExecutor"
import { CustomZodError } from "@/server/api/types/error"
import { ChatApp, ChatHistoryWithMessages, GenAIModel } from "@/features/chat/domain/models"
import { IChatHistoryRepository } from "../domain/repositories/IChatHistoryRepository"
import { IChatAppRepository } from "../domain/repositories/IChatAppRepository"
import { IGenAIModelRepository } from "../domain/repositories/IGenAIModelRepository"
import { logger } from "@/infrastructure/logger"
import { ChatAgent } from "../domain/models/chat-executors/ChatAgent"
import { IChatExecutor } from "../domain/models/chat-executors/IChatExecutor"

export type ConversationUsecaseResponse = 
  { success: false, status: number, errors: CustomZodError[], history?: ChatHistoryWithMessages } |
  { success: true, responseStream: ReadableStream }


export interface IConversationUsecase {
  execute(
    inputs: { key: string, content: string }[],
    historyId: string | null,
    modelId: number,
    chatAppId: number,
    tools: string[],
    user: User,
  ): Promise<ConversationUsecaseResponse>
}

export class ConversationUsecase implements IConversationUsecase {
  private readonly chatHistoryRepository: IChatHistoryRepository
  private readonly chatAppRepository: IChatAppRepository
  private readonly genAIModelRepository: IGenAIModelRepository

  constructor(
    chatHistoryRepository: IChatHistoryRepository,
    chatAppRepository: IChatAppRepository,
    genAIModelRepository: IGenAIModelRepository
  ) {
    this.chatHistoryRepository = chatHistoryRepository
    this.chatAppRepository = chatAppRepository
    this.genAIModelRepository = genAIModelRepository
  }

  async execute(
    inputs: { key: string, content: string }[],
    historyId: string | null,
    modelId: number,
    chatAppId: number,
    tools: string[],
    user: User,
  ): Promise<ConversationUsecaseResponse> {
    try {
      const content: string = inputs.reduce((prev, input) => {
        return input.key === "input" ? input.content : prev
      }, "")
      const label = content.substring(0, 127)
      const userId = user.id
      const isAgent = Array.isArray(tools)
        && tools.length !== 0
        && tools.includes("tavily")
      
      const isNewChat = !historyId
      const chatApp = await this.chatAppRepository.findById(chatAppId)
      const model = await this.genAIModelRepository.findById(modelId)
      const history = await this.chatHistoryRepository.findWithMessagesOrCreate(historyId ?? undefined, label, userId, chatAppId)
      
      if (!model || !chatApp) {
        const preCheckMessages: string[] = []
        if (!model) {
          preCheckMessages.push("モデルが見つかりません。")
        }
        if (!chatApp) {
          preCheckMessages.push("チャットアプリが見つかりません。")
        }
        const errorInfo = await this.getPreCheckError(preCheckMessages, content, model, chatApp, history)
        return { success: false, status: 400, ...errorInfo }
      }


      const chatExecutor = this.createChatExecutor(
        isAgent,
        userId,
        inputs,
        isNewChat,
        history,
        model,
        chatApp,
        tools
      )
      // チャット実行処理
      const stream = await chatExecutor.execute()
      return { success: true, responseStream: stream }
    } catch (error) {
      logger("error", "Failed to complete chat conversation.", {
        userId: user.id,
        filename: __filename,
        error,
      })
      return {
        success: false,
        status: 500,
        errors: [{ name: "root", errors: ["チャット実行中にエラーが発生しました。"] }]
      }
    }
  }

  /** 必要情報が足りない場合に返すパラメータの作成 */
  private async getPreCheckError(
    errorMessages: string[],
    content: string,
    model: GenAIModel | null,
    chatApp: ChatApp | null,
    history: ChatHistoryWithMessages,
  ) {
    const errorMessageStr = errorMessages.reduce((prev, currentMessage) => {
      return `${prev}\n- ${currentMessage}`
    }, "回答の取得に失敗しました。")

    const newMessages = [
      { ioType: "input", content, modelId: model?.id, modelName: model?.name },
      { ioType: "error", content: errorMessageStr, modelId: model?.id, modelName: model?.name }
    ]

    // チャット実行処理前にエラーの場合は別でエラーメッセージ保存
    const updatedHistory = await this.chatHistoryRepository.saveWithMessages(
      history.id,
      newMessages,
      chatApp?.id
    )

    const errors = [{ name: "root", errors: errorMessages }]

    return { errors, history: updatedHistory }
  }

  private createChatExecutor(
    isAgent: boolean,
    userId: string,
    inputs: { key: string, content: string }[],
    isNewChat: boolean,
    history: ChatHistoryWithMessages,
    model: GenAIModel,
    chatApp: ChatApp,
    tools: string[],
  ): IChatExecutor {
    if (isAgent) {
      return new ChatAgent(
        this.chatHistoryRepository,
        userId,
        inputs,
        isNewChat,
        history,
        model,
        chatApp,
        tools
      )
    } else {
      return new GeneralChatExecutor(
        this.chatHistoryRepository,
        userId,
        inputs,
        isNewChat,
        history,
        model,
        chatApp,
        tools
      )
    }
  }
}