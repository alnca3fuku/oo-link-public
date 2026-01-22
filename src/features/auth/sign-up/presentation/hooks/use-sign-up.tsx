import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { signUpSchema, type SignUpSchema } from "@/features/auth/utils/validation"
import { signUp } from "@/features/auth/sign-up/presentation/utils/api-client"
import { SignUpResponse } from "@/features/auth/sign-up/presentation/controllers/signUpController"
import { useAuth } from "@/presentation/components/providers/AuthProvider"

export function useSignUp() {
  const { setUser } = useAuth()
  const [rootErrors, setRootErrors] = useState<string[]>([])
  const router = useRouter()

  const form = useForm<SignUpSchema>({
    defaultValues: {
      email: "",
      password: "",
      displayName: "",
    },
    resolver: zodResolver(signUpSchema),
  })
  
  const onSubmit = form.handleSubmit(async (data) => {
    setRootErrors([])
    form.clearErrors()
    try {
      const { email, password, displayName } = data
      const response = await signUp(email, password, displayName)
      const result: SignUpResponse = await response.json()
      if (!result.success) {
        result.errors.forEach(error => {
          const { name: errorKey, errors: messages } = error
          if (errorKey === "root") {
            setRootErrors(messages)
          } else {
            messages.forEach(message => {
              form.setError(errorKey as keyof SignUpSchema, { type: "server", message })
            })
          }
        })
        return
      }
      const { user } = result
      setUser(user)

      toast.success("確認用メールを送信しました。\nメールの内容を確認し、アカウントの認証を行ってください。")
      router.push("/sign-in")
    } catch {
      toast.error("登録処理中にエラーが発生しました。")
    }
  })

  return { form, onSubmit, rootErrors }
}
