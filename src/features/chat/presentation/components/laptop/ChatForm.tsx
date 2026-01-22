"use client"

import { Textarea } from "@/presentation/components/ui/textarea"
import { Button } from "@/presentation/components/ui/button"
import { BsArrowUpCircle } from "react-icons/bs"
import { TbLoader2 } from "react-icons/tb"
import type React from "react"
import { useChatForm } from "@/features/chat/presentation/hooks/use-chat-form"
import ChatOptionMenu from "./ChatOptionMenu"
import { getToolName } from "@/utils/utils"
import { cn } from "@/lib/utils"
import { useModel } from "@/features/chat/presentation/components/providers/ModelProvider"
import { useTools } from "@/features/chat/presentation/components/providers/ToolsProvider"
import { useMemo } from "react"
import { useChatStatus } from "@/features/chat/presentation/components/providers/ChatStatusProvider"

type ParamProps = {
  isNewChat: boolean
  onAfterSubmit?: () => void
}

export default function ChatForm({ isNewChat, onAfterSubmit }: ParamProps) {
  const { isProcessing } = useChatStatus()
  const { model } = useModel()
  const toolOptions = useMemo(() => {
    return (
      model?.tool &&
      typeof model?.tool === "object" &&
      "tools" in model?.tool
    )
      ? model.tool.tools as string[]
      : []
  }, [model])
  const { tools } = useTools()

  const {
    handleSubmit,
    handleMessageChange,
    message,
  } = useChatForm({ isNewChat, onAfterSubmit })

  return (
    <div className={cn(
      "absolute bottom-0 right-4 left-4 bg-background",
      tools.length !== 0 ? "h-36" : "h-24"
    )}>
      <form
        className={cn(
          "h-full",
          tools.length !== 0 ? "pt-2" : "pt-1"
        )}
        onSubmit={handleSubmit}
      >
        {tools.length !== 0
          ? <div className="pl-14 max-w-3xl mx-auto h-10 flex items-center justify-start mb-1">
            {tools.map(tool => {
              return (
                <div
                  key={tool}
                  className="bg-secondary text-secondary-foreground font-bold rounded-md py-1 px-2 shadow mx-1"
                >
                  {getToolName(tool)}
                </div>
              )
            })}
          </div>
          : <></>}
        <div className="max-w-3xl mx-auto h-20 flex justify-center items-center">
          <ChatOptionMenu
            disabled={isProcessing || toolOptions.length === 0}
            toolOptions={toolOptions}
          />
          <Textarea
            className="h-full w-full resize-none"
            value={message}
            disabled={isProcessing}
            onChange={(e) => handleMessageChange(e.target.value)}
          />
          <Button
            size={"icon"}
            variant={"chatSend"}
            className="ml-4 rounded-full cursor-pointer"
            type="submit"
            disabled={isProcessing}
          >
            {
              isProcessing
                ? <TbLoader2 className="animate-spin w-8 h-8" style={{ color: "inherit" }} />
                : <BsArrowUpCircle className="w-8 h-8" style={{ color: "inherit" }} />
            }
          </Button>
        </div>
      </form>
    </div>
  )
}
