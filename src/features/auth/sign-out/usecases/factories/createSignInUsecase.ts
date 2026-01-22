import { ProfileRepository } from "@/features/auth/infrastructure/repositories/ProfileRepository"
import { ISignInUsecase, SignInUsecase } from "../SignInUsecase"

type Name = "SignInUsecase"
export const createSignInUsecase = (name: Name = "SignInUsecase"): ISignInUsecase => {
  if (name === "SignInUsecase") {
    return new SignInUsecase(new ProfileRepository())
  }
  throw new Error("Invalid usecase name passed.")
}