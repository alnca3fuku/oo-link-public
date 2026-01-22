"use client"

import Link from "next/link"
import ThemeToggle from "./ThemeToggle"
import { HiOutlineBookOpen } from "react-icons/hi2"
import { HiOutlineMenu } from "react-icons/hi"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/presentation/components/ui/tooltip"
import UserMenu from "./UserMenu"

type Props = {
  onToggleMenu: () => void
}

export default function Header({ onToggleMenu }: Props) {

  return (
    <header
      className="fixed top-0 left-0 right-0 h-header border-b z-40 bg-background text-foreground"
    >
      <div className="mx-auto h-full px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger
              aria-label="メニュー表示"
              onClick={onToggleMenu}
              className="p-2 rounded-md cursor-pointer hover:text-primary-foreground hover:bg-primary header-action"
            >
              <HiOutlineMenu className="w-6 h-6" style={{ color: 'inherit' }} />
            </TooltipTrigger>
            <TooltipContent className="hidden md:block">
              <p>メニュー</p>
            </TooltipContent>
          </Tooltip>

          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger>
                <Link
                  href="/oo-link/home"
                  className="flex items-center gap-2 py-2 px-3 rounded-md hover:text-primary-foreground hover:bg-primary cursor-pointer header-logo"
                >
                  <HiOutlineBookOpen className="w-6 h-6" style={{ color: 'inherit' }} />
                  <span className="font-semibold">
                    <span className="tracking-zero-header">OO</span> Link
                  </span>
                </Link>
              </TooltipTrigger>
              <TooltipContent className="hidden md:block">
                <p>ホーム</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <UserMenu />
        </div>
      </div>
    </header>
  )
}
