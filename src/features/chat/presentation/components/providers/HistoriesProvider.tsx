"use client"

import React, { createContext, useContext, useState } from "react"
import { ChatHistory } from "@/features/chat/domain/models"

type HistoriesContextType = {
  histories: ChatHistory[]
  setHistories: React.Dispatch<React.SetStateAction<ChatHistory[]>>
}

const HistoriesContext = createContext({} as HistoriesContextType)

type Props = { children: React.ReactNode }
export const HistoriesProvider = ({ children }: Props) => {
  const [histories, setHistories] = useState<ChatHistory[]>([])

  return (
    <HistoriesContext.Provider value={{ histories, setHistories }}>
      {children}
    </HistoriesContext.Provider>
  )
}

export const useHistories = () => useContext(HistoriesContext)
