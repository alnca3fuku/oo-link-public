import { createClient } from "@/infrastructure/services/supabase/server"
import { logger } from "@/infrastructure/logger"
import { SessionUser } from "@/features/auth/domain/models"
import { IProfileRepository } from "@/features/auth/domain/repositories/IProfileRepository"
import { CustomZodError } from "@/server/api/types/error"

type ExecuteResponse = { success: true, user: SessionUser }
  | { success: false, errors: CustomZodError[], status: number }

export interface ISignInUsecase {
  execute(
    email: string,
    password: string,
  ): Promise<ExecuteResponse>
}

export class SignInUsecase implements ISignInUsecase {
  private readonly profileRepository: IProfileRepository

  constructor(profileRepository: IProfileRepository) {
    this.profileRepository = profileRepository
  }
  
  async execute(
    email: string,
    password: string,
  ): Promise<ExecuteResponse> {
    try {
      const supabase = await createClient()
      const {
        data: { user },
        error: signInError,
      } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (signInError || !user) {
        return {
          success: false,
          errors: [{ name: "root", errors: ["メールアドレスまたはパスワードが正しくありません。"] }],
          status: signInError?.status ?? 400,
        }
      }
      const profile = await this.profileRepository.findByUserId(user.id)
      if (!profile) {
        return {
          success: false,
          errors: [{
            name: "root",
            errors: ["ユーザー情報が見つかりません。", "問題が解決しない場合はヘルプデスクへお問い合わせください。"]
          }],
          status: 500,
        }
      }
      const sessionUser: SessionUser = { ...user, display_name: profile.displayName }

      logger("info", "Successfully signed in.", {
        userId: user?.id,
        filename: __filename,
      })
      return { success: true, user: sessionUser }
    } catch (error) {
      logger("error", "Failed to execute sign-in.", {
        filename: __filename,
        error,
      })
      return {
        success: false,
        errors: [{ name: "root", errors: ["認証処理中にエラーが発生しました。"] }],
        status: 500,
      }
    }
  }
}