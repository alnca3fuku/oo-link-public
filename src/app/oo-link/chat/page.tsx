import { getAuthorizedUser } from "@/infrastructure/data/auth"
import { redirect } from "next/navigation"
import ChatContent from "@/features/chat/presentation/components/ChatContent"
import { createShowNewChatUsecase } from "@/features/chat/usecases/factories/createShowNewChatUsecase"

export default async function ChatPage() {
  const user = await getAuthorizedUser()
  if (!user) redirect("/sign-in")
  
  const showNewChatUsecase = createShowNewChatUsecase()
  const { chatHistories: histories, genAIModels, chatApps } = await showNewChatUsecase.execute(user.id)

  return (
    <ChatContent
      isNewChat={true}
      histories={histories}
      genAIModels={genAIModels}
      chatApps={chatApps}
    />
  )
}
