"use server"

import { logger } from "@/infrastructure/logger"
import { signUpSchema } from "@/features/auth/utils/validation"
import { NextRequest, NextResponse } from "next/server"
import { CustomZodError } from "@/server/api/types/error"
import { SessionUser } from "@/features/auth/domain/models"
import { createSignUpUsecase } from "../../usecases/factories/createSignUpUsecase"

export type SignUpResponse =
  | { success: true, user: SessionUser }
  | { success: false, errors: CustomZodError[] }

export const signUp = async (request: NextRequest): Promise<NextResponse<SignUpResponse>> => {
  try {
    const body = await request.json()
    const validated = signUpSchema.safeParse(body)
    if (!validated.success) {
      logger("warn", `Failed to sign up. [email: ${body.email}]`, { filename: __filename })
      const validationErrors = validated.error.flatten().fieldErrors
      const errors: CustomZodError[] = []
      for (const [key, values] of Object.entries(validationErrors)) {
        errors.push({ name: key, errors: values })
      }
      return NextResponse.json({ success: false, errors }, { status: 400 })
    }
  
    const usecase = createSignUpUsecase()
    const usecaseResponse = await usecase.execute(
      validated.data.email,
      validated.data.password,
      validated.data.displayName
    )
    if (!usecaseResponse.success) {
      return NextResponse.json({
        success: false,
        errors: usecaseResponse.errors
      }, { status: usecaseResponse.status })
    }
    return NextResponse.json({ success: true, user: usecaseResponse.user }, { status: 200 })
  } catch (error) {
    logger("error", "Faiiled to finish sign-up.", { filename: __filename, error })
    return NextResponse.json({
      success: false,
      errors: [{ name: "root", errors: ["アカウント登録に失敗しました。"] }]
    }, { status: 500 })
  }
}
