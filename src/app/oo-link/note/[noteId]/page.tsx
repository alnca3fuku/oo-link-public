import NoteForm from "@/features/note/presentation/components/NoteForm"
import { getAuthorizedUser } from "@/infrastructure/data/auth"
import { redirect } from "next/navigation"
import { FaExclamationTriangle } from "react-icons/fa"
import { createShowNoteUsecase } from "@/features/note/usecases/factories/createShowNoteUsecase"
import { NoteWithMemos } from "@/features/note/domain/models"

type Props = {
  params: Promise<{
    noteId: string
  }>
}

const emptyNote: NoteWithMemos = {
  id: 0,
  title: "",
  userId: "",
  memos: [],
  createdAt: new Date(),
  updatedAt: new Date(),
}

export default async function NoteDetailPage({ params }: Props) {
  const user = await getAuthorizedUser()
  if (!user) redirect("/sign-in")
    
  const { noteId } = await params
  let noteDetail: NoteWithMemos|null = null
  if (noteId === "new") {
    noteDetail = emptyNote
  } else {
    const usecase = createShowNoteUsecase()
    const { note: dbNote } = await usecase.execute(Number(noteId), user.id)
    noteDetail = dbNote ?? null
  }

  return (
    <div className="w-full h-main">
      {noteDetail
        ? <NoteForm noteDetail={noteDetail} />
        : (
            <div className="flex justify-center items-center space-x-1">
              <FaExclamationTriangle />
              <span>ノートが見つかりません。</span>
            </div>
          )
      }
    </div>
  )
}
