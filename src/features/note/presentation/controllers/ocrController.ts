import { NextRequest, NextResponse } from "next/server"
import { User } from "@supabase/supabase-js"
import { CustomZodError } from "@/server/api/types/error"
import { logger } from "@/infrastructure/logger"
import { createOcrUsecase } from "@/features/note/usecases/factories/createOcrUsecase"
import type { OcrPage } from "@/features/note/domain/models"

export type OcrError = { name: string, errors: string[] }

export type OcrResponse =
  | { success: true, content: string, pages: OcrPage[] }
  | { success: false, errors: OcrError[] }


export const ocr = async (
  request: NextRequest,
  user: User
): Promise<NextResponse<OcrResponse>> => {
  const formData = await request.formData()
  const file = formData.get("file")
  if (!(file instanceof File)) {
    const errors: CustomZodError[] = [{ name: "file", errors: ["ファイルをアップロードしてください。"] }]
    return NextResponse.json({ success: false, errors }, { status: 400 })
  }

  try {
    const usecase = createOcrUsecase()
    const result = await usecase.execute(await file.arrayBuffer(), user.id)
    if (!result.success) {
      return NextResponse.json({ success: false, errors: result.errors }, { status: result.status })
    }
    return NextResponse.json({
      success: true,
      content: result.content,
      pages: result.pages,
    }, { status: 200 })
  } catch (error) {
    logger("error", "Failed to execute OCR.", {
      filename: __filename,
      userId: user.id,
      requestMethod: request.method,
      requestPath: request.nextUrl.pathname,
      requestStatus: 500,
      error,
    })
    return NextResponse.json({
      success: false,
      errors: [{ name: "root", errors: ["OCR処理中にエラーが発生しました。"] }],
    }, { status: 500 })
  }
}
