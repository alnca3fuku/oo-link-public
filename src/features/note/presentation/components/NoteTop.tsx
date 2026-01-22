"use client"

import NoteList from "./NoteList"
import { NoteWithMemoCount } from "@/features/note/domain/models" 

type Props = {
  notes: NoteWithMemoCount[]
}

export default function NoteTop({ notes }: Props) {
  return (
    <NoteList notes={notes} />
  )
}
