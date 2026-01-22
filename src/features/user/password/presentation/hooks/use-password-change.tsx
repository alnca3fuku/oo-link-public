import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/infrastructure/services/supabase/client"
import { logger } from "@/infrastructure/logger"
import { useAuth } from "@/presentation/components/providers/AuthProvider"

const FormSchema = z.object({
  password: z
    .string()
    .min(8, {
      message: "パスワードは8文字以上で入力してください。",
    })
})

type FormSchemaType = z.infer<typeof FormSchema>

export function usePasswordChange() {
  const { user } = useAuth()
  const supabase = createClient()
  const [rootErrors, setRootErrors] = useState<string[]>([])
  const router = useRouter()

  const form = useForm<FormSchemaType>({
    defaultValues: {
      password: "",
    },
    resolver: zodResolver(FormSchema),
  })
  
  const onSubmit = form.handleSubmit(async (data) => {
    const { password } = data
    setRootErrors([])
    try {
      const {
        data: { user },
        error: passwordError,
      } = await supabase.auth.updateUser({
        password,
      })
      if (passwordError) {
        logger("warn", `[CLIENT] Failed to change password. [detail: ${passwordError}]`, {
          userId: user?.id,
          filename: __filename,
        })
        setRootErrors(["パスワードの更新に失敗しました。"])
        return
      }

      logger("info", "[CLIENT] Successfully password has been changed.", {
        userId: user?.id,
        filename: __filename,
      })
      toast.success("パスワードを更新しました。")
      router.push("/oo-link/home")
    } catch (error) {
      logger("error", "[CLIENT] Failed to update note info.", {
        filename: __filename,
        userId: user?.id,
        error,
      })
      toast.error("更新処理中にエラーが発生しました。")
    }
  })

  return { form, onSubmit, rootErrors }
}