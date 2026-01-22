"use client"

import { RxListBullet } from "react-icons/rx"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/presentation/components/ui/drawer"
import { Button } from "@/presentation/components/ui/button"
import { useState } from "react"
import Link from "next/link"
import { useHistories } from "@/features/chat/presentation/components/providers/HistoriesProvider"
import { useHistory } from "@/features/chat/presentation/components/providers/HistoryProvider"
import { cn } from "@/lib/utils"
import { convertToJpDateString } from "@/utils/utils"
import { useChatStatus } from "@/features/chat/presentation/components/providers/ChatStatusProvider"

export default function ChatHistoryDrawer() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { isProcessing } = useChatStatus()
  const { histories } = useHistories()
  const { history: currentHistory } = useHistory()

  return (
    <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} autoFocus={drawerOpen}>
      <DrawerTrigger disabled={isProcessing} asChild>
        <Button variant={null} size={"icon"}>
          <RxListBullet className="w-8 h-8" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="pb-2">
          <DrawerTitle>チャット履歴</DrawerTitle>
          <DrawerDescription></DrawerDescription>
        </DrawerHeader>
        <div className="p-4 text-sm flex flex-col">
          <Link
            className="rounded-md w-full block py-2 mb-2 border border-primary dark:border-muted text-center"
            href={"/oo-link/chat"}
          >
            新規チャット
          </Link>
          <h2 className="font-semibold p-1 mb-2">履歴</h2>
          <ul className="w-full list-none min-h-24 h-80 space-y-2 overflow-y-auto">
            {histories.map(history => {
              const isOpen = history.id === currentHistory?.id
              return (
                <li key={history.id} className={cn(
                  isOpen && "bg-primary-light text-primary-foreground",
                  "rounded-md px-2 py-1 border"
                )}>
                  { isOpen
                    ? (<>
                      <p className="line-clamp-1 leading-loose text-sm">
                        {history.label}
                      </p>
                      <p className="text-xs text-right">{convertToJpDateString(history.updatedAt)}</p>
                    </>)
                    : (<>
                      <Link href={`/oo-link/chat/${history.id}`}>
                        <p className="line-clamp-1 leading-loose text-sm">{history.label}</p>
                        <p className="text-xs text-right">{convertToJpDateString(history.updatedAt)}</p>
                      </Link>
                    </>)}
                </li>
              )
            })}
          </ul>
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