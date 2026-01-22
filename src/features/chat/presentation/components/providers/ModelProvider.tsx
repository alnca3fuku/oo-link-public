"use client"

import React, { createContext, useContext, useState } from "react"
import { GenAIModel } from "@/features/chat/domain/models"

type ModelContextType = {
  model: GenAIModel|null
  setModel: React.Dispatch<React.SetStateAction<GenAIModel|null>>
}

const ModelContext = createContext({} as ModelContextType)

type Props = { children: React.ReactNode }
export const ModelProvider = ({ children }: Props) => {
  const [model, setModel] = useState<GenAIModel|null>(null)

  return (
    <ModelContext.Provider value={{ model, setModel }}>
      {children}
    </ModelContext.Provider>
  )
}

export const useModel = () => useContext(ModelContext)
