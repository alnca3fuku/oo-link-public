"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/presentation/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/presentation/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/presentation/components/ui/popover"

type Props = {
  items: {
    value: string
    label: string
  }[]
  value?: string
  defaultValue?: string
  className?: string
  onValueChange?: (value: string) => void
  isOptional?: boolean
  disabled?: boolean
}

export function Combobox({
  items = [],
  value: controlledValue,
  defaultValue = "",
  className = "",
  onValueChange,
  isOptional = false,
  disabled = false,
}: Props) {
  const [open, setOpen] = React.useState(false)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const isControlled = typeof controlledValue === "string"
  const value = isControlled ? controlledValue! : uncontrolledValue

  const filterByLabel = React.useCallback(
    (_value: string, search: string, keywords?: string[]) => {
      if (!search) return 1
      const targetLabel = (keywords?.[0] ?? "").toLowerCase()
      return targetLabel.includes(search.toLowerCase()) ? 1 : 0
    },
    []
  )

  React.useEffect(() => {
    if (!isControlled) {
      setUncontrolledValue(defaultValue)
    }
  }, [defaultValue, isControlled])

  const handleSelect = (currentValue: string) => {
    const nextValue = isOptional
      ? currentValue === value ? "" : currentValue
      : currentValue
    if (!isControlled) {
      setUncontrolledValue(nextValue)
    }
    onValueChange?.(nextValue)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger disabled={disabled} asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            className,
            "justify-between hover:text-primary-foreground"
          )}
        >
          <span className="w-full line-clamp-1 text-left">
            {value
              ? items.find((item) => item.value === value)?.label
              : "選択してください"}
          </span>
          <ChevronsUpDown className="opacity-70"/>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="wrap-anywhere whitespace-pre-wrap p-0 w-full md:max-w-[60vw]"
      >
        <Command filter={filterByLabel}>
          <CommandInput placeholder="選択してください" className="h-9" />
          <CommandList className="max-h-80">
            <CommandEmpty>選択肢が見つかりません。</CommandEmpty>
            <CommandGroup>
              {items.map((item) => (
                <CommandItem
                  key={item.value}
                  value={item.value}
                  keywords={[item.label]}
                  onSelect={handleSelect}
                >
                  {item.label}
                  <Check
                    className={cn(
                      "ml-auto hover:text-primary-foreground",
                      value === item.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
