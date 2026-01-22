import { NextRequest, NextResponse } from "next/server"
import { logger, type LoggerProps } from "@/infrastructure/logger"
import { User } from "@supabase/supabase-js"
import { createSaveLogUsecase } from "../../usecases/factories/createSaveLogUsecase"


export const saveLog = async (request: NextRequest, user: User): Promise<NextResponse> => {
  try {
    const data: LoggerProps = await request.json()
    const { level, message, options } = data
    const usecase = createSaveLogUsecase()
    const result = await usecase.execute(level, message, options)
    if (!result.success) {
      return NextResponse.json({ success: false }, { status: 500 })
    }
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    logger("error", "Failed to log frontend message.", {
      userId: user.id,
      filename: __filename,
      requestPath: request.nextUrl.pathname,
      requestMethod: request.method,
      requestStatus: 500,
      error,
    })
    return NextResponse.json({ success: false }, { status: 500 })
  }
}