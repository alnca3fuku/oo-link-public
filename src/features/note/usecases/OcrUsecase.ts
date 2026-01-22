import { logger } from "@/infrastructure/logger"
import { getDocumentIntelligenceClient } from "@/infrastructure/services/azure/document-intelligence"
import { CustomZodError } from "@/server/api/types/error"
import { OcrPage } from "@/features/note/domain/models"

export type OcrUsecaseResponse =
  | { success: true, content: string, pages: OcrPage[] }
  | { success: false, status: number, errors: CustomZodError[] }

export interface IOcrUsecase {
  execute(fileBytes: ArrayBuffer, userId: string): Promise<OcrUsecaseResponse>
}

export class OcrUsecase implements IOcrUsecase {
  async execute(fileBytes: ArrayBuffer, userId: string): Promise<OcrUsecaseResponse> {
    try {
      const client = getDocumentIntelligenceClient()
      const poller = await client.beginAnalyzeDocument("prebuilt-read", fileBytes)
      const { content, pages } = await poller.pollUntilDone()

      const formattedPages: OcrPage[] = pages?.map(page => {
        const { pageNumber, lines } = page
        const formattedLines = lines?.map(line => {
          const { content, polygon } = line
          return { content, polygon }
        }) ?? []
        return {
          pageNumber,
          lines: formattedLines,
        } as OcrPage
      }) ?? []

      return {
        success: true,
        content: content,
        pages: JSON.parse(JSON.stringify(formattedPages)),
      }
    } catch (error) {
      const errors = [
        "ファイルの読み込みに失敗しました。",
        "ファイルサイズの上限を超えている可能性があります。",
      ]
      logger("error", "Document Intelligence API error occurred.", {
        filename: __filename,
        userId,
        requestStatus: 400,
        error,
      })
      return { success: false, status: 400, errors: [{ name: "root", errors }] }
    }
  }
}
