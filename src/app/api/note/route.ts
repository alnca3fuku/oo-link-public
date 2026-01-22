import { withAuth } from "@/server/api/with-auth"
import { createNote } from "@/features/note/presentation/controllers/noteController"

export const POST = withAuth(createNote)