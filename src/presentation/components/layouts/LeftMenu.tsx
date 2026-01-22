"use client"
import React from "react"
import { Button } from "../ui/button"
import { useRouter } from "next/navigation"

type Props = {
  open: boolean
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
  isPending: boolean
  startTransition: React.TransitionStartFunction
}

export default function LeftMenu({
  open,
  setMenuOpen,
  isPending,
  startTransition,
}: Props) {
  const router = useRouter()

  const menus = [
    {label: "Home", path: "/oo-link/home"},
    {label: "Chat", path: "/oo-link/chat"},
    {label: "Note", path: "/oo-link/note"},
    {label: "Test", path: "/oo-link/test"},
  ]

  const handleOnClick = async (path: string) => {
    startTransition(() => {
      router.push(path)
      setMenuOpen(false)
    })
  }
  return (
    <aside
      className="bg-sidebar text-sidebar-foreground border-r-[1px] border-solid border-r-sidebar-border fixed top-header left-0 bottom-0 w-56 transform z-40"
      style={{
        transform: open ? 'translateX(0)' : 'translateX(-100%)',
        pointerEvents: open ? 'auto' : 'none',
        transition: 'transform 250ms ease'
      }}
      aria-hidden={!open}
    >
      <nav className="p-4">
        <ul className="space-y-2">
          {menus.map((menu, i) => {
            return (
              <li key={i} className="hover:text-primary-foreground">
                <Button
                  className="px-3 py-2 w-full bg-background shadow-none rounded hover:bg-primary text-inherit"
                  onClick={(e) => {
                    e.preventDefault()
                    handleOnClick(menu.path)
                  }}
                  disabled={isPending}
                >
                  {menu.label}
                </Button>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
