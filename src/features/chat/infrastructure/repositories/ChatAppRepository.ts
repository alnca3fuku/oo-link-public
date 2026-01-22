import { IChatAppRepository } from "@/features/chat/domain/repositories/IChatAppRepository"
import { ChatApp } from "@/features/chat/domain/models"
import { prisma } from "@/infrastructure/db/prisma"

export class ChatAppRepository implements IChatAppRepository {
  async findAllByUserId(
    userId: string,
    isPublic: boolean = true,
    sort: "asc"|"desc" = "asc",
  ): Promise<ChatApp[]> {
    return await prisma.chatApp.findMany({
      where: {
        OR: [{ isPublic }, { createdBy: userId }]
      },
      orderBy: { sort },
    })
  }

  async findById(id: number): Promise<ChatApp | null> {
    return await prisma.chatApp.findUnique({
      where: { id }
    })
  }
}