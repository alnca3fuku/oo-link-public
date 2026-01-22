import React from "react"
import { Button } from "../button"
import { cn } from "@/lib/utils"

type Props = {
  children: React.ReactNode
  className?: string
  onClick: (e?: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void
  disabled?: boolean
}

export default function IconButton({
  children,
  onClick,
  className = "",
  disabled = false,
}: Props) {
  return (
    <Button
      type={"button"}
      variant={"ghost"}
      size={"icon"}
      className={cn(
        "p-0 gap-0",
        className,
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </Button>
  )
}