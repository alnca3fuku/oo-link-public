import { NextRequest, NextResponse } from "next/server"
import { logger } from "@/infrastructure/logger"
import { CustomZodError } from "@/server/api/types/error"
import { createClient } from "@/infrastructure/services/supabase/server"
import { User } from "@supabase/supabase-js"

export type SignOutResponse = { success: true }
  | { success: false, errors: CustomZodError[] }

export const signOut = async (request: NextRequest, user: User): Promise<NextResponse<SignOutResponse>> => {
  try {
    const supabase = await createClient()
    const { error } = await supabase.auth.signOut()
    if (error) {
      logger("error", "Failed to sign out.", {
        userId: user.id,
        filename: __filename,
        requestMethod: request.method,
        requestPath: request.nextUrl.pathname,
        requestStatus: 500,
        error
      })
      return NextResponse.json({
        success: false,
        errors: [{ name: "root", errors: ["サインアウトに失敗しました。"] }],
      }, { status: 500 })
    }
    return NextResponse.json({ success: true }, { status: 200 }) 
  } catch (error) {
    logger("error", "Failed to execute sign-out.", {
      userId: user.id,
      filename: __filename,
      requestMethod: request.method,
      requestPath: request.nextUrl.pathname,
      requestStatus: 500,
      error,
    })
    return NextResponse.json({
      success: false,
      errors: [{ name: "root", errors: ["認証処理中にエラーが発生しました。"] }],
    }, { status: 500 })
  }
}