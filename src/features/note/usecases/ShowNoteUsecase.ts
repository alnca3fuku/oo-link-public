import { NoteWithMemos } from "@/features/note/domain/models"
import { INoteRepository } from "../domain/repositories/INoteRepository"

type ExecuteResponseType = {
  note: NoteWithMemos | null
}

export interface IShowNoteUsecase {
  execute(noteId: number, userId: string): Promise<ExecuteResponseType>
}

export class ShowNoteUsecase implements IShowNoteUsecase {
  private readonly noteRepository: INoteRepository

  constructor(noteRepository: INoteRepository) {
    this.noteRepository = noteRepository
  }

  async execute(noteId: number, userId: string): Promise<ExecuteResponseType> {
    const note = await this.noteRepository.findWithMemosByIdAndUserId(noteId, userId)
    return { note }
  }

}