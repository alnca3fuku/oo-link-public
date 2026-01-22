"use client"

import { useChatApp } from "@/features/chat/presentation/components/providers/ChatAppProvider"
import { useChatApps } from "@/features/chat/presentation/components/providers/ChatAppsProvider"
import { Button } from "@/presentation/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/presentation/components/ui/dialog"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { HiOutlineSelector } from "react-icons/hi"

export default function ChatAppSelect() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const { chatApp: currentChatApp, setChatApp } = useChatApp()
  const { chatApps } = useChatApps()

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={true}
          className={"w-full p-2 my-2 flex justify-between items-center hover:text-primary-foreground"}
        >
          <span className="w-full line-clamp-1 text-left">
            {currentChatApp?.name}
          </span>
          <HiOutlineSelector className="size-6 text-muted-foreground" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>チャットアプリ</DialogTitle>
          <DialogDescription>
            利用チャットアプリを選択してください。<br />
            プリセットされたプロンプトを使用してチャットを実行することができます。
          </DialogDescription>
        </DialogHeader>
        <div className="w-full">
          <ul className="w-full list-none min-h-24 h-80 overflow-y-auto">
            {chatApps.map(chatApp => {
              return (
                <li
                  key={chatApp.id}
                  onClick={() => {
                    setChatApp(chatApp)
                    setDialogOpen(false)
                  }}
                  className={cn(
                    chatApp.id === currentChatApp?.id ? "bg-primary text-primary-foreground" : "",
                    "leading-loose rounded-md p-2 mb-2 border border-primary dark:border-muted"
                  )}
                >
                  <p className={"font-semibold line-clamp-1"}>
                    {chatApp.name}
                  </p>
                  <p className="text-sm line-clamp-6 whitespace-pre-wrap">
                    {chatApp.description}
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  )
}