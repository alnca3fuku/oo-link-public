import { fetchApi } from "@/utils/api/client"

export const signOut = async (): Promise<Response> => {
  return fetchApi(`/sign-out`, { method: "POST" })
}