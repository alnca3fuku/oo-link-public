import { NextRequest, NextResponse } from "next/server"
import { signInSchema } from "@/features/auth/utils/validation"
import { logger } from "@/infrastructure/logger"
import { createSignInUsecase } from "../../usecases/factories/createSignInUsecase"
import { CustomZodError } from "@/server/api/types/error"
import { SessionUser } from "@/features/auth/domain/models"

export type SignInResponse = { success: true, user: SessionUser }
  | { success: false, errors: CustomZodError[] }

export const signIn = async (request: NextRequest): Promise<NextResponse<SignInResponse>> => {
  const body = await request.json()
  const validated = signInSchema.safeParse(body)
  try {
    if (!validated.success) {
      const errors: CustomZodError[] = []
      const validationErrors = validated.error.flatten().fieldErrors
      for (const [key, values] of Object.entries(validationErrors)) {
        errors.push({ name: key, errors: values })
      }
      return NextResponse.json({ success: false, errors }, { status: 400 })
    }
    const usecase = createSignInUsecase("SignInUsecase")
    const result = await usecase.execute(
      validated.data.email,
      validated.data.password,
    )
    return result.success
      ? NextResponse.json(result, { status: 200 }) 
      : NextResponse.json({
        success: result.success,
        errors: result.errors,
      }, { status: result.status })
  } catch (error) {
    logger("error", "Failed to execute sign-in.", {
        filename: __filename,
        requestMethod: request.method,
        requestPath: request.nextUrl.pathname,
        requestStatus: 500,
        error,
      }
    )
    return NextResponse.json({
      success: false,
      errors: [{ name: "root", errors: ["認証処理中にエラーが発生しました。"] }],
    }, { status: 500 })
  }
}