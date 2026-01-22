"use client"

import React, { createContext, useContext, useState } from "react"
import { ChatApp } from "@/features/chat/domain/models"

type ChatAppsContextType = {
  chatApps: ChatApp[]
  setChatApps: React.Dispatch<React.SetStateAction<ChatApp[]>>
}

const ChatAppsContext = createContext({} as ChatAppsContextType)

type Props = { children: React.ReactNode }
export const ChatAppsProvider = ({ children }: Props) => {
  const [chatApps, setChatApps] = useState<ChatApp[]>([])

  return (
    <ChatAppsContext.Provider value={{ chatApps, setChatApps }}>
      {children}
    </ChatAppsContext.Provider>
  )
}

export const useChatApps = () => useContext(ChatAppsContext)
