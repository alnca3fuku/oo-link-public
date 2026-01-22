"use client"

import CustomMd from "@/presentation/components/CustomMd"

type Props = {
  content: string
}

export default function ChatError({ content }: Props) {
  return (
    <div className="mb-8 px-4 pt-4 pb-2 text-destructive">
      <CustomMd content={content} />
    </div>
  )
}