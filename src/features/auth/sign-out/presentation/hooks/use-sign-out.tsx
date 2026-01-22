import { toast } from "sonner"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { signOut } from "../utils/api-client"
import { SignOutResponse } from "../controllers/signOutController"

export function useSignOut() {
  const [rootErrors, setRootErrors] = useState<string[]>([])
  const router = useRouter()
  
  const onSubmit = async () => {
    setRootErrors([])
    try {
      const response = await signOut()
      const result: SignOutResponse = await response.json()
      if (!result.success) {
        result.errors.forEach(error => {
          const { errors: messages } = error
          setRootErrors(messages)
        })
        return
      }
      router.push("/sign-in")
    } catch {
      toast.error("認証処理中にエラーが発生しました。")
    }
  }

  return { onSubmit, rootErrors }
}