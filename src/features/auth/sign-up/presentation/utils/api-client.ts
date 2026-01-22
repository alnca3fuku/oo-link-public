import { fetchApi } from "@/utils/api/client"

export const signUp = async (
  email: string,
  password: string,
  displayName: string,
): Promise<Response> => {
  const body = JSON.stringify({ email, password, displayName })
  return fetchApi(`/sign-up`, {
    method: "POST",
    body
  })
}