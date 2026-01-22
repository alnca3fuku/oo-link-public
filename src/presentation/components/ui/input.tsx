import * as React from "react"

import { cn } from "@/lib/utils"

export type InputProps = React.ComponentProps<'input'>

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "w-full min-w-0 h-9 px-3 py-1 rounded-md border border-input outline-none bg-transparent placeholder:text-muted-foreground hover:opacity-70 focus:hover:opacity-100 flex transition-[color,box-shadow]",
        "selection:bg-primary selection:text-primary-foreground",
        "file:text-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none disabled:bg-muted",
        className
      )}
      {...props}
    />
  )
}

export { Input }
