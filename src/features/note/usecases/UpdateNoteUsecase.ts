import { NoteWithMemos, SerializedNoteWithMemos } from "@/features/note/domain/models"
import { INoteRepository } from "../domain/repositories/INoteRepository"
import { CustomZodError } from "@/server/api/types/error"
import { logger } from "@/infrastructure/logger"

export type UpdateNoteUsecaseResponse = 
  { success: false, status: number, errors: CustomZodError[] } |
  { success: true, note: SerializedNoteWithMemos }

export interface IUpdateNoteUsecase {
  execute(
    id: number,
    title: string,
    userId: string,
    memos: { id: number|undefined, content: string, sort: number }[]
  ): Promise<UpdateNoteUsecaseResponse>
}

export class UpdateNoteUsecase implements IUpdateNoteUsecase {
  private readonly noteRepository: INoteRepository

  constructor(noteRepository: INoteRepository) {
    this.noteRepository = noteRepository
  }

  async execute(
    id: number,
    title: string,
    userId: string,
    memos: { id: number|undefined, content: string, sort: number }[]
  ): Promise<UpdateNoteUsecaseResponse> {
    try {
      const note = await this.noteRepository.updateWithMemos(
        id,
        title,
        memos
      )
      return { success: true, note: this.serializeNote(note) }
    } catch (error) {
      logger("error", "Failed to update a note.", {
        userId,
        filename: __filename,
        error,
      })
      return {
        success: false,
        status: 500,
        errors: [{ name: "root", errors: ["更新処理中にエラーが発生しました。"]}]
      }
    }
  }

  private serializeNote(note: NoteWithMemos): SerializedNoteWithMemos {
    return {
      ...note,
      memos: note.memos.map(memo => {
        return {
          ...memo,
          createdAt: memo.createdAt.toISOString(),
          updatedAt: memo.updatedAt.toISOString(),
        }
      }),
      createdAt: note.createdAt.toISOString(),
      updatedAt: note.updatedAt.toISOString(),
    }
  }
}