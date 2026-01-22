import { FormControl, FormField, FormItem, FormMessage } from "@/presentation/components/ui/form"
import { Textarea } from "@/presentation/components/ui/textarea"
import { NoteForm } from "@/features/note/presentation/hooks/use-note-form"

type Props = {
  form: NoteForm
  isPending: boolean
  itemIndex: number
}

export default function MemoFormItem({
  form,
  isPending,
  itemIndex,
}: Props) {
  return (
    <FormField
      control={form.control}
      name={`memos.${itemIndex}.content`} // 変更対象のキー名を設定する
      render={({ field }) => (
        <FormItem className="select-none w-full">
          <FormControl>
            <Textarea
              {...field}
              disabled={isPending}
              placeholder="メモ..."
              className="min-h-8 px-1 py-0 border-none rounded-none leading-6.5 resize-none"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}