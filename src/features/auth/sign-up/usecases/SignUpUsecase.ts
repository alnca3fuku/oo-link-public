import { SessionUser } from "@/features/auth/domain/models"
import { logger } from "@/infrastructure/logger"
import { createClient } from "@/infrastructure/services/supabase/server"
import { CustomZodError } from "@/server/api/types/error"

export type SignUpUsecaseResponse =
  { success: true, user: SessionUser }
  | { success: false, errors: CustomZodError[], status: number }

export interface ISignUpUsecase {
  execute(email: string, password: string, displayName: string): Promise<SignUpUsecaseResponse>
}

export class SignUpUsecase implements ISignUpUsecase {
  private readonly allowedEmails: string[]

  constructor() {
    const allowedEmailsEnv = process.env.ALLOWED_EMAILS ?? ""
    const allowedEmails = allowedEmailsEnv
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter((email) => email !== "")
    this.allowedEmails = allowedEmails
  }

  async execute(
    email: string,
    password: string,
    displayName: string
  ): Promise<SignUpUsecaseResponse> {
    try {
      if (this.allowedEmails.length > 0 && !this.allowedEmails.includes(email.toLowerCase())) {
        logger("warn", `Failed to sign up. [email: ${email}]`, { filename: __filename })
        return {
          success: false,
          errors: [{ name: "root", errors: ["現在サインアップできません。"] }],
          status: 400
        }
      }
  
      const supabase = await createClient()
      const { error, data: { user } } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName },
        },
      })
  
      if (error) {
        const errorCode = error.code
        logger("warn", `${error.message} [email: ${email}, code: ${errorCode}]`, {
          filename: __filename,
          error
        })
        if (errorCode === "email_address_invalid") {
          return {
            success: false,
            errors: [{ name: "root", errors: ["メールアドレスの形式が正しくありません。"] }],
            status: 400,
          }
        }
      }
      if (!user) {
        logger("warn", "User not found although sign-up succeeded.", { filename: __filename })
        return {
          success: false,
          errors: [{ name: "root", errors: ["アカウント登録に失敗しました。"] }],
          status: 500
        }
      }
      return {
        success: true,
        user: { ...user, display_name: displayName }
      }
    } catch (error) {
      logger("error", "Failed to finish sign-up.", { filename: __filename, error })
      return {
        success: false,
        errors: [{ name: "root", errors: ["アカウント登録に失敗しました。"] }],
        status: 500
      }
    }
  }
}