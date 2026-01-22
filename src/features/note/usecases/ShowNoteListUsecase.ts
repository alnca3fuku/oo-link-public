import { NoteWithMemoCount } from "@/features/note/domain/models"
import { INoteRepository } from "../domain/repositories/INoteRepository"

type ExecuteResponseType = {
  notes: NoteWithMemoCount[]
}

export interface IShowNoteListUsecase {
  execute(userId: string): Promise<ExecuteResponseType>
}

export class ShowNoteListUsecase implements IShowNoteListUsecase {
  private readonly noteRepository: INoteRepository

  constructor(noteRepository: INoteRepository) {
    this.noteRepository = noteRepository
  }

  async execute(userId: string): Promise<ExecuteResponseType> {
    const notes = await this.noteRepository.findAllWithMemoCountByUserId(userId)
    return { notes }
  }

}