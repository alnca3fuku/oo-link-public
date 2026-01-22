import { NoteWithMemoCount, NoteWithMemos } from "@/features/note/domain/models"

export interface INoteRepository {
  findAllWithMemoCountByUserId(userId: string): Promise<NoteWithMemoCount[]>
  findWithMemosByIdAndUserId(id: number, userId: string): Promise<NoteWithMemos|null>
  createWithMemos(title: string, userId: string, memos: { content: string, sort: number }[]): Promise<NoteWithMemos>
  updateWithMemos(
    id: number,
    title: string,
    memos: { id: number|undefined, content: string, sort: number }[]
  ): Promise<NoteWithMemos>
  deleteByIdAndUserId(id: number, userId: string): Promise<boolean>
}
