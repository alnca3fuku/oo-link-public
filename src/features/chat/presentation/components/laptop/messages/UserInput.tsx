"use client"

import CustomMd from "@/presentation/components/CustomMd"
import IconButton from "@/presentation/components/ui/customized/icon-button"
import { BsCopy } from "react-icons/bs"

type Props = {
  content: string
}

export default function UserInput({ content }: Props) {
  /** コンテントのコピー */
  const copyContent = () => {
    navigator.clipboard.writeText(content)
  }

  return (
    <div className="flex justify-end">
      <div className="relative mb-4 max-w-4/5 bg-card text-card-foreground rounded shadow px-4 pt-8 pb-2">
        <IconButton
          className="absolute top-0 right-0"
          onClick={copyContent}
        >
          <BsCopy className="w-5 h-5" />
        </IconButton>
        <CustomMd content={content} />
      </div>
    </div>
  )
}