const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ""

// 基本的なFetch関数
export const fetchApi = async (
  endpoint: string,
  options: {
    headers?: [string, string][] | Record<string, string>,
    method?: "GET" | "POST" | "PUT" | "DELETE",
    body?: string | FormData | null,
  } = {}
) => {
  const url = `${BASE_URL}/api${endpoint}`
  const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData
  const headers = new Headers(options.headers)
  if (!isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json")
  }

  const response = await fetch(url, {
    ...options,
    headers,
  })

  return response
}
