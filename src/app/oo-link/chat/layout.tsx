import React from "react"
import { ModelProvider } from "@/features/chat/presentation/components/providers/ModelProvider"
import { ToolsProvider } from "@/features/chat/presentation/components/providers/ToolsProvider"
import { ChatAppProvider } from "@/features/chat/presentation/components/providers/ChatAppProvider"
import { HistoryMessagesProvider } from "@/features/chat/presentation/components/providers/HistoryMessagesProvider"
import { HistoriesProvider } from "@/features/chat/presentation/components/providers/HistoriesProvider"
import { ModelsProvider } from "@/features/chat/presentation/components/providers/ModelsProvider"
import { ChatAppsProvider } from "@/features/chat/presentation/components/providers/ChatAppsProvider"
import { HistoryProvider } from "@/features/chat/presentation/components/providers/HistoryProvider"
import { ChatStatusProvider } from "@/features/chat/presentation/components/providers/ChatStatusProvider"

export default function ChatLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <HistoryProvider>
      <HistoriesProvider>
        <HistoryMessagesProvider>
          <ModelsProvider>
            <ChatAppsProvider>
              <ModelProvider>
                <ChatAppProvider>
                  <ToolsProvider>
                    <ChatStatusProvider>
                      {children}
                    </ChatStatusProvider>
                  </ToolsProvider>
                </ChatAppProvider>
              </ModelProvider>
            </ChatAppsProvider>
          </ModelsProvider>
        </HistoryMessagesProvider>
      </HistoriesProvider>
    </HistoryProvider>
  )
}