import { ChatAppRepository } from "@/features/chat/infrastructure/repositories/ChatAppRepository"
import { ChatHistoryRepository } from "@/features/chat/infrastructure/repositories/ChatHistoryRepository"
import { GenAIModelRepository } from "@/features/chat/infrastructure/repositories/GenAIModelRepository"
import { IShowNewChatUsecase, ShowNewChatUsecase } from "../ShowNewChatUsecase"

type Name = "ShowNewChatUsecase"
export function createShowNewChatUsecase(name: Name = "ShowNewChatUsecase"): IShowNewChatUsecase {
  if (name === "ShowNewChatUsecase") {
    return new ShowNewChatUsecase(
      new ChatHistoryRepository(),
      new ChatAppRepository(),
      new GenAIModelRepository(),
    )
  }
  throw new Error("Invalid usecase name passed.")
}