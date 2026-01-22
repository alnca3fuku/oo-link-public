import { NoteRepository } from "../../infrastructure/repositories/NoteRepository"
import { IShowNoteUsecase, ShowNoteUsecase } from "../ShowNoteUsecase"

type Name = "ShowNoteUsecase"
export function createShowNoteUsecase(name: Name = "ShowNoteUsecase"): IShowNoteUsecase {
  if (name === "ShowNoteUsecase") {
    return new ShowNoteUsecase(new NoteRepository())
  }
  throw new Error("Invalid usecase name passed.")
}
