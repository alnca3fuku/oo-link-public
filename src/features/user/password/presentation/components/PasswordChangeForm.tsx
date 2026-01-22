"use client"

import { Form } from "@/presentation/components/ui/form"
import { Button } from "@/presentation/components/ui/button"
import { FormInput } from "@/presentation/components/forms/FormInput"
import React from "react"
import { usePasswordChange } from "@/features/user/password/presentation/hooks/use-password-change"
import { useTransition } from "react"

export default function PasswordChangeForm() {
  const { form, onSubmit, rootErrors } = usePasswordChange()
  const [isPending, startTransition] = useTransition()

  return (
    <Form {...form}>
      <h2 className="font-semibold text-2xl text-center mb-8">
        パスワード変更
      </h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          startTransition(async () => {
            await onSubmit()
          })
        }}
        className="grid grid-cols-1 gap-4 max-w-lg mx-auto py-12 sm:px-8 px-4 border-2 rounded-lg"
      >
        <FormInput
          control={form.control}
          name="password"
          label="新しいパスワード"
          type="password"
          disabled={isPending}
          autoComplete="new-password"
        />
        {rootErrors.length > 0 && (
          <div className="text-destructive text-sm">
            {rootErrors.map((error) => {
              return <p key={error}>{error}</p>
            })}
          </div>
        )}
        <Button
          className="mt-8"
          type="submit"
          disabled={isPending}
        >
          更新
        </Button>
      </form>
    </Form>
  )
}