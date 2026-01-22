"use client"

import React, { createContext, useContext, useState } from "react"
import { ChatApp } from "@/features/chat/domain/models"

type ChatAppContextType = {
  chatApp: ChatApp|null
  setChatApp: React.Dispatch<React.SetStateAction<ChatApp|null>>
}

const ChatAppContext = createContext({} as ChatAppContextType)

type Props = { children: React.ReactNode }
export const ChatAppProvider = ({ children }: Props) => {
  const [chatApp, setChatApp] = useState<ChatApp|null>(null)

  return (
    <ChatAppContext.Provider value={{ chatApp, setChatApp }}>
      {children}
    </ChatAppContext.Provider>
  )
}

export const useChatApp = () => useContext(ChatAppContext)
