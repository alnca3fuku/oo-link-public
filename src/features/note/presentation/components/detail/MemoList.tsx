import { Button } from "@/presentation/components/ui/button"
import { Reorder } from "motion/react"
import { emptyMemo, MemosField, NoteForm } from "@/features/note/presentation/hooks/use-note-form"
import MemoReorderItem from "./MemoReorderItem"
import { LuClipboardPlus } from "react-icons/lu"

type Props = {
  memosField: MemosField
  form: NoteForm
  isPending: boolean
}

export default function Memos({
  memosField,
  form,
  isPending,
}: Props) {

  /** メモを移動したときのソート処理 */
  const reorderMemos = (newOrder: never[]) => {
    const currentIds = memosField.fields.map(f => f.id)
    newOrder.forEach((id, i) => {
      const currentI = currentIds.indexOf(id)
      if (currentI !== i) {
        memosField.move(currentI, i)
        currentIds.splice(i, 0, currentIds.splice(currentI, 1)[0])
      }
    })
  }

  return (<>
    <Reorder.Group
      values={memosField.fields.map(memo => memo.id)}
      dragListener={false}
      layoutScroll
      onReorder={reorderMemos}
      className="overflow-y-auto no-scrollbar not-sm:pb-12"
    >
      {memosField.fields.map((memo, i) => {
        return (
          <MemoReorderItem
            key={memo.id}
            memo={memo}
            memosField={memosField}
            form={form}
            isPending={isPending}
            i={i}
          />
        )
      })}
    </Reorder.Group>
    <Button
      disabled={isPending}
      variant={"default"}
      type={"button"}
      className="w-full px-4 py-2 not-sm:fixed not-sm:size-14 not-sm:bottom-4 not-sm:right-4 not-sm:p-2 bg-secondary"
      onClick={() => memosField.append({...emptyMemo}, { shouldFocus: false })}
    >
      <span className="not-sm:hidden">メモ追加</span>
      <LuClipboardPlus className="not-sm:size-full" />
    </Button>
  </>)
}