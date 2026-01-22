"use client"

import { cn } from "@/lib/utils"
import Link from "next/link"
import React from "react"
import ReactMarkdown, { ExtraProps } from "react-markdown"
import remarkGfm from "remark-gfm"

type Props = {
  content: string
}

export default function CustomMd({ content }: Props) {
  return (
    <div className="wrap-anywhere react-markdown leading-6.5">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: H1,
          h2: H2,
          h3: H3,
          h4: H4,
          h5: H5,
          h6: H6,
          p: P,
          ol: Ol,
          ul: Ul,
          li: Li,
          table: Table,
          th: Th,
          td: Td,
          strong: Strong,
          a: A,
          pre: Pre,
          code: Code,
          hr: Hr,
          blockquote: Blockquote,
        }}
      >
        { content }
      </ReactMarkdown>
    </div>
  )
}

function H1(props: ExtraProps) {
  return (
    <h1
      className="font-extrabold text-4xl my-2"
      {...props}
    />
  )
}

function H2(props: ExtraProps) {
  return (
    <h2
      className="font-bold text-3xl my-2"
      {...props}
    />
  )
}

function H3(props: ExtraProps) {
  return (
    <h3
      className="font-bold text-2xl my-2"
      {...props}
    />
  )
}

function H4(props: ExtraProps) {
  return (
    <h4
      className="font-semibold text-xl my-2"
      {...props}
    />
  )
}

function H5(props: ExtraProps) {
  return (
    <h5
      className="font-semibold text-lg my-2"
      {...props}
    />
  )
}

function H6(props: ExtraProps) {
  return (
    <h6
      className="font-semibold text-md my-2"
      {...props}
    />
  )
}

function P(props: ExtraProps) {
  return (
    <p
      className="whitespace-pre-wrap"
      {...props}
    />
  )
}

function Ol(props: ExtraProps) {
  return (
    <ol
      className="my-2 ml-4 pl-4 list-decimal"
      {...props}
    />
  )
}

function Ul(props: ExtraProps) {
  return (
    <ul
      className="my-2 ml-4 pl-4 list-disc"
      {...props}
    />
  )
}

function Li(props: ExtraProps) {
  return (
    <li
      className=""
      {...props}
    />
  )
}

function Table(props: ExtraProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table
        className="my-4 border border-foreground border-collapse table-fixed"
        {...props}
      />
    </div>
  )
}

function Th(props: ExtraProps) {
  return (
    <th
      className="px-2 py-1 border border-foreground font-semibold"
      {...props}
    />
  )
}

/** 子要素を再帰的にテキストとして抽出する */
function recursiveChildExtract(children: unknown): string {
  if (!children || !Array.isArray(children)) return ""
  return children.reduce((prev, child) => {
    if (child.type !== "text") {
      return recursiveChildExtract(child.children)
    }
    const { value } = child
    return `${prev}${value === "<br>" ? "\n" : value}`
  }, "")
}

function Td(props: ExtraProps) {
  let content = ""
  if (props.node?.children) {
    const { children } = props.node
    
    content = recursiveChildExtract(children)
  }
  let minWidth = "min-w-32"
  if (content.length > 40) {
    minWidth = "min-w-64"
  } else if (content.length > 20) {
    minWidth = "min-w-40"
  }
  return (
    <td
      className={cn(
        minWidth,
        "px-2 py-1 border border-foreground whitespace-pre-wrap"
      )}
      {...props}
    >
      {content}
    </td>
  )
}

function Strong(props: ExtraProps) {
  return (
    <strong
      className="font-semibold"
      {...props}
    />
  )
}

function A(props: ExtraProps) {
  const hrefProp = props.node?.properties.href
  const href: string = typeof hrefProp === "string"
    ? hrefProp
    : "#"
  return (
    <Link
      className="cursor-pointer hover:underline text-link mx-1"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  )
}

function Pre(props: ExtraProps) {
  return (
    <pre
      className="my-2 p-2 overflow-x-auto rounded-sm block bg-gray-800 text-gray-100"
      {...props}
    />
  )
}

function Code(props: ExtraProps) {
  return (
    <code
      className=""
      {...props}
    />
  )
}

function Hr(props: ExtraProps) {
  return (
    <hr
      className="my-2 sm:my-4 border-foreground"
      {...props}
    />
  )
}

function Blockquote(props: ExtraProps) {
  return (
    <blockquote
      className="border-l-4 border-gray-400 bg-gray-300 dark:bg-background px-2 sm:pr-4 pt-2 pb-1 rounded-xs my-2"
      {...props}
    />
  )
}