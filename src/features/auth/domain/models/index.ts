import type { Profile } from "../../../../../prisma/generated/prisma/client"
import { User } from "@supabase/supabase-js"

export { Profile }
export type SessionUser = User & { display_name?: string }