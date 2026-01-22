import { ChatHistory, ChatHistoryWithMessages } from "@/features/chat/domain/models"
import { UsageMetadata } from "@langchain/core/messages"

export type NewMessage = {
  ioType: string
  content: string
  fullContent?: string
  finishReason?: string
  modelId?: number
  modelName?: string
  usageMetadata?: UsageMetadata
}

export interface IChatHistoryRepository {
  findAllByUserId(userId: string): Promise<ChatHistory[]>
  findWithMessagesByIdAndUserId(id: string, userId: string): Promise<ChatHistoryWithMessages|null>
  findWithMessagesOrCreate(id?: string, label?: string, userId?: string, chatAppId?: number ): Promise<ChatHistoryWithMessages>
  saveWithMessages(
    id: string,
    messages: NewMessage[],
    chatAppId?: number,
  ): Promise<ChatHistoryWithMessages>
}