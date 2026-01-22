import { getAuthorizedUser } from "@/infrastructure/data/auth"
import { logger, type LoggerProps } from "@/infrastructure/logger"

export interface ISaveLogUsecase {
  execute(
    level: LoggerProps["level"],
    message: LoggerProps["message"],
    options?: LoggerProps["options"]
  ): Promise<{ success: boolean }>
}

export class SaveLogUsecase implements ISaveLogUsecase {
  async execute(
    level: LoggerProps["level"],
    message: LoggerProps["message"],
    options?: LoggerProps["options"]
  ): Promise<{ success: boolean }> {
    try {
      logger(level, message, options)
      return { success: true }
    } catch (error) {
      const user = await getAuthorizedUser()
      logger("error", "Failed to log frontend message.", {
        userId: user?.id,
        filename: __filename,
        error,
      })
      return { success: false }
    }
  }
}