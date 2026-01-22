import { fetchApi } from "@/utils/api/client"

export const conversation = async (
  inputs: [{ key: string, content: string | null }],
  historyId: string | null,
  modelId: number,
  chatAppId: number,
  tools: string[],
): Promise<Response> => {
  const body = JSON.stringify({ inputs, historyId, modelId, chatAppId, tools })
  return fetchApi(`/genai/chat/conversation`, {
    method: "POST",
    body
  })
}