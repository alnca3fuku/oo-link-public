import { signUp } from "@/features/auth/sign-up/presentation/controllers/signUpController"
import { NextRequest } from "next/server"

export const POST = async (request: NextRequest) => await signUp(request)