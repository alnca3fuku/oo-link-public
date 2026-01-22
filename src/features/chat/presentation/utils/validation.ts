import z from "zod"

const inputs = z.array(
  z.object({
    key: z.string()
      .refine(
        key => key === "input",
        { message: "プロンプトキーを認識できません。" }
      ),
    content: z.string({ message: "プロンプト形式が正しくありません。" })
      .min(1, { message: "プロンプトを入力してください。" }),
  })
).min(1, { message: "プロンプトを入力してください。" })
const historyId = z.string({ message: "履歴ID形式が正しくありません。" })
  .nullable()
const modelId = z.number({ message: "モデルID形式が正しくありません。" })
  .min(1, { message: "モデルを選択してください。" })
const chatAppId = z.number({ message: "チャットアプリID形式が正しくありません。" })
  .min(1, { message: "チャットアプリを選択してください。" })
const tools = z.array(
  z.string({ message: "ツール形式が正しくありません。" })
)

export const conversationRequestSchema = z.object({
  inputs,
  historyId,
  modelId,
  chatAppId,
  tools, 
})