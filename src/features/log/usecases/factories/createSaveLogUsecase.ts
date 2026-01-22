import { SaveLogUsecase } from "../SaveLogUsecase"

type Name = "SaveLogUsecase"

export function createSaveLogUsecase(name: Name = "SaveLogUsecase") {
  if (name === "SaveLogUsecase") {
    return new SaveLogUsecase()
  }
  throw new Error("Invalid usecase name passed.")
}