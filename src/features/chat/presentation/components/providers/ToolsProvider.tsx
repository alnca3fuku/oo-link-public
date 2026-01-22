"use client"

import { usePathname } from "next/navigation"
import React, { createContext, useContext, useEffect, useState } from "react"

type ActionType = "add" | "remove" | "replace"
type ToolsContextType = {
  tools: string[]
  updateTools: (action: ActionType, actionTools: string[]) => void
}

const ToolsContext = createContext({} as ToolsContextType)

type Props = { children: React.ReactNode }
export const ToolsProvider = ({ children }: Props) => {
  const [tools, setTools] = useState<string[]>([])
  
  const pathname = usePathname()
  useEffect(() => {
    setTools([])
  }, [pathname])

  const updateTools = (action: ActionType, actionTools: string[]) => {
    if (action === "add") {
      const newTools = [...new Set([
        ...tools,
        ...actionTools,
      ])]
      setTools(newTools)
      return
    } else if (action === "remove") {
      const originalTools = [...tools]
      const newTools = originalTools.filter(originalTool => {
        return !actionTools.includes(originalTool)
      })
      setTools(newTools)
      return
    } else if (action === "replace") {
      setTools(actionTools)
      return
    }
    throw new Error("The update action is invalid.")
  }

  return (
    <ToolsContext.Provider value={{ tools, updateTools }}>
      {children}
    </ToolsContext.Provider>
  )
}

export const useTools = () => useContext(ToolsContext)
