import OCRDialog from "./OCRDialog"
import { Button } from "@/presentation/components/ui/button"
import Link from "next/link"
import React, { MouseEvent } from "react"
import { emptyMemo, MemosField } from "@/features/note/presentation/hooks/use-note-form"
import { cn } from "@/lib/utils"
import { useDeleteNote } from "@/features/note/presentation/hooks/use-delete-note"

type Props = {
  noteId: number
  memosField: MemosField
  isPending: boolean
  startTransition: React.TransitionStartFunction
  className?: string
}

export default function Menu({
  noteId,
  memosField,
  isPending,
  startTransition,
  className = "",
}: Props) {
  const { onDelete } = useDeleteNote()
  const isNew = noteId === 0

  /** OCR読み込み結果をメモ化 */
  const setOcrContent = (ocrContent: string) => {
    memosField.append({
      ...emptyMemo,
      content: ocrContent,
    }, {
      shouldFocus: false
    })
  }

  /** ノート削除 */
  const deleteNote = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    startTransition(async () => {
      await onDelete(noteId)
    })
  }

  return (
    <div className={cn(
      "w-full h-note-header bg-background flex justify-between items-center px-4 py-1",
      className,
    )}>
      <div className="flex justify-evenly space-x-2">
        <Link
          className="text-link hover:underline"
          href={"/oo-link/note"}
        >
          Note
        </Link>
        <span>&gt;</span>
        <span className="whitespace-nowrap">
          { noteId === 0 ? "新規" : "詳細" }
        </span>
      </div>
      <div className="flex space-x-2">
        <OCRDialog
          setContent={setOcrContent}
          disabled={isPending}
        />
        <Button
          className="text-xs py-0"
          variant={"secondary"}
          type="submit"
          disabled={isPending}
        >
          保存
        </Button>
        <Button
          className="text-xs py-0"
          variant={"destructive"}
          type="button"
          disabled={isPending || isNew}
          onClick={deleteNote}
        >
          削除
        </Button>
      </div>
    </div>
  )
}
