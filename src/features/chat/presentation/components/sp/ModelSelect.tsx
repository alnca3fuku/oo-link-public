"use client"

import { useModel } from "@/features/chat/presentation/components/providers/ModelProvider"
import { useModels } from "@/features/chat/presentation/components/providers/ModelsProvider"
import { useTools } from "@/features/chat/presentation/components/providers/ToolsProvider"
import { Button } from "@/presentation/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/presentation/components/ui/dialog"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { HiOutlineSelector } from "react-icons/hi"

export default function ModelSelect() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const { model: currentModel, setModel } = useModel()
  const { models } = useModels()
  const { updateTools } = useTools()

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={true}
          className={"w-full p-2 my-2 flex justify-between items-center hover:text-primary-foreground"}
        >
          <span className="w-full line-clamp-1 text-left">
            {currentModel?.name}
          </span>
          <HiOutlineSelector className="size-6 text-muted-foreground" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>モデル</DialogTitle>
          <DialogDescription>利用モデルを選択してください。</DialogDescription>
        </DialogHeader>
        <div className="w-full">
          <ul className="w-full list-none min-h-24 h-80 overflow-y-auto">
            {models.map(model => {
              return (
                <li
                  key={model.id}
                  onClick={() => {
                    setModel(model)
                    updateTools("replace", [])
                    setDialogOpen(false)
                  }}
                  className={cn(
                    model.id === currentModel?.id ? "bg-primary text-primary-foreground" : "",
                    "leading-loose rounded-md p-2 mb-2 border border-primary dark:border-muted"
                  )}
                >
                  <p className="line-clamp-2">
                    {model.name}
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  )
}