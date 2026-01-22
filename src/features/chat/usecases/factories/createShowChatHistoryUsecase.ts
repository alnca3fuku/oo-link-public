import { ChatAppRepository } from "@/features/chat/infrastructure/repositories/ChatAppRepository"
import { ChatHistoryRepository } from "@/features/chat/infrastructure/repositories/ChatHistoryRepository"
import { GenAIModelRepository } from "@/features/chat/infrastructure/repositories/GenAIModelRepository"
import { IShowChatHistoryUsecase, ShowChatHistoryUsecase } from "../ShowChatHistoryUsecase"

type Name = "ShowChatHistoryUsecase"
export function createShowChatHistoryUsecase(name: Name = "ShowChatHistoryUsecase"): IShowChatHistoryUsecase {
  if (name === "ShowChatHistoryUsecase") {
    return new ShowChatHistoryUsecase(
      new ChatHistoryRepository(),
      new ChatAppRepository(),
      new GenAIModelRepository(),
    )
  }
  throw new Error("Invalid usecase name passed.")
}