"use client"

import { Button } from "@/presentation/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/presentation/components/ui/dialog"
import { Input } from "@/presentation/components/ui/input"
import { useEffect, useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/presentation/components/ui/select"
import { toast } from "sonner"
import { PDFParse } from "pdf-parse"
import { isHeic, heicTo } from "heic-to"
import { logger } from "@/infrastructure/logger"
import { useAuth } from "@/presentation/components/providers/AuthProvider"
import { ocrFile } from "@/features/note/presentation/utils/api-client"
import type { OcrPage } from "@/features/note/domain/models"
import type { OcrResponse } from "@/features/note/presentation/controllers/ocrController"

PDFParse.setWorker(new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString())

type FileInfo = {
  fileName: string
  content: string
  pages: OcrPage[]
}

type Props = {
  setContent: (ocrContent: string, fileName: string) => void
  disabled: boolean
}

export default function OCRDialog({
  setContent,
  disabled,
}: Props) {
  const { user } = useAuth()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [processStatus, setProcessStatus] = useState<"start"|"onProcessing"|"hasRead"|"error">("start")
  const [file, setFile] = useState<string>("")
  const [fileInfo, setFileInfo] = useState<FileInfo|null>(null)
  const [docType, setDocType] = useState<string>("auto")
  const [text, setText] = useState<string|null>(null)
  const reset = () => {
    setProcessStatus("start")
    setFileInfo(null)
    setDocType("auto")
    setText(null)
    setFile("")
  }

  useEffect(() => {
    /** 横書き文書の整形 */
    const formatRowText = (fileInfo: FileInfo): string => {
      const formatLines: {content: string, y: number}[] = []
      fileInfo.pages.forEach(page => {
        const { lines } = page
        lines?.forEach(line => {
          const { content, polygon } = line
          if (polygon && "y" in polygon[0]) {
            const firstY = polygon[0].y
            formatLines.push({ content, y: firstY })
          }
        })
      })
      formatLines.sort((first, second) => {
        if (first.y > second.y) return 1
        if (first.y < second.y) return -1
        return 0
      })
      return formatLines.reduce((prev, line) => `${prev}\n${line.content}`, "")
    }
    /** 縦書き文書の整形 */
    const formatColumnText = (fileInfo: FileInfo): string => {
      const formatLines: {content: string, x: number}[] = []
      fileInfo.pages.forEach(page => {
        const { lines } = page
        lines?.forEach(line => {
          const { content, polygon } = line
          if (polygon && "x" in polygon[0]) {
            const firstX = polygon[0].x
            formatLines.push({ content, x: firstX })
          }
        })
      })
      formatLines.sort((first, second) => {
        if (first.x > second.x) return -1
        if (first.x < second.x) return 1
        return 0
      })
      return formatLines.reduce((prev, line) => `${prev}\n${line.content}`, "")
    }

    if (!fileInfo) return
    switch (docType) {
      case "auto":
        setText(fileInfo.content)
        break
      case "row":
        setText(formatRowText(fileInfo))
        break
      case "column":
        setText(formatColumnText(fileInfo))
        break
      default:
        return
    }
  }, [docType, fileInfo, setText])

  return (
    <Dialog open={dialogOpen} onOpenChange={(open) => {
      if (!open) reset()
      setDialogOpen(open)
    }}>
      <DialogTrigger asChild>
        <Button
          disabled={disabled}
          onClick={() => setDialogOpen(true)}
          variant="secondary"
          role="combobox"
          aria-expanded={true}
          className="text-xs py-0"
        >
          OCR
        </Button>
      </DialogTrigger>
      <DialogContent
        className="min-h-[50vh] max-h-[80vh] overflow-y-auto"
        onInteractOutside={e => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>OCR</DialogTitle>
          <DialogDescription>ファイルをアップロードしてテキストデータを抽出します。</DialogDescription>
        </DialogHeader>
        <div className="w-full">
          <h3 className="font-semibold my-2">1. ファイルアップロード</h3>
          <Input
            disabled={["onProcessing", "hasRead", "error"].includes(processStatus)}
            value={file}
            type="file"
            onChange={async (e) => {
              const file = e.target.files && e.target.files[0]
              setFile(() => e.target.value)
              if (!file) return

              logger(
                "info",
                `[CLIENT] File for note info: [name: ${file.name}, size: ${(file.size / (1024 * 1024)).toFixed(3)} MB]`,
                { userId: user?.id ?? undefined, filename: __filename }
              )

              const MAX_FILE_SIZE_MB = 4
              const MAX_FILE_SIZE_BYTE = MAX_FILE_SIZE_MB * 1024 * 1024
              const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "application/pdf"]
              const MAX_PDF_PAGES = 2

              const fileIsHeic = await isHeic(file)
              if (!ALLOWED_MIME_TYPES.includes(file.type) && !fileIsHeic) {
                toast.error(<>
                  <p>次のいずれかのファイルのみアップロード可能です。</p>
                  <p>.jpg / .jpeg / .png / .heic / .pdf</p>
                </>)
                return
              }
              if (file.size > MAX_FILE_SIZE_BYTE) {
                toast.error(`${MAX_FILE_SIZE_MB}MB以下のファイルをアップロードしてください。`)
                return
              }
              if (file.type === "application/pdf") {
                const parser = new PDFParse({ data: await file.arrayBuffer() })
                const pageNumber = (await parser.getInfo()).total
                if (pageNumber > MAX_PDF_PAGES) {
                  toast.error(`${MAX_PDF_PAGES}ページ以下のPDFファイルをアップロードしてください。`)
                  return
                }
              }

              setProcessStatus(() => "onProcessing")

              const formData = new FormData()
              const formFile = fileIsHeic
                ? await heicTo({ blob: file, type: "image/jpeg" })
                : file
              formData.append("file", formFile)

              const response = await ocrFile(formData)
              if (!response.ok) {
                reset()
                toast.error("OCR処理に失敗しました。")
                return
              }
              const result: OcrResponse = await response.json()

              if (!result.success) {
                reset()
                const errorMessage = result.errors.flatMap(error => error.errors)
                const errorNodes = errorMessage.map(msg => (<p key={msg}>{msg}</p>))
                toast.error(errorNodes.length ? errorNodes : "OCR処理に失敗しました。")
                return
              }

              setProcessStatus("hasRead")
              setFileInfo({ fileName: file.name, content: result.content, pages: result.pages })
            }}
          />
          {processStatus === "onProcessing" &&
            (
              <p className="rounded-md p-2 my-2 bg-accent text-accent-foreground">
                ファイルを処理しています。そのままお待ちください。
              </p>
            )
          }
          <hr className="mt-4" />
          <h3 className="font-semibold my-2">2. 読み込み方式を選択</h3>
          <Select
            value={docType}
            onValueChange={val => setDocType(val)}
            disabled={["start", "onProcessing", "error"].includes(processStatus)}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="auto">自動判定</SelectItem>
              <SelectItem value="row">横書き文書</SelectItem>
              <SelectItem value="column">縦書き文書</SelectItem>
            </SelectContent>
          </Select>
          <h3 className="font-semibold my-2">読み取り結果</h3>
          {text && (
            <div className="whitespace-pre-wrap max-h-[50vh] overflow-y-auto">{text}</div>
          )}
          {(processStatus === "hasRead" && !text) && (
            <p className="text-destructive">テキスト情報が得られませんでした。</p>
          )}
        </div>
        <DialogFooter className="flex">
          <Button
            className="flex-1"
            variant={"outline"}
            onClick={reset}
          >
            リセット
          </Button>
          <Button
            disabled={processStatus !== "hasRead"}
            className="flex-1"
            variant={"default"}
            onClick={() => {
              setContent(text ?? "", fileInfo?.fileName ?? "")
              reset()
              setDialogOpen(false)
            }}
          >
            反映
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
