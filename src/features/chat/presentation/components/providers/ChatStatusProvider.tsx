"use client"

import React, { createContext, useContext, useState } from "react"

type ChatStatusContextType = {
  isProcessing: boolean
  setIsProcessing: React.Dispatch<React.SetStateAction<boolean>>
}

const ChatStatusContext = createContext({} as ChatStatusContextType)

type Props = { children: React.ReactNode }
export const ChatStatusProvider = ({ children }: Props) => {
  const [isProcessing, setIsProcessing] = useState<boolean>(false)

  return (
    <ChatStatusContext.Provider value={{ isProcessing, setIsProcessing }}>
      {children}
    </ChatStatusContext.Provider>
  )
}

export const useChatStatus = () => useContext(ChatStatusContext)
