import { createBrowserClient } from '@supabase/ssr'
import { Database } from '../../../../supabase/schema'

export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
    {
      cookieOptions: { name: "auth-token"},
    }
  )
}