
import { Input } from "@/presentation/components/ui/input"
import { FormControl, FormField, FormItem, FormMessage } from "@/presentation/components/ui/form"
import { NoteForm } from "@/features/note/presentation/hooks/use-note-form"

type Props = {
  form: NoteForm
  isPending: boolean
}

export default function TitleFormItem({
  form,
  isPending,
}: Props) {
  return (
    <FormField
      control={form.control}
      name="title"
      render={({ field }) => (
        <FormItem className="w-full mb-4">
          <FormControl>
            <Input
              {...field}
              disabled={isPending}
              placeholder="タイトル..."
              className="sm:text-xl"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}