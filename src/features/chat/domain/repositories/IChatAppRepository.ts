import { ChatApp } from "@/features/chat/domain/models"

export interface IChatAppRepository {
  findAllByUserId(
    userId: string,
    isPublic?: boolean,
    sort?: "asc"|"desc"
  ): Promise<ChatApp[]>
  findById(id: number): Promise<ChatApp|null>
}