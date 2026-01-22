import { User } from "@supabase/supabase-js"
import { NextRequest, NextResponse } from "next/server"
import { createNoteSchema, deleteNoteSchema, updateNoteSchema } from "@/features/note/utils/validation"
import { CustomZodError } from "@/server/api/types/error"
import { logger } from "@/infrastructure/logger"
import { createCreateNoteUsecase } from "../../usecases/factories/createCreateNoteUsecase"
import { SerializedNoteWithMemos } from "../../domain/models"
import { createUpdateNoteUsecase } from "../../usecases/factories/createUpdateNoteUsecase"
import { createDeleteNoteUsecase } from "../../usecases/factories/createDeleteNoteUsecase"

export type MutateNoteResponse = {success: true, note: SerializedNoteWithMemos}
  | { success: false, errors: CustomZodError[] }

export type DeleteNoteResponse = { success: true }
  | { success: false, errors: CustomZodError[] }

export const createNote = async (
  request: NextRequest,
  user: User
): Promise<NextResponse<MutateNoteResponse>> => {
  const userId = user.id
  const body = await request.json()
  const validated = createNoteSchema.safeParse(body)
  if (!validated.success) {
    const errors: CustomZodError[] = []
    const validationErrors = validated.error.flatten().fieldErrors
    for (const [key, values] of Object.entries(validationErrors)) {
      errors.push({ name: key, errors: values })
    }
    return NextResponse.json({ success: false, errors }, { status: 400 })
  }

  try {
    const usecase = createCreateNoteUsecase()
    const result = await usecase.execute(
      validated.data.title,
      userId,
      validated.data.memos.map(memo => {
        const { content, sort} = memo
        return { content, sort }
      })
    )
    if (!result.success) {
      return NextResponse.json({ success: false, errors: result.errors }, { status: result.status })
    }
    return NextResponse.json({ success: true, note: result.note }, { status: 200 })
  } catch (error) {
    const status = 500
    logger("error", "Failed to create a note.", {
      userId,
      filename: __filename,
      requestStatus: status,
      error,
    })
    return NextResponse.json({
      success: false,
      errors: [{ name: "root", errors: ["登録処理中にエラーが発生しました。"]}]
    }, { status })
  }
}

export const updateNote = async (
  request: NextRequest,
  user: User
): Promise<NextResponse<MutateNoteResponse>> => {
  const userId = user.id
  const body = await request.json()
  const validated = updateNoteSchema.safeParse(body)
  if (!validated.success) {
    const errors: CustomZodError[] = []
    const validationErrors = validated.error.flatten().fieldErrors
    for (const [key, values] of Object.entries(validationErrors)) {
      errors.push({ name: key, errors: values })
    }
    return NextResponse.json({ success: false, errors }, { status: 400 })
  }

  try {
    const usecase = createUpdateNoteUsecase()
    const result = await usecase.execute(
      validated.data.id,
      validated.data.title,
      userId,
      validated.data.memos.map(memo => {
        const { id, content, sort} = memo
        return { id, content, sort }
      })
    )
    if (!result.success) {
      return NextResponse.json({ success: false, errors: result.errors }, { status: result.status })
    }
    return NextResponse.json({ success: true, note: result.note }, { status: 200 })
  } catch (error) {
    const status = 500
    logger("error", "Failed to update a note.", {
      userId,
      filename: __filename,
      requestStatus: status,
      error,
    })
    return NextResponse.json({
      success: false,
      errors: [{ name: "root", errors: ["更新処理中にエラーが発生しました。"]}]
    }, { status })
  }
}

export const deleteNote = async (
  request: NextRequest,
  user: User
): Promise<NextResponse<DeleteNoteResponse>> => {
  const userId = user.id
  const noteIdString = request.nextUrl.pathname.split("/").pop()
  const noteId = Number(noteIdString)
  const validated = deleteNoteSchema.safeParse({ id: noteId })
  if (!validated.success) {
    const errors: CustomZodError[] = []
    const validationErrors = validated.error.flatten().fieldErrors
    for (const [key, values] of Object.entries(validationErrors)) {
      errors.push({ name: key, errors: values })
    }
    return NextResponse.json({ success: false, errors }, { status: 400 })
  }

  try {
    const usecase = createDeleteNoteUsecase()
    const result = await usecase.execute(validated.data.id, userId)
    if (!result.success) {
      return NextResponse.json({ success: false, errors: result.errors }, { status: result.status })
    }
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    const status = 500
    logger("error", "Failed to delete a note.", {
      userId,
      filename: __filename,
      requestStatus: status,
      error,
    })
    return NextResponse.json({
      success: false,
      errors: [{ name: "root", errors: ["削除処理中にエラーが発生しました。"]}]
    }, { status })
  }
}