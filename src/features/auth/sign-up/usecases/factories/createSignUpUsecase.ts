import { SignUpUsecase } from "../SignUpUsecase"

type Name = "SignUpUsecase"

export function createSignUpUsecase(name: Name = "SignUpUsecase") {
  if (name === "SignUpUsecase") {
    return new SignUpUsecase()
  }
  throw new Error("Invalid usecase name passed.")
}