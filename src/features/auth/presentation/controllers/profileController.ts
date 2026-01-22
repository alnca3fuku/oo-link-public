"use server"

import { SerializedProfile } from "@/features/auth/usecases/GetProfileUsecase"
import { logger } from "@/infrastructure/logger"
import { CustomZodError } from "@/server/api/types/error"
import { User } from "@supabase/supabase-js"
import { NextRequest, NextResponse } from "next/server"
import { createGetProfileUsecase } from "@/features/auth/usecases/factories/createGetProfileUsecase"

export type ProfileResponse =
  | { success: true; profile: SerializedProfile | null }
  | { success: false; errors: CustomZodError[] }

export async function getProfile(request: NextRequest, user: User): Promise<NextResponse<ProfileResponse>> {
  try {
    const usecase = createGetProfileUsecase()
    const profile = await usecase.execute(user.id)
    return NextResponse.json({ success: true, profile }, { status: 200 })
  } catch (error) {
    logger("error", "Failed to get profile.", {
      userId: user.id,
      filename: __filename,
      error,
    })
    return NextResponse.json({
      success: false,
      errors: [{ name: "root", errors: ["認証情報取得中にエラーが発生しました。"]}]
    }, { status: 500 })
  }
}
