import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { signInSchema, SignInSchema } from "@/features/auth/utils/validation"
import { signIn } from "../utils/api-client"
import { useAuth } from "@/presentation/components/providers/AuthProvider"
import { SignInResponse } from "../controllers/signInController"

export function useSignIn() {
  const { setUser } = useAuth()
  const [rootErrors, setRootErrors] = useState<string[]>([])
  const router = useRouter()

  const form = useForm<SignInSchema>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(signInSchema),
  })
  
  const onSubmit = form.handleSubmit(async (data) => {
    const { email, password } = data
    setRootErrors([])
    form.clearErrors()
    try {
      const response = await signIn(email, password)
      const result: SignInResponse = await response.json()
      if (!result.success) {
        result.errors.forEach(error => {
          const { name: errorKey, errors: messages } = error
          if (errorKey === "root") {
            setRootErrors(messages)
          } else {
            messages.forEach(message => {
              form.setError(errorKey as keyof SignInSchema, { type: "server", message })
            })
          }
        })
        return
      }
      setUser(result.user)
      router.push("/oo-link/home")
    } catch {
      toast.error("認証処理中にエラーが発生しました。")
    }
  })

  return { form, onSubmit, rootErrors }
}