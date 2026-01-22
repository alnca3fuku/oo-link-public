import { ProfileRepository } from "@/features/auth/infrastructure/repositories/ProfileRepository"
import { IGetProfileUsecase, GetProfileUsecase } from "../GetProfileUsecase"

type Name = "GetProfileUsecase"
export const createGetProfileUsecase = (name: Name = "GetProfileUsecase"): IGetProfileUsecase => {
  if (name === "GetProfileUsecase") {
    return new GetProfileUsecase(new ProfileRepository())
  }
  throw new Error("Invalid usecase name passed.")
}