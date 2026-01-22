"use client"

import { BsPlusCircle } from "react-icons/bs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/presentation/components/ui/dropdown-menu"
import { Button } from "@/presentation/components/ui/button"
import { useTools } from "@/features/chat/presentation/components/providers/ToolsProvider"
import { getToolName } from "@/utils/utils"

type Props = {
  disabled: boolean
  toolOptions: string[]
}

export default function ChatOptionMenu({ disabled, toolOptions }: Props) {
  const { tools, updateTools } = useTools()

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        asChild={true}
        disabled={disabled}
      >
        <Button
          size={"icon"}
          variant={"chatSend"}
          className="mr-4 rounded-full cursor-pointer"
          type="button"
        >
          <BsPlusCircle className="w-8 h-8" style={{ color: "inherit" }} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="mx-1 py-2 px-1"
        side={"top"}
        align={"start"}
      >
        {toolOptions.map(toolOption => {
          return (
            <DropdownMenuItem key={toolOption} onSelect={() => {
              const hasTool = tools.includes(toolOption)
              updateTools(
                hasTool ? "remove" : "add",
                [toolOption]
              )
            }}>
              {getToolName(toolOption)}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
