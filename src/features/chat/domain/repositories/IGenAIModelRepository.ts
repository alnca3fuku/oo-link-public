import { GenAIModel } from "@/features/chat/domain/models"

export interface IGenAIModelRepository {
  findAll(): Promise<GenAIModel[]>
  findById(id: number): Promise<GenAIModel | null>
}