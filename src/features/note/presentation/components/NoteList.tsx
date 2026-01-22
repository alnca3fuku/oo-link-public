"use client"

import { RiStickyNoteAddLine } from "react-icons/ri"
import React from "react"
import { NoteWithMemoCount } from "@/features/note/domain/models"
import Link from "next/link"
import { convertToJpDateString } from "@/utils/utils"

type Props = {
  notes: NoteWithMemoCount[]
}

export default function NoteList({ notes }: Props) {
  return (
    <ul className="grid grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 lg:gap-4 gap-2 p-2 lg:p-4">
      <li key="new" className="not-sm:absolute not-sm:size-14 not-sm:bottom-4 not-sm:right-4">
        <Link
          className="shadow hover:opacity-70 rounded-md flex justify-center items-center size-full p-3 sm:p-6 bg-secondary text-secondary-foreground"
          href={"/oo-link/note/new"}
        >
          <span className="text-2xl hidden sm:block">新規</span>
          <RiStickyNoteAddLine className="size-full sm:size-8 sm:ml-2" />
        </Link>
      </li>
      {notes.map(note => {
        return (
          <li key={note.id}>
            <Link
              className="block w-full h-full bg-card text-card-foreground rounded-md shadow p-2 lg:p-6 hover:bg-secondary-light hover:text-secondary-foreground"
              href={`/oo-link/note/${note.id}`}
            >
              <div className="w-full h-full overflow-hidden">
                <h1 className="text-sm lg:text-2xl font-semibold mb-2 line-clamp-1">
                  {note.title}
                </h1>
                <p className="text-sm line-clamp-2 whitespace-pre-wrap">
                  メモ数: {note._count.memos}
                </p>
                <p className="text-sm line-clamp-2 whitespace-pre-wrap">
                  作成: {convertToJpDateString(note.createdAt, { second: undefined })}
                </p>
                <p className="text-sm line-clamp-2 whitespace-pre-wrap">
                  更新: {convertToJpDateString(note.updatedAt, { second: undefined })}
                </p>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
