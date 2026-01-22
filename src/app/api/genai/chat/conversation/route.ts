import { withAuth } from "@/server/api/with-auth"
import { conversation } from "@/features/chat/presentation/controllers/conversationController"

export const POST = withAuth(conversation)
