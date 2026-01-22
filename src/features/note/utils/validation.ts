import { z } from "zod"

const noteId = z.number().min(1, { message: "無効なIDです。" })
const noteTitle = z
  .string()
  .min(1, { message: "タイトルを入力してください。" })
  .max(256, { message: "タイトルは256文字以内で入力してください。" })
const memoId = z.number().min(1, { message: "無効なIDです。" })
const memoContent = z.string()
const memoSort = z.number().min(1, { message: "不正なソート値です。" })

export const clientNoteSchema = z.object({
  title: noteTitle,
  memos: z.object({
    id: z.number(),
    noteId: z.number(),
    content: memoContent,
    sort: z.number(),
    createdAt: z.date(),
    updatedAt: z.date(),
  }).array()
})
export type ClientNoteSchema = z.infer<typeof clientNoteSchema>

export const createNoteSchema = z.object({
  title: noteTitle,
  memos: z.object({
    content: memoContent,
    sort: memoSort,
  }).array()
})

export const updateNoteSchema = z.object({
  id: noteId,
  title: noteTitle,
  memos: z.object({
    id: memoId.optional(),
    content: memoContent,
    sort: memoSort,
  }).array()
})

export const deleteNoteSchema = z.object({
  id: noteId,
})
