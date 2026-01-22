import NoteTop from "@/features/note/presentation/components/NoteTop"
import { getAuthorizedUser } from "@/infrastructure/data/auth"
import { createShowNoteListUsecase } from "@/features/note/usecases/factories/createShowNoteListUsecase"
import { redirect } from "next/navigation"

export default async function NotePage() {
  const user = await getAuthorizedUser()
  if (!user) redirect("/sign-in")

  const usecase = createShowNoteListUsecase()
  const { notes } = await usecase.execute(user.id)

  return (
    <div className="w-full h-fit">
      <NoteTop notes={notes} />
    </div>
  )
}
