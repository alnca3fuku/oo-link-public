import { ChatApp, ChatHistory, ChatHistoryWithMessages, GenAIModel } from "@/features/chat/domain/models"
import { IChatAppRepository } from "@/features/chat/domain/repositories/IChatAppRepository"
import { IChatHistoryRepository } from "../domain/repositories/IChatHistoryRepository"
import { IGenAIModelRepository } from "../domain/repositories/IGenAIModelRepository"

type ExecuteResponseType = {
  chatHistories: ChatHistory[]
  chatHistory: ChatHistoryWithMessages | null
  chatApps: ChatApp[]
  genAIModels: GenAIModel[]
}

export interface IShowChatHistoryUsecase {
  execute(historyId: string, userId: string): Promise<ExecuteResponseType>
}

export class ShowChatHistoryUsecase implements IShowChatHistoryUsecase {
  private readonly chatHistoryRepository: IChatHistoryRepository
  private readonly chatAppRepository: IChatAppRepository
  private readonly genAIModelRepository: IGenAIModelRepository

  constructor(
    chatHistoryRepository: IChatHistoryRepository,
    chatAppRepository: IChatAppRepository,
    genAIModelRepository: IGenAIModelRepository
  ) {
    this.chatAppRepository = chatAppRepository
    this.chatHistoryRepository = chatHistoryRepository
    this.genAIModelRepository = genAIModelRepository
  }

  async execute(historyId: string, userId: string): Promise<ExecuteResponseType> {
    const chatApps = await this.chatAppRepository.findAllByUserId(userId)
    const genAIModels = await this.genAIModelRepository.findAll()
    const chatHistories = await this.chatHistoryRepository.findAllByUserId(userId)
    const chatHistory = await this.chatHistoryRepository.findWithMessagesByIdAndUserId(historyId, userId)
    return { chatApps, genAIModels, chatHistories, chatHistory }
  }
}