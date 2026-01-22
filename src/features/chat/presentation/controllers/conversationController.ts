import { NextRequest, NextResponse } from "next/server"
import { CustomZodError } from "@/server/api/types/error"
import { logger } from "@/infrastructure/logger"
import { User } from "@supabase/supabase-js"
import { conversationRequestSchema } from "@/features/chat/presentation/utils/validation"
import { ChatHistory, ChatHistoryMessage } from "@/features/chat/domain/models"
import { createConversationUsecase } from "@/features/chat/usecases/factories/createConversationUsecase"

export type ConversationErrorResponse = {
  history?: ChatHistory
  inputMessage?: ChatHistoryMessage
  errorMessage?: ChatHistoryMessage
  outputMessage?: ChatHistoryMessage
  success: false
  errors: CustomZodError[]
}

export const conversation = async (request: NextRequest, user: User): Promise<
  NextResponse<ConversationErrorResponse|ReadableStream>
> => {
  const body = await request.json()
  const validated = conversationRequestSchema.safeParse(body)
  if (!validated.success) {
    const errors: CustomZodError[] = []
    const validationErrors = validated.error.flatten().fieldErrors
    for (const [, values] of Object.entries(validationErrors)) {
      errors.push({ name: "root", errors: values })
    }
    return NextResponse.json({ success: false, errors }, { status: 400 })
  }

  try {
    const usecase = createConversationUsecase()
    const { inputs, historyId, modelId, chatAppId, tools } = validated.data
    const result = await usecase.execute(
      inputs,
      historyId,
      modelId,
      chatAppId,
      tools,
      user,
    )
    if (!result.success) {
      return NextResponse.json(
        { success: result.success, errors: result.errors },
        { status: result.status }
      )
    }

    return new NextResponse(result.responseStream, {
      headers: {
        Connection: "keep-alive",
        "Content-Encoding": "none",
        "Cache-Control": "none",
        "Content-Type": "text/event-stream; charset=utf-8",
      }
    })
  } catch (error) {
    logger("error", "Failed to complete chat conversation.", {
      filename: __filename,
      userId: user.id,
      requestPath: request.nextUrl.pathname,
      requestMethod: request.method,
      requestStatus: 500,
      error,
    })
    return NextResponse.json({
      success: false,
      errors: [{ name: "root", errors: ["システムエラーが発生しました。"] }]
    }, { status: 500 })
  }
}
