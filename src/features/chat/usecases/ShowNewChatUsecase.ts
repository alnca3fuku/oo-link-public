import { ChatApp, ChatHistory, GenAIModel } from "@/features/chat/domain/models"
import { IChatAppRepository } from "@/features/chat/domain/repositories/IChatAppRepository"
import { IChatHistoryRepository } from "../domain/repositories/IChatHistoryRepository"
import { IGenAIModelRepository } from "../domain/repositories/IGenAIModelRepository"

type ExecuteResponseType = {
  chatHistories: ChatHistory[]
  chatApps: ChatApp[]
  genAIModels: GenAIModel[]
}

export interface IShowNewChatUsecase {
  execute(userId: string): Promise<ExecuteResponseType>
}

export class ShowNewChatUsecase implements IShowNewChatUsecase {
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

  async execute(userId: string): Promise<ExecuteResponseType> {
    const chatApps = await this.chatAppRepository.findAllByUserId(userId)
    const genAIModels = await this.genAIModelRepository.findAll()
    const chatHistories = await this.chatHistoryRepository.findAllByUserId(userId)
    return { chatApps, genAIModels, chatHistories }
  }
}