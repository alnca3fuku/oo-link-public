import { fetchApi } from "@/utils/api/client"

export const getProfile = async (): Promise<Response> => {
  return fetchApi(`/profile`, { method: "POST" })
}