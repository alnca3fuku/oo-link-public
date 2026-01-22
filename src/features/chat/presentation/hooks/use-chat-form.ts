"use client"

import { useEffect, useState, useTransition } from "react"
import type React from "react"
import { toast } from "sonner"
import { conversation } from "@/features/chat/presentation/utils/api-client"
import { useRouter } from "next/navigation"
import { useTools } from "@/features/chat/presentation/components/providers/ToolsProvider"
import { useModel } from "@/features/chat/presentation/components/providers/ModelProvider"
import { useChatApp } from "@/features/chat/presentation/components/providers/ChatAppProvider"
import { useHistoryMessages } from "@/features/chat/presentation/components/providers/HistoryMessagesProvider"
import { ChatHistory, ChatHistoryMessage, ChatHistoryWithMessages } from "@/features/chat/domain/models"
import { useHistory } from "@/features/chat/presentation/components/providers/HistoryProvider"
import { useHistories } from "@/features/chat/presentation/components/providers/HistoriesProvider"
import { logger } from "@/infrastructure/logger"
import { useAuth } from "@/presentation/components/providers/AuthProvider"
import { useChatStatus } from "@/features/chat/presentation/components/providers/ChatStatusProvider"
import { ConversationErrorResponse } from "../controllers/conversationController"
import { ChatReadableResponseData } from "@/features/chat/domain/models/chat-executors/GeneralChatExecutor"

type UseChatFormParams = {
  isNewChat: boolean
  onAfterSubmit?: () => void
}

const createTempId = (prefix: string) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`

const triggerAfterSubmit = (callback?: () => void) => {
  if (!callback) return
  if (typeof window === "undefined" || typeof window.requestAnimationFrame !== "function") {
    callback()
    return
  }
  window.requestAnimationFrame(() => callback())
}

export function useChatForm({
  isNewChat,
  onAfterSubmit,
}: UseChatFormParams) {
  const { user } = useAuth()
  const { history } = useHistory()
  const { tools } = useTools()
  const { model } = useModel()
  const { chatApp } = useChatApp()
  const [message, setMessage] = useState<string>("")
  const { setHistoryMessages } = useHistoryMessages()
  const { setHistories } = useHistories()
  const { setIsProcessing } = useChatStatus()
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    setIsProcessing(isPending)
  }, [isPending, setIsProcessing])

  const router = useRouter()

  const baseMessage = {
    historyId: history?.id ?? "",
    createdAt: new Date(),
    updatedAt: new Date(),
    fullContent: null,
    finishReason: null,
    modelId: null,
    modelName: null,
    usageMetadata: {},
  }

  const updateMessageById = (
    targetId: string,
    updater: (message: ChatHistoryMessage) => ChatHistoryMessage
  ) => {
    setHistoryMessages(prev => prev.map(msg => msg.id === targetId ? updater(msg) : msg))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedMessage = message.trim()
    if (trimmedMessage.length === 0) return

    const inputId = createTempId("input")
    const outputId = createTempId("output")
    const messageInfo = { key: "input", content: trimmedMessage }

    setMessage("")
    setHistoryMessages((prev) => [
      ...prev,
      {
        id: inputId,
        content: trimmedMessage,
        ioType: "input",
        ...baseMessage,
      },
      {
        id: outputId,
        content: "",
        ioType: "output",
        ...baseMessage,
      },
    ])
    triggerAfterSubmit(onAfterSubmit)

    startTransition(async () => {
      let currentHistoryId = history?.id ?? null

      const modelId = Number(model?.id)
      const chatAppId = Number(chatApp?.id)
      const response = await conversation(
        [messageInfo],
        currentHistoryId,
        modelId,
        chatAppId,
        tools,
      )

      if (!response.ok) {
        const errorResponse: ConversationErrorResponse = await response.json()
        const errorMessages = errorResponse.errors
        const inputMessage: ChatHistoryMessage|undefined = errorResponse.inputMessage
        const errorMessage: ChatHistoryMessage|undefined = errorResponse.errorMessage
        currentHistoryId = errorResponse.history?.id ?? null

        if (!inputMessage || !errorMessage) {
          const messages = errorMessages.reduce((prev: string[], currentMessage) => {
            return [...prev, ...currentMessage.errors]
          }, [])
          toast.error(messages.join("\n"))
        } else {
          updateMessageById(inputId, (message) => ({
            ...message,
            ...inputMessage,
          }))
          updateMessageById(outputId, (message) => ({
            ...message,
            ...errorMessage,
          }))
          if (currentHistoryId) {
            router.push(`/oo-link/chat/${currentHistoryId}`)
          }
        }
        return
      }

      const reader = response.body?.getReader()
      if (!reader) {
        toast.error("回答の取得に失敗しました。画面を再読み込みしてください。")
        return
      }
      const decoder = new TextDecoder()
      let buffer = ""
      let streamingContent = ""

      const flushBuffer = () => {
        let boundaryIndex = buffer.indexOf("\n\n")
        while (boundaryIndex !== -1) {
          const rawEvent = buffer.slice(0, boundaryIndex)
          buffer = buffer.slice(boundaryIndex + 2)
          const dataLine = rawEvent
            .split("\n")
            .find((line) => line.startsWith("data:"))

          if (dataLine) {
            const dataPayload = dataLine.slice(5).trim()
            if (dataPayload.length > 0) {
              try {
                const parsedJson: ChatReadableResponseData = JSON.parse(dataPayload)
                if (parsedJson.type === "chunk") {
                  streamingContent += parsedJson.text ?? ""
                  updateMessageById(outputId, (message) => ({...message, content: streamingContent}))
                } else if (parsedJson.type === "completed") {
                  const updatedHistory: ChatHistoryWithMessages|undefined = parsedJson.history
                  currentHistoryId = updatedHistory?.id ?? null
                  const inputMessage: ChatHistoryMessage|undefined = updatedHistory?.messages.find(message => message.ioType === "input")
                  const outputMessage: ChatHistoryMessage|undefined = updatedHistory?.messages.find(message => message.ioType === "output")
                  const errorMessage: ChatHistoryMessage|undefined = updatedHistory?.messages.find(message => message.ioType === "error")
                  if (inputMessage) {
                    updateMessageById(inputId, (message) => ({
                      ...message,
                      ...inputMessage,
                    }))
                  }
                  if (outputMessage) {
                    updateMessageById(outputId, (message) => ({
                      ...message,
                      ...outputMessage,
                    }))
                  } else if (errorMessage) {
                    updateMessageById(outputId, (message) => ({
                      ...message,
                      ...errorMessage,
                    }))
                  }
                  if (!isNewChat && updatedHistory) {
                    // 履歴リストの順番入れ替え
                    setHistories(prev => {
                      const { target, rest } = prev.reduce((value, currentHistory): {
                        target: ChatHistory|undefined
                        rest: ChatHistory[]
                      } => {
                        const { target, rest } = value
                        if (currentHistory.id === updatedHistory.id) {
                          return { target: currentHistory, rest }
                        }
                        const newRest = [...value.rest, currentHistory]
                        return { target, rest: newRest }
                      }, { target: undefined, rest: [] })

                      if (target) {
                        const updatedTarget = {
                          ...target,
                          createdAt: new Date(updatedHistory.createdAt),
                          updatedAt: new Date(updatedHistory.updatedAt)
                        }
                        rest.unshift(updatedTarget)
                        return rest
                      }
                      return prev
                    })
                  }
                }
              } catch (error) {
                logger("warn", "[CLIENT] Failed to read chat response.", {
                  userId: user?.id,
                  filename: __filename,
                  error,
                })
              }
            }
          }
          boundaryIndex = buffer.indexOf("\n\n")
        }
      }

      while (true) {
        const { done, value } = await reader.read()
        buffer += decoder.decode(value ?? new Uint8Array(), { stream: !done })
        flushBuffer()
        if (done) {
          buffer += decoder.decode()
          flushBuffer()
          break
        }
      }

      if (isNewChat && currentHistoryId) {
        router.push(`/oo-link/chat/${currentHistoryId}`)
      }
    })
  }

  return {
    message,
    handleSubmit,
    handleMessageChange: setMessage,
  }
}
