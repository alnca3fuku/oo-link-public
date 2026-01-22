"use client"

import { FaExclamationTriangle } from "react-icons/fa"
import HistoryList from "./HistoryList"
import { ChatModelCombobox } from "./ChatModelCombobox"
import { ChatAppCombobox } from "./ChatAppCombobox"
import Messages from "./Messages"
import ChatForm from "./ChatForm"
import { useEffect, useRef, useState } from "react"
import { useHistoryMessages } from "@/features/chat/presentation/components/providers/HistoryMessagesProvider"
import { useHistory } from "@/features/chat/presentation/components/providers/HistoryProvider"

type Props = {
  isNewChat: boolean
  historyMessageLength: number
}

export default function Laptop({
  isNewChat,
  historyMessageLength = 0,
}: Props) {
  const [initial, setInitial] = useState<boolean>(true)
  const { history } = useHistory()
  const { historyMessages } = useHistoryMessages()
  const messagesContainerRef = useRef<HTMLDivElement | null>(null)
  const historyItemRef = useRef<HTMLParagraphElement | null>(null)

  /** メッセージのスクロール（最下部） */
  const scrollMessages = (bottom = true) => {
    const container = messagesContainerRef.current
    if (!container) return
    container.scrollTop = bottom ? container.scrollHeight : 0
  }

  /** 履歴のスクロール（表示履歴） */
  const scrollHistoriesToCurrent = () => {
    const item = historyItemRef.current
    if (!item) return
    item.scrollIntoView({ behavior: "instant", block: "start" })
  }

  useEffect(() => {
    // 初回レンダリング時にメッセージの取得が完了したら最下部までスクロール
    const hasFullMessages = historyMessageLength === historyMessages.length
    if (initial && hasFullMessages) {
      scrollMessages()
      setInitial(false)
    }
    scrollHistoriesToCurrent()
  }, [initial, historyMessageLength, historyMessages.length])

  return (
    <div className="w-full h-main flex">
      <div className="w-64 flex-none h-full p-2 border-r">
        <HistoryList itemRef={historyItemRef} />
      </div>
      <div className="flex-1 w-full min-w-0 h-full relative flex justify-center">
        {!isNewChat && !history && !initial
          ? <div className="flex items-center space-x-1">
            <FaExclamationTriangle />
            <span>履歴が見つかりません。</span>
          </div>
          : (
            <div className="relative h-full w-full">
              <div className="flex justify-start items-center absolute top-0 w-full h-12 overflow-y-auto px-4 space-x-4">
                <ChatModelCombobox />
                <ChatAppCombobox />
              </div>
              <Messages scroll={scrollMessages} containerRef={messagesContainerRef} />
              <ChatForm
                isNewChat={isNewChat}
                onAfterSubmit={scrollMessages}
              />
            </div>
          )
        }
      </div>
    </div>
  )
}