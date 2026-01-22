"use client"

import { Form } from "@/presentation/components/ui/form"
import React from "react"
import { useTransition } from "react"
import { useNoteForm } from "@/features/note/presentation/hooks/use-note-form"
import { NoteWithMemos } from "@/features/note/domain/models"
import Menu from "./detail/Menu"
import MemoList from "./detail/MemoList"
import TitleFormItem from "./detail/TitleFormItem"
import { cn } from "@/lib/utils"

type Props = {
  noteDetail: NoteWithMemos
}
export default function NoteForm({ noteDetail }: Props) {
  const { form, memosField, onSubmit, rootErrors } = useNoteForm({ noteDetail })
  const [isPending, startTransition] = useTransition()

  /** フォーム送信 */
  const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    startTransition(async () => {
      await onSubmit()
    })
  }
  
  return (
    <Form {...form}>
      <form
        onSubmit={submitForm}
        className="w-full h-main absolute top-header"
      >
        <Menu
          noteId={noteDetail.id}
          memosField={memosField}
          isPending={isPending}
          startTransition={startTransition}
          className="absolute border-b"
        />
        <div
          className={cn(
            "absolute right-0 left-0 top-note-main",
            "w-full h-note sm:p-4 p-2 mx-auto max-w-3xl flex-col overflow-y-auto"
          )}
        >
          {rootErrors.length > 0 && (
            <div className="w-full text-destructive text-sm">
              {rootErrors.map((error) => (<p key={error}>{error}</p>))}
            </div>
          )}
          <TitleFormItem
            form={form}
            isPending={isPending}
          />
          <MemoList
            memosField={memosField}
            form={form}
            isPending={isPending}
          />
        </div>
      </form>
    </Form>
  )
}
