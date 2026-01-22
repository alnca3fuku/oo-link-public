import { signIn } from "@/features/auth/sign-in/presentation/controllers/signInController"
import { NextRequest } from "next/server"

export const POST = async (request: NextRequest) => await signIn(request)