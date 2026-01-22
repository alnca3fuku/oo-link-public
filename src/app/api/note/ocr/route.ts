import { withAuth } from "@/server/api/with-auth"
import { ocr } from "@/features/note/presentation/controllers/ocrController"

export const POST = withAuth(ocr)
