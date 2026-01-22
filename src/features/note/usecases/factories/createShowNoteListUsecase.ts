import { NoteRepository } from "@/features/note/infrastructure/repositories/NoteRepository"
import { IShowNoteListUsecase, ShowNoteListUsecase } from "../ShowNoteListUsecase"

type Name = "ShowNoteListUsecase"
export function createShowNoteListUsecase(name: Name = "ShowNoteListUsecase"): IShowNoteListUsecase {
  if (name === "ShowNoteListUsecase") {
    return new ShowNoteListUsecase(new NoteRepository())
  }
  throw new Error("Invalid usecase name passed.")
}
