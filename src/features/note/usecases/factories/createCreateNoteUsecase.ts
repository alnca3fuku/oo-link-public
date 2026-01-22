import { NoteRepository } from "@/features/note/infrastructure/repositories/NoteRepository"
import { ICreateNoteUsecase, CreateNoteUsecase } from "../CreateNoteUsecase"

type Name = "CreateNoteUsecase"
export function createCreateNoteUsecase(name: Name = "CreateNoteUsecase"): ICreateNoteUsecase {
  if (name === "CreateNoteUsecase") {
    return new CreateNoteUsecase(new NoteRepository)
  }
  throw new Error("Invalid usecase name passed.")
}
