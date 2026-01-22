"use client"

import React, { createContext, useContext, useState } from "react"
import { GenAIModel } from "@/features/chat/domain/models"

type ModelsContextType = {
  models: GenAIModel[]
  setModels: React.Dispatch<React.SetStateAction<GenAIModel[]>>
}

const ModelsContext = createContext({} as ModelsContextType)

type Props = { children: React.ReactNode }
export const ModelsProvider = ({ children }: Props) => {
  const [models, setModels] = useState<GenAIModel[]>([])

  return (
    <ModelsContext.Provider value={{ models, setModels }}>
      {children}
    </ModelsContext.Provider>
  )
}

export const useModels = () => useContext(ModelsContext)
