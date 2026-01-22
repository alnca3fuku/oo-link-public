import { ChatHistoryRepository } from "@/features/chat/infrastructure/repositories/ChatHistoryRepository"
import { IConversationUsecase, ConversationUsecase } from "../ConversationUsecase"
import { ChatAppRepository } from "../../infrastructure/repositories/ChatAppRepository"
import { GenAIModelRepository } from "../../infrastructure/repositories/GenAIModelRepository"

type Name = "ConversationUsecase"
export function createConversationUsecase(name: Name = "ConversationUsecase"): IConversationUsecase {
  if (name === "ConversationUsecase") {
    return new ConversationUsecase(
      new ChatHistoryRepository(),
      new ChatAppRepository(),
      new GenAIModelRepository(),
    )
  }
  throw new Error("Invalid usecase name passed.")
}