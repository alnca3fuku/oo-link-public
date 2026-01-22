import { ChatHistoryWithMessages } from "../../domain/models"
import { IChatHistoryRepository, NewMessage } from "../../domain/repositories/IChatHistoryRepository"
import { prisma } from "@/infrastructure/db/prisma"

export class ChatHistoryRepository implements IChatHistoryRepository {
  async findAllByUserId(userId: string) {
    return await prisma.chatHistory.findMany({
      where: { userId: userId },
      orderBy: { updatedAt: "desc" },
    })
  }

  async findWithMessagesByIdAndUserId(id: string, userId: string) {
    return await prisma.chatHistory.findUnique({
      where: { id, userId },
      include: {
        messages: {
          orderBy: { createdAt: "asc" }
        }
      },
    })
  }

  async findWithMessagesOrCreate(
    id?: string,
    label?: string,
    userId?: string,
    chatAppId?: number
  ): Promise<ChatHistoryWithMessages> {
    if (typeof id === "string") {
      return await prisma.chatHistory.findUniqueOrThrow({
        where: { id },
        include: {
          messages: {
            orderBy: { createdAt: "asc" }
          }
        },
      })
    }
    if (typeof label !== "string" || typeof userId !== "string" || typeof chatAppId !== "number") {
      throw new Error("Invalid parameters passed.")
    }
    const newHistory = await prisma.chatHistory.create({
      data: { label, userId, chatAppId },
    })
    return { ...newHistory, messages: [] }
  }

  async saveWithMessages(
    id: string,
    messages: NewMessage[],
    chatAppId?: number
  ): Promise<ChatHistoryWithMessages> {
    return await prisma.$transaction(async (tx) => {
      const newMessages = await tx.chatHistoryMessage.createManyAndReturn({
        data: messages.map(message => {
          const { ioType, content, fullContent, finishReason, modelId, modelName, usageMetadata } = message
          return {
            content: content,
            fullContent: fullContent ?? content,
            ioType,
            finishReason: finishReason ?? null,
            historyId: id,
            modelId: modelId ?? null,
            modelName: modelName ?? null,
            usageMetadata: usageMetadata ?? {},
          }
        })
      })
      const history = await tx.chatHistory.update({
        where: { id },
        data: {
          chatAppId,
          updatedAt: newMessages[0].updatedAt
        }
      })
      return { ...history, messages: newMessages }
    },
    {
      maxWait: 10000,
      timeout: 30000,
    })
  }
}