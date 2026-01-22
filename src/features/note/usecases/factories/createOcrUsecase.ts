import { IOcrUsecase, OcrUsecase } from "../OcrUsecase"

type Name = "OcrUsecase"

export function createOcrUsecase(name: Name = "OcrUsecase"): IOcrUsecase {
  if (name === "OcrUsecase") {
    return new OcrUsecase()
  }
  throw new Error("Invalid usecase name passed.")
}
