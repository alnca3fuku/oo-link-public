"use client"

import Laptop from "./laptop/Laptop"
import { useEffect, useMemo, useState } from "react"
import { useModel } from "@/features/chat/presentation/components/providers/ModelProvider"
import { useChatApp } from "@/features/chat/presentation/components/providers/ChatAppProvider"
import { useChatApps } from "@/features/chat/presentation/components/providers/ChatAppsProvider"
import { useModels } from "@/features/chat/presentation/components/providers/ModelsProvider"
import { useHistories } from "@/features/chat/presentation/components/providers/HistoriesProvider"
import { useHistoryMessages } from "@/features/chat/presentation/components/providers/HistoryMessagesProvider"
import { useHistory } from "@/features/chat/presentation/components/providers/HistoryProvider"
import SmartPhone from "./sp/SmartPhone"
import { ChatApp, ChatHistory, GenAIModel, ChatHistoryWithMessages } from "@/features/chat/domain/models"

type Props = {
  isNewChat: boolean
  histories: ChatHistory[]
  history?: ChatHistoryWithMessages|null
  genAIModels: GenAIModel[]
  chatApps: ChatApp[]
  currentModel?: GenAIModel
  currentChatApp?: ChatApp
}

export default function ChatContent({
  isNewChat,
  histories,
  history = null,
  genAIModels,
  chatApps,
  currentModel,
  currentChatApp,
}: Props) {
  const [initial, setInitial] = useState(true)
  const { setModel } = useModel()
  const { setChatApp } = useChatApp()
  const { setChatApps } = useChatApps()
  const { setModels } = useModels()
  const { setHistory } = useHistory()
  const { setHistories } = useHistories()
  const { setHistoryMessages } = useHistoryMessages()

  const chatHistoryMessages = useMemo(() => {
    return history?.messages ?? []
  }, [history])
  
  // コンテキストの初期値設定
  useEffect(() => {
    if (initial) {
      setModel(currentModel || genAIModels[0] || null)
      setChatApp(currentChatApp || chatApps[0] || null)
      setChatApps(chatApps)
      setModels(genAIModels)
      setHistory(history)
      setHistories(histories)
      setHistoryMessages(chatHistoryMessages)

      setInitial(false)
    }
  }, [
    initial,
    chatApps,
    currentChatApp,
    genAIModels,
    currentModel,
    history,
    histories,
    chatHistoryMessages,
    setChatApp,
    setModel,
    setChatApps,
    setModels,
    setHistory,
    setHistories,
    setHistoryMessages,
  ])

  return (<>
    <div className="hidden md:block w-full h-full">
      <Laptop
        isNewChat={isNewChat}
        historyMessageLength={chatHistoryMessages.length}
      />
    </div>
    <div className="md:hidden w-full h-full">
      <SmartPhone
        isNewChat={isNewChat}
        historyMessageLength={chatHistoryMessages.length}
      />
    </div>
  </>)
}