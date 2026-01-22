import { INoteRepository } from "../domain/repositories/INoteRepository"
import { CustomZodError } from "@/server/api/types/error"
import { logger } from "@/infrastructure/logger"

export type DeleteNoteUsecaseResponse =
  { success: false, status: number, errors: CustomZodError[] } |
  { success: true }

export interface IDeleteNoteUsecase {
  execute(id: number, userId: string): Promise<DeleteNoteUsecaseResponse>
}

export class DeleteNoteUsecase implements IDeleteNoteUsecase {
  private readonly noteRepository: INoteRepository

  constructor(noteRepository: INoteRepository) {
    this.noteRepository = noteRepository
  }

  async execute(id: number, userId: string): Promise<DeleteNoteUsecaseResponse> {
    try {
      const deleted = await this.noteRepository.deleteByIdAndUserId(id, userId)
      if (!deleted) {
        return {
          success: false,
          status: 404,
          errors: [{ name: "root", errors: ["ノートが見つかりません。"]}],
        }
      }
      return { success: true }
    } catch (error) {
      logger("error", "Failed to delete a note.", {
        userId,
        filename: __filename,
        error,
      })
      return {
        success: false,
        status: 500,
        errors: [{ name: "root", errors: ["削除処理中にエラーが発生しました。"]}],
      }
    }
  }
}
