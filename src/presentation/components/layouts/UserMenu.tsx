"use client"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/presentation/components/ui/tooltip"
import { RxPerson } from "react-icons/rx"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/presentation/components/ui/dropdown-menu"
import { ComponentPropsWithRef, forwardRef, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useAuth } from "@/presentation/components/providers/AuthProvider"
import { convertToJpDateString } from "@/utils/utils"
import { useSignOut } from "@/features/auth/sign-out/presentation/hooks/use-sign-out"

export default function UserMenu() {
  const [isPending, startTransition] = useTransition()
  const [open, setOpen] = useState(false)
  const { onSubmit: submitSignOut } = useSignOut()
  const router = useRouter()
  const { user } = useAuth()

  const MenuButton = forwardRef<
    HTMLButtonElement,
    ComponentPropsWithRef<"button">
  >((props, forwardRef) => {
    return <Tooltip>
      <TooltipTrigger
        aria-label="ユーザーメニュー"
        className="rounded-md p-2 cursor-pointer hover:text-primary-foreground hover:bg-primary header-action"
        {...props}
        ref={forwardRef}
        disabled={isPending}
      >
        <RxPerson className="w-5 h-5" style={{ color: 'inherit' }} />
      </TooltipTrigger>
      <TooltipContent className="hidden md:block">
        <p>ユーザーメニュー</p>
      </TooltipContent>
    </Tooltip>
  })

  const signOut = () => {
    startTransition(async () => {
      await submitSignOut()
    })
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
      <DropdownMenuTrigger
        asChild={true}
        disabled={isPending}
      >
        <MenuButton />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="mx-1 py-2 px-1"
      >
        <div className="px-2 mb-2">
          <h4 className="font-bold">
            {user?.display_name || "-"}
          </h4>
        </div>
        <div className="px-2">
          <h4 className="font-semibold text-sm">
            サインイン日時
          </h4>
          <p className="ml-4">{user?.last_sign_in_at ? convertToJpDateString(user?.last_sign_in_at) : "-"}</p>
        </div>
        <DropdownMenuSeparator
          className="dark:bg-foreground mx-1 mt-2"
        />
        <DropdownMenuItem
          onClick={async (e) => {
            e.preventDefault()
            setOpen(false)
            toast.success(`Hello, ${user?.display_name ?? "Unknown"}!`)
          }}
        >
          Hello
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={isPending}
          onClick={(e) => {
            e.preventDefault()
            setOpen(false)
            startTransition(() => {
              router.push("/oo-link/user/password")
            })
          }}
        >
          パスワード変更
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={isPending}
          onClick={(e) => {
            e.preventDefault()
            signOut()
          }}
        >
          サインアウト
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
