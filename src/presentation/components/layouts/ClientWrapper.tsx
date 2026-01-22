"use client"

import React, { useState, useTransition } from "react"
import Header from "@/presentation/components/layouts/Header"
import LeftMenu from "@/presentation/components/layouts/LeftMenu"

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const [isPending, startTransition] = useTransition()
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="transition-colors duration-200 bg-background text-foreground overflow-x-hidden">
      <Header onToggleMenu={() => {
        if (isPending) return
        setMenuOpen(v => !v)
      }} />
      <LeftMenu
        open={menuOpen}
        setMenuOpen={setMenuOpen}
        isPending={isPending}
        startTransition={startTransition}
      />

      {menuOpen && (
        <div
          className="fixed top-header left-0 bottom-0 w-full bg-gray-900 dark:bg-gray-500 opacity-20 z-30"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="mt-header w-full">
        {children}
      </main>
    </div>
  )
}