"use client"

import { useHistories } from "@/features/chat/presentation/components/providers/HistoriesProvider"
import { useHistory } from "@/features/chat/presentation/components/providers/HistoryProvider"
import { cn } from "@/lib/utils"
import { convertToJpDateString } from "@/utils/utils"
import Link from "next/link"
import React from "react"

type Props = {
  itemRef?: React.RefObject<HTMLDivElement | null>
}

export default function HistoryList({ itemRef }: Props) {
  const { history: currentHistory } = useHistory()
  const { histories } = useHistories()

  return (
    <div className="w-full h-full overflow-y-auto no-scrollbar">
      <div className="mb-2">
        <Link
          className="text-sm rounded-md cursor-pointer w-full inline-block p-1 hover:bg-primary hover:text-primary-foreground"
          href={"/oo-link/chat"}
        >
          新規チャット
        </Link>
      </div>
      <hr className="mb-2 border-t-[1px] border-solid" />
      <h2 className="font-semibold text-sm p-1 mb-2">履歴</h2>
      <ul className="w-full list-none space-y-1">
        {histories.map(history => {
          const isOpen = history.id === currentHistory?.id
          return (
            <li key={history.id} className={cn(
              isOpen
                ? "bg-primary-light text-primary-foreground"
                : "cursor-pointer hover:bg-primary hover:text-primary-foreground",
              "rounded-md px-2 py-1"
            )}>
              { isOpen
                ? (<>
                  <p ref={itemRef} className="line-clamp-1 leading-loose text-sm">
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
  )
}
