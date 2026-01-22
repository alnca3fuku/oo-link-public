import { z } from "zod"

const password = z
  .string()
  .min(8, { message: "パスワードは8文字以上で入力してください。" })
const email = z
  .string()
  .email({ message: "メールアドレスの形式が正しくありません。" })
const displayName = z
  .string()
  .min(1, { message: "表示名を入力してください。" })
  .max(64, { message: "表示名は64文字以内で入力してください。" })

// サインアップ
export const signUpSchema = z.object({ displayName, email, password })
export type SignUpSchema = z.infer<typeof signUpSchema>
// サインイン
export const signInSchema = z.object({ email, password })
export type SignInSchema = z.infer<typeof signInSchema>