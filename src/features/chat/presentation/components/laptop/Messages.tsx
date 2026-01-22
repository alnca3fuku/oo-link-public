"use client"

import UserInput from "./messages/UserInput"
import ModelOutput from "./messages/ModelOutput"
import type React from "react"
import ChatError from "./messages/ChatError"
import { cn } from "@/lib/utils"
import { useTools } from "@/features/chat/presentation/components/providers/ToolsProvider"
import { useHistoryMessages } from "@/features/chat/presentation/components/providers/HistoryMessagesProvider"
import { Button } from "@/presentation/components/ui/button"
import { GoMoveToBottom, GoMoveToTop } from "react-icons/go"

type Props = {
  scroll: (bottom?: boolean) => void
  containerRef?: React.RefObject<HTMLDivElement | null>
}

export default function Messages({
  scroll,
  containerRef,
}: Props) {
  const { tools } = useTools()
  const { historyMessages } = useHistoryMessages()

  return (
    <div
      className={cn(
        "flex justify-center absolute top-12 px-4 w-full overflow-y-auto pt-6",
        tools.length !== 0 ? "bottom-36" : "bottom-24",
      )}
      ref={containerRef}
    >
      <div className="w-full h-fit max-w-3xl">
        { historyMessages.map((message, i) => {
          if (message.ioType === "input") {
            return <UserInput key={i} content={message.content ?? ""} />
          } else if (message.ioType === "output") {
            return <ModelOutput key={i} content={message.content ?? ""} />
          } else if (message.ioType === "error") {
            return <ChatError key={i} content={message.content ?? ""} />
          }
          return <></>
        })}
        <div className="flex justify-end">
          <Button
            className={cn(
              tools.length !== 0 ? "bottom-46" : "bottom-36",
              "fixed hover:opacity-100 transition-all p-1 opacity-15"
            )}
            size={"icon"}
            onClick={() => scroll(false)}
          >
            <GoMoveToTop className="w-full h-full" />
          </Button>
          <Button
            className={cn(
              tools.length !== 0 ? "bottom-36" : "bottom-26",
              "fixed hover:opacity-100 transition-all p-1 opacity-15"
            )}
            size={"icon"}
            onClick={() => scroll(true)}
          >
            <GoMoveToBottom className="w-full h-full" />
          </Button>
        </div>
      </div>
    </div>
  )
}
