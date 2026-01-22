"use client"

import { FaExclamationTriangle } from "react-icons/fa"
import Messages from "./Messages"
import ChatForm from "./ChatForm"
import { useEffect, useRef, useState } from "react"
import { useHistoryMessages } from "@/features/chat/presentation/components/providers/HistoryMessagesProvider"
import { useHistory } from "@/features/chat/presentation/components/providers/HistoryProvider"
import ChatHistoryDrawer from "./ChatHistoryDrawer"
import ChatSettingDrawer from "./ChatSettingDrawer"

type Props = {
  isNewChat: boolean
  historyMessageLength: number
}

export default function SmartPhone({
  isNewChat,
  historyMessageLength = 0,
}: Props) {
  const [initial, setInitial] = useState<boolean>(true)
  const { history } = useHistory()
  const { historyMessages } = useHistoryMessages()
  const messagesContainerRef = useRef<HTMLDivElement | null>(null)

  const scrollToBottom = () => {
    const container = messagesContainerRef.current
    if (!container) return
    container.scrollTop = container.scrollHeight
  }

  useEffect(() => {
    // 初回レンダリング時にメッセージの取得が完了したら最下部までスクロール
    const hasFullMessages = historyMessageLength === historyMessages.length
    if (initial && hasFullMessages) {
      scrollToBottom()
      setInitial(false)
    }
  }, [initial, historyMessageLength, historyMessages.length])

  return (
    <div className="w-full h-main flex">
      <div className="flex-1 w-full min-w-0 h-full relative flex justify-center">
        {!isNewChat && !history && !initial
          ? <div className="flex items-center space-x-1">
            <FaExclamationTriangle />
            <span>履歴が見つかりません。</span>
          </div>
          : (
            <div className="relative h-full w-full">
              <div className="flex justify-start space-x-4 items-center absolute top-0 w-full h-12 px-4">
                <ChatHistoryDrawer />
                <ChatSettingDrawer />
              </div>
              <Messages containerRef={messagesContainerRef} />
              <ChatForm
                isNewChat={isNewChat}
                onAfterSubmit={scrollToBottom}
              />
            </div>
          )
        }
      </div>
    </div>
  )
}