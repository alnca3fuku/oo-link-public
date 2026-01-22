"use client"

import { useChatApp } from "@/features/chat/presentation/components/providers/ChatAppProvider"
import { useChatApps } from "@/features/chat/presentation/components/providers/ChatAppsProvider"
import { useChatStatus } from "@/features/chat/presentation/components/providers/ChatStatusProvider"
import { Combobox } from "@/presentation/components/ui/customized/combobox"

export function ChatAppCombobox() {
  const { chatApp, setChatApp } = useChatApp()
  const { chatApps } = useChatApps()
  const { isProcessing } = useChatStatus()

  return (
    <Combobox
      disabled={isProcessing}
      items={chatApps.map(chatApp => {
        return { value: chatApp.id.toString(), label: `${chatApp.name}\n\n${chatApp.description}` }
      })}
      className={"flex-2 whitespace-pre-wrap"}
      value={chatApp?.id.toString() || ""}
      onValueChange={(chatAppId) => {
        const newChatApp = chatApps.find(chatApp => {
          return chatAppId === chatApp.id.toString()
        })
        setChatApp(newChatApp || null)
      }}
    />
  )
}
