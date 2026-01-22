"use client"

import { PiAppWindow } from "react-icons/pi"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/presentation/components/ui/drawer"
import { Button } from "@/presentation/components/ui/button"
import { useState } from "react"
import ModelSelect from "./ModelSelect"
import ChatAppSelect from "./ChatAppSelect"
import { useChatStatus } from "@/features/chat/presentation/components/providers/ChatStatusProvider"


export default function ChatSettingDrawer() {
  const { isProcessing } = useChatStatus()
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} autoFocus={drawerOpen}>
      <DrawerTrigger disabled={isProcessing} asChild>
        <Button variant={null} size={"icon"}>
          <PiAppWindow className="w-8 h-8" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>チャット設定</DrawerTitle>
          <DrawerDescription></DrawerDescription>
        </DrawerHeader>
        <div className="px-4 pb-4 text-sm">
          <h3 className="font-semibold p-1">モデル</h3>
          <ModelSelect />
          <h3 className="font-semibold p-1">チャットアプリ</h3>
          <ChatAppSelect />
        </div>
        <DrawerFooter className="pt-2">
          <DrawerClose asChild>
            <Button variant="outline">閉じる</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}