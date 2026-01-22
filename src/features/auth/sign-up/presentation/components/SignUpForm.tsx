"use client"
import { Form } from "@/presentation/components/ui/form"
import { Button } from "@/presentation/components/ui/button"
import { FormInput } from "@/presentation/components/forms/FormInput"
import React from "react"
import { useSignUp } from "@/features/auth/sign-up/presentation/hooks/use-sign-up"
import { useTransition } from "react"

export default function SignUpForm() {
  const { form, onSubmit, rootErrors } = useSignUp()
  const [isPending, startTransition] = useTransition()

  return (
    <Form {...form}>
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
          name="displayName"
          label="表示名"
          disabled={isPending}
        />
        <FormInput
          control={form.control}
          name="email"
          label="メールアドレス"
          type="email"
          autoComplete="email"
          disabled={isPending}
        />
        <FormInput
          control={form.control}
          name="password"
          label="パスワード"
          type="password"
          autoComplete="new-password"
          disabled={isPending}
        />
        {rootErrors.length > 0 && (
          <div className="text-destructive text-sm">
            {rootErrors.map((error) => {
              return <p key={error}>{error}</p>
            })}
          </div>
        )}
        <Button
          type="submit"
          disabled={isPending}
        >
          サインアップ
        </Button>
      </form>
    </Form>
  )
}