import { fetchApi } from "@/utils/api/client"

export const createNote = async (
  title: string,
  memos: {
    content: string
    sort: number
  }[]
): Promise<Response> => {
  const body = JSON.stringify({ title, memos })
  return fetchApi(`/note`, { method: "POST", body })
}

export const updateNote = async (
  id: number,
  title: string,
  memos: {
    id: number|undefined
    content: string
    sort: number
  }[]
): Promise<Response> => {
  const body = JSON.stringify({ id, title, memos })
  return fetchApi(`/note/${id}`, { method: "PUT", body })
}

export const deleteNote = async (id: number): Promise<Response> => {
  return fetchApi(`/note/${id}`, { method: "DELETE" })
}

export const ocrFile = async (formData: FormData): Promise<Response> => {
  return fetchApi(`/note/ocr`, { method: "POST", body: formData })
}
