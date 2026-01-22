import React from "react"
import { getAuthorizedUser } from "@/infrastructure/data/auth"
import { redirect } from "next/navigation"
import ChatContent from "@/features/chat/presentation/components/ChatContent"
import { createShowChatHistoryUsecase } from "@/features/chat/usecases/factories/createShowChatHistoryUsecase"

type Props = {
  params: Promise<{ historyId: string }>
}

export default async function ChatHistoryPage({ params }: Props) {
  const user = await getAuthorizedUser()
  if (!user) redirect("/sign-in")
  
  const { historyId } = await params
  const showChatHistoryUsecase = createShowChatHistoryUsecase()
  const {
    chatHistory: history,
    chatHistories: histories,
    genAIModels,
    chatApps,
  } = await showChatHistoryUsecase.execute(historyId, user.id)

  // 現在のモデルを取得
  const currentModelName = history?.messages.reduce((prev, message) => {
    const { modelName } = message
    if (!modelName) return prev
    return modelName
  }, "") ?? ""
  const currentModel = genAIModels.find(model => {
    return currentModelName === model.name
  })
  // 現在のチャットアプリを取得
  const currentChatApp = chatApps.find(chatApp => {
    return history?.chatAppId === chatApp.id
  })

  return (
    <ChatContent
      isNewChat={false}
      history={history ?? undefined}
      histories={histories}
      genAIModels={genAIModels}
      chatApps={chatApps}
      currentModel={currentModel}
      currentChatApp={currentChatApp}
    />
  )
}
