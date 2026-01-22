import type { Memo, Note } from "../../../../../prisma/generated/prisma/client"

export { Memo, Note }

export type NoteWithMemoCount = Note & {
  _count: { memos: number }
}

export type NoteWithMemos = Note & {
  memos: Memo[]
}

export type SerializedMemo = Omit<Memo, "createdAt"|"updatedAt"> & {
  createdAt: string
  updatedAt: string
}

export type SerializedNoteWithMemos = Omit<Note, "createdAt" | "updatedAt"> & {
  createdAt: string
  updatedAt: string
  memos: SerializedMemo[]
}

export type OcrPage = {
  lines: {
    content: string
    polygon: { x: number, y: number }[]
  }[]
  pageNumber: number
}