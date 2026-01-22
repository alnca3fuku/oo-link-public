import { NoteRepository } from "@/features/note/infrastructure/repositories/NoteRepository"
import { IUpdateNoteUsecase, UpdateNoteUsecase } from "../UpdateNoteUsecase"

type Name = "UpdateNoteUsecase"
export function createUpdateNoteUsecase(name: Name = "UpdateNoteUsecase"): IUpdateNoteUsecase {
  if (name === "UpdateNoteUsecase") {
    return new UpdateNoteUsecase(new NoteRepository)
  }
  throw new Error("Invalid usecase name passed.")
}
