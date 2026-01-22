import { getProfile } from "@/features/auth/presentation/controllers/profileController"
import { withAuth } from "@/server/api/with-auth"

export const POST = withAuth(getProfile)