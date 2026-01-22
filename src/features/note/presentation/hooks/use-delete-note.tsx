import { useState } from "react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { logger } from "@/infrastructure/logger"
import { useAuth } from "@/presentation/components/providers/AuthProvider"
import { deleteNote } from "@/features/note/presentation/utils/api-client"
import { DeleteNoteResponse } from "@/features/note/presentation/controllers/noteController"

export function useDeleteNote() {
  const { user } = useAuth()
  const [rootErrors, setRootErrors] = useState<string[]>([])
  const router = useRouter()

  const onDelete = async (noteId: number) => {
    setRootErrors([])
    try {
      const response = await deleteNote(noteId)
      if (!response.ok) {
        toast.error("削除処理に失敗しました。")
        return
      }
      const result: DeleteNoteResponse = await response.json()
      if (!result.success) {
        const errorMessages: string[] = []
        result.errors.forEach(error => {
          errorMessages.push(...error.errors)
        })
        setRootErrors(errorMessages)
        toast.error(errorMessages[0] ?? "ノートの削除に失敗しました。")
        return
      }
      toast.success("ノートを削除しました。")
      router.push("/oo-link/note")
    } catch (error) {
      logger("error", "[CLIENT] Failed to delete note.", {
        filename: __filename,
        userId: user?.id,
        error,
      })
      toast.error("削除処理中にエラーが発生しました。")
    }
  }

  return { onDelete, rootErrors }
}
