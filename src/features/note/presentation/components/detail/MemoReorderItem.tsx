import { Reorder, useDragControls } from "motion/react"
import MemoFormItem from "./MemoFormItem"
import { FieldArrayWithId } from "react-hook-form"
import { MemosField, NoteForm } from "@/features/note/presentation/hooks/use-note-form"
import { IoIosCloseCircleOutline } from "react-icons/io"
import { MdOutlineDragHandle } from "react-icons/md"
import { BsCopy } from "react-icons/bs"
import { cn } from "@/lib/utils"
import IconButton from "@/presentation/components/ui/customized/icon-button"
import React from "react"

type Props = {
  memo: FieldArrayWithId<{
    title: string
    memos: {
        id: number
        noteId: number
        content: string
        sort: number
        createdAt: Date
        updatedAt: Date
    }[]
  }, "memos", "id">
  memosField: MemosField
  form: NoteForm
  isPending: boolean
  i: number
}

export default function MemoReorderItem({
  memo,
  memosField,
  form,
  isPending,
  i,
}: Props) {
  const dragControls = useDragControls()
  const copyMemo = (content: string) => {
    navigator.clipboard.writeText(content)
  }

  return (
    <Reorder.Item
      as="div"
      key={memo.id}
      value={memo.id}
      dragListener={false}
      dragControls={dragControls}
      className={cn(
        "relative border border-input rounded-md mb-2 pt-6 pb-1",
        isPending && "opacity-50 bg-muted",
      )}
    >
      <MemoFormItem
        form={form}
        isPending={isPending}
        itemIndex={i}
      />
      <IconButton
        disabled={isPending}
        className="absolute -top-1 right-0"
        onClick={() => memosField.remove(i)}
      >
        <IoIosCloseCircleOutline className="w-6 h-6" />
      </IconButton>
      <IconButton
        disabled={isPending}
        className="absolute -top-1 right-10"
        onClick={() => copyMemo(form.getValues(`memos.${i}.content`))}
      >
        <BsCopy className="w-5 h-5" />
      </IconButton>
      <div
        onPointerDown={(e) => {
          if (!isPending) dragControls.start(e)
        }}
        className={cn(
          isPending && "opacity-50",
          "border border-input dark:border-muted w-24 h-4 rounded-lg touch-none hover:cursor-grab active:cursor-grabbing",
          "absolute top-1 left-0 right-0 mx-auto"
        )}
        aria-disabled={isPending}
      >
        <MdOutlineDragHandle className="size-full" />
      </div>
    </Reorder.Item>
  )
}