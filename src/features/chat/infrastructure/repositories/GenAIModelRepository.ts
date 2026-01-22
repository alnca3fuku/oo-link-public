import { GenAIModel } from "@/features/chat/domain/models"
import { prisma } from "@/infrastructure/db/prisma"
import { IGenAIModelRepository } from "../../domain/repositories/IGenAIModelRepository"

export class GenAIModelRepository implements IGenAIModelRepository {
  async findAll(): Promise<GenAIModel[]> {
    return await prisma.genAIModel.findMany({
      orderBy: { sort: "asc" },
    })
  }

  async findById(id: number): Promise<GenAIModel | null> {
    return await prisma.genAIModel.findUnique({
      where: { id }
    })
  }
}