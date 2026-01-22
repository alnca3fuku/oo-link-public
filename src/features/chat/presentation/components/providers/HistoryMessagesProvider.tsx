"use client"

import React, { createContext, useContext, useState } from "react"
import { ChatHistoryMessage } from "@/features/chat/domain/models"

type HistoryMessagesContextType = {
  historyMessages: ChatHistoryMessage[]
  setHistoryMessages: React.Dispatch<React.SetStateAction<ChatHistoryMessage[]>>
}

const HistoryMessagesContext = createContext({} as HistoryMessagesContextType)

type Props = { children: React.ReactNode }
export const HistoryMessagesProvider = ({ children }: Props) => {
  const [historyMessages, setHistoryMessages] = useState<ChatHistoryMessage[]>([])

  return (
    <HistoryMessagesContext.Provider value={{ historyMessages, setHistoryMessages }}>
      {children}
    </HistoryMessagesContext.Provider>
  )
}

export const useHistoryMessages = () => useContext(HistoryMessagesContext)
