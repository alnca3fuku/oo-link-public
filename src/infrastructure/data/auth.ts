import { createClient } from "@/infrastructure/services/supabase/server"
import { User } from "@supabase/supabase-js"

export async function getAuthorizedUser(): Promise<User|null> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}