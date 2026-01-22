import { signOut } from "@/features/auth/sign-out/presentation/controllers/signOutController"
import { withAuth } from "@/server/api/with-auth"

export const POST = withAuth(signOut)