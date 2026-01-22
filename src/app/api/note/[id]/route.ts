import { deleteNote, updateNote } from "@/features/note/presentation/controllers/noteController"
import { withAuth } from "@/server/api/with-auth"

export const PUT = withAuth(updateNote)
export const DELETE = withAuth(deleteNote)
