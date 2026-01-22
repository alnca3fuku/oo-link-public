"use client"

import React, { createContext, useContext, useState } from "react"
import { ChatHistory } from "@/features/chat/domain/models"

type HistoryContextType = {
  history: ChatHistory|null
  setHistory: React.Dispatch<React.SetStateAction<ChatHistory|null>>
}

const HistoryContext = createContext({} as HistoryContextType)

type Props = { children: React.ReactNode }
export const HistoryProvider = ({ children }: Props) => {
  const [history, setHistory] = useState<ChatHistory|null>(null)

  return (
    <HistoryContext.Provider value={{ history, setHistory }}>
      {children}
    </HistoryContext.Provider>
  )
}

export const useHistory = () => useContext(HistoryContext)
