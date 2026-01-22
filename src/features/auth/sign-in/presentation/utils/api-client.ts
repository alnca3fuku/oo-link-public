import { fetchApi } from "@/utils/api/client"

export const signIn = async (
  email: string,
  password: string,
): Promise<Response> => {
  const body = JSON.stringify({ email, password })
  return fetchApi(`/sign-in`, {
    method: "POST",
    body
  })
}