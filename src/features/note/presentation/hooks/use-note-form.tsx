import { useFieldArray, UseFieldArrayReturn, useForm, UseFormReturn } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Memo, NoteWithMemos } from "@/features/note/domain/models" 
import { clientNoteSchema as noteSchema, type ClientNoteSchema as NoteSchema } from "@/features/note/utils/validation"
import { SerializedNoteWithMemos } from "@/features/note/domain/models"
import { logger } from "@/infrastructure/logger"
import { useAuth } from "@/presentation/components/providers/AuthProvider"
import { createNote, updateNote } from "../utils/api-client"
import { MutateNoteResponse } from "../controllers/noteController"

export const emptyMemo: Memo = { id: 0, content: "", sort: 1, noteId: 0, createdAt: new Date(), updatedAt: new Date() }
/** 日付をDate型に変換 */
const deserializeNote = (note: SerializedNoteWithMemos): NoteWithMemos => {
  return {
    ...note,
    memos: note?.memos.map(memo => {
      return {
        ...memo,
        createdAt: new Date(memo.createdAt),
        updatedAt: new Date(memo.updatedAt),
      }
    }),
    createdAt: new Date(note.createdAt),
    updatedAt: new Date(note.updatedAt),
  }
}

export type MemosField = UseFieldArrayReturn<NoteSchema, "memos", "id">
export type NoteForm = UseFormReturn<NoteSchema>

type Props = { noteDetail: NoteWithMemos }

export function useNoteForm({ noteDetail }: Props) {
  const { user } = useAuth()
  const [rootErrors, setRootErrors] = useState<string[]>([])
  const router = useRouter()

  const form = useForm<NoteSchema>({
    defaultValues: {
      title: noteDetail.title ?? "",
      memos: noteDetail.id === 0
        ? [{...emptyMemo}]
        : noteDetail.memos.map(memo => ({...memo, memoId: memo.id})),
    },
    resolver: zodResolver(noteSchema),
  })

  const memosField = useFieldArray<NoteSchema>({
    control: form.control,
    name: "memos",
  })
  
  const onSubmit = form.handleSubmit(async (data) => {
    const { title, memos: _memos } = data
    const memos = _memos.map((memo, i) => ({ ...memo, sort: i + 1 }))
    
    setRootErrors([])
    try {
      const isNew = noteDetail.id === 0
      const response = isNew
        ? await createNote(title, memos.map(memo => {
          const { content, sort } = memo
          return { content, sort }
        }))
        : await updateNote(noteDetail.id, title, memos.map(memo => {
          const { id, content, sort } = memo
          return {
            id: id === 0 ? undefined : id,
            content,
            sort
          }
        }))

      if (!response.ok) {
        setRootErrors(["更新処理に失敗しました。"])
        return
      }
      const result: MutateNoteResponse = await response.json()
      if (!result.success) {
        const errorMessages: string[] = []
        result.errors.forEach(error => {
          errorMessages.push(...error.errors)
        })
        setRootErrors(errorMessages)
        return
      }
      const note = deserializeNote(result.note)

      if (isNew) {
        toast.success("ノートを作成しました。")
        router.push(`/oo-link/note/${note.id}`)
        return
      }
      toast.success("ノートを更新しました。")
    } catch (error) {
      logger("error", "[CLIENT] Failed to update note info.", {
        filename: __filename,
        userId: user?.id,
        error,
      })
      toast.error("更新処理中にエラーが発生しました。")
    }
  })

  return { form, memosField, onSubmit, rootErrors }
}
