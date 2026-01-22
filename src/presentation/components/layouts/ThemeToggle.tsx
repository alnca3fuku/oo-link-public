"use client"
import { useTheme } from "next-themes"
import React, { useEffect, useState } from "react"
import { BsSun, BsMoon } from "react-icons/bs"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/presentation/components/ui/tooltip"

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!mounted) return
    const current = theme === "system" ? systemTheme : theme
    const el = document.documentElement
    if (current === "dark") el.classList.add("dark")
    else el.classList.remove("dark")
  }, [theme, systemTheme, mounted])

  if (!mounted) return <span className="w-6 h-6 inline-block" />

  const current = theme === "system" ? systemTheme : theme

  return (
    <Tooltip>
      <TooltipTrigger
        aria-label="テーマカラートグル"
        onClick={() => setTheme(current === "dark" ? "light" : "dark")}
        className="p-2 rounded-md cursor-pointer hover:text-primary-foreground hover:bg-primary header-action"
      >
        {current === "dark" ? (
          <BsSun className="w-5 h-5" style={{ color: 'inherit' }} />
        ) : (
          <BsMoon className="w-5 h-5" style={{ color: 'inherit' }} />
        )}
      </TooltipTrigger>
      <TooltipContent className="hidden md:block">
        {current === "dark" ? (
          <p>ライトモード</p>
        ) : (
          <p>ダークモード</p>
        )}
      </TooltipContent>
    </Tooltip>
  )
}
