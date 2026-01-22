import type { ChatApp, ChatHistory, ChatHistoryMessage, GenAIModel } from "../../../../../prisma/generated/prisma/client"

export { ChatApp, ChatHistory, ChatHistoryMessage, GenAIModel }
export type ChatHistoryWithMessages = ChatHistory & {
  messages: ChatHistoryMessage[]
}