import { NoteRepository } from "@/features/note/infrastructure/repositories/NoteRepository"
import { DeleteNoteUsecase, IDeleteNoteUsecase } from "../DeleteNoteUsecase"

type Name = "DeleteNoteUsecase"
export function createDeleteNoteUsecase(name: Name = "DeleteNoteUsecase"): IDeleteNoteUsecase {
  if (name === "DeleteNoteUsecase") {
    return new DeleteNoteUsecase(new NoteRepository)
  }
  throw new Error("Invalid usecase name passed.")
}
