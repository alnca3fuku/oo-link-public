import { INoteRepository } from "@/features/note/domain/repositories/INoteRepository"
import { NoteWithMemos, NoteWithMemoCount } from "../../domain/models"
import { prisma } from "@/infrastructure/db/prisma"

export class NoteRepository implements INoteRepository {
  async findAllWithMemoCountByUserId(userId: string): Promise<NoteWithMemoCount[]> {
    return await prisma.note.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      include: { _count: true },
    })
  }

  async findWithMemosByIdAndUserId(id: number, userId: string): Promise<NoteWithMemos|null> {
    return await prisma.note.findUnique({
      where: { id, userId },
      include: {
        memos: {
          orderBy: [{ sort: "asc" }, { updatedAt: "desc" }]
        }
      },
    })
  }

  async createWithMemos(
    title: string,
    userId: string,
    memos: { content: string, sort: number }[]
  ): Promise<NoteWithMemos> {
    const newNote = await prisma.note.create({
      data: {
        title,
        userId,
        memos: {createMany: {
          data: memos.map(memo => ({ content: memo.content, sort: memo.sort }))
        }}
      }
    })
    return await prisma.note.findUniqueOrThrow({
      where: { id: newNote.id },
      include: { memos: true },
    })
  }

  async updateWithMemos(
    id: number,
    title: string,
    memos: { id: number|undefined, content: string, sort: number }[]
  ): Promise<NoteWithMemos> {
    const existingMemos: { id: number, content: string, sort: number }[] = []
    const newMemos: { content: string, sort: number }[] = []
    memos.forEach(memo => {
      const { id, content, sort } = memo
      if (id !== undefined) {
        existingMemos.push({ id, content, sort })
      } else {
        newMemos.push({ content, sort })
      }
    })

    const updatedNote = await prisma.note.update({
      where: { id },
      data: {
        title,
        memos: {
          // 渡されていないメモは削除
          deleteMany: {
            id: { notIn: existingMemos.map(memo => memo.id) },
          },
          // 作成済みのメモは更新
          update: existingMemos
            .map(memo => {
              const { id, content, sort } = memo
              return { where: {id}, data: {content, sort} }
            }),
          // 新規のメモは作成
          createMany: { data: newMemos }
        }
      },
    })
    return await prisma.note.findUniqueOrThrow({
      where: { id: updatedNote.id },
      include: { memos: true },
    })
  }

  async deleteByIdAndUserId(id: number, userId: string): Promise<boolean> {
    const result = await prisma.note.deleteMany({
      where: { id, userId },
    })
    return result.count > 0
  }
}
