import { NoteWithMemos, SerializedNoteWithMemos } from "@/features/note/domain/models"
import { INoteRepository } from "../domain/repositories/INoteRepository"
import { CustomZodError } from "@/server/api/types/error"
import { logger } from "@/infrastructure/logger"

export type CreateNoteUsecaseResponse = 
  { success: false, status: number, errors: CustomZodError[] } |
  { success: true, note: SerializedNoteWithMemos }

export interface ICreateNoteUsecase {
  execute(title: string, userId: string, memos: { content: string, sort: number }[]): Promise<CreateNoteUsecaseResponse>
}

export class CreateNoteUsecase implements ICreateNoteUsecase {
  private readonly noteRepository: INoteRepository

  constructor(noteRepository: INoteRepository) {
    this.noteRepository = noteRepository
  }

  async execute(
    title: string,
    userId: string,
    memos: { content: string, sort: number }[]
  ): Promise<CreateNoteUsecaseResponse> {
    try {
      const note = await this.noteRepository.createWithMemos(
        title,
        userId,
        memos
      )
      return { success: true, note: this.serializeNote(note) }
    } catch (error) {
      logger("error", "Failed to create a note.", {
        userId,
        filename: __filename,
        error,
      })
      return {
        success: false,
        status: 500,
        errors: [{ name: "root", errors: ["登録処理中にエラーが発生しました。"]}]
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