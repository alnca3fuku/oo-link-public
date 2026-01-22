"use client"

import CustomMd from "@/presentation/components/CustomMd"
import IconButton from "@/presentation/components/ui/customized/icon-button"
import { BsCopy } from "react-icons/bs"

type Props = {
  content: string
}

export default function ModelOutput({ content }: Props) {
  /** コンテントのコピー */
  const copyContent = () => {
    navigator.clipboard.writeText(content)
  }

  return (
    <div className="relative mb-8 px-2 pt-8 pb-4">
      <IconButton
        className="absolute top-0 left-0"
        onClick={copyContent}
      >
        <BsCopy className="w-5 h-5" />
      </IconButton>
      <CustomMd content={content} />
    </div>
  )
}