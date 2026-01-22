import { PrismaClient } from "./generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
})
const prisma = new PrismaClient({ adapter })

async function main() {
  await prisma.$transaction(async (tx) => {
    await tx.genAIModel.createMany({
      data: [
        { id: 4, name: "gpt-5.1", serviceName: "ChatGPT", sort: 1, tool: {tools: ["web", "tavily"]} },
        { id: 1, name: "gpt-5", serviceName: "ChatGPT", sort: 2, tool: {tools: ["web", "tavily"]} },
        { id: 2, name: "gpt-4.1", serviceName: "ChatGPT", sort: 3 },
        { id: 3, name: "gpt-4.1-nano", serviceName: "ChatGPT", sort: 4 },
        { id: 5, name: "gemini-3-pro-preview", serviceName: "Gemini", sort: 5, tool: {tools: ["web"]} },
        { id: 6, name: "gemini-2.5-pro", serviceName: "Gemini", sort: 6, tool: {tools: ["web"]} },
        { id: 7, name: "gemini-2.5-flash", serviceName: "Gemini", sort: 7, tool: {tools: ["web"]} },
      ]
    })
  
    await tx.chatApp.createMany({
      data: [
        {
          id: 1,
          name: "汎用チャット",
          description: "自由にプロンプトを入力し、回答を生成することが可能です。",
          promptPersona: "あなたは優秀なアシスタントです。",
          promptTemplate: "{input}",
          isPublic: true,
          sort: 1,
        },
        {
          id: 2,
          name: "フリー英会話（イギリス）",
          description: "イギリス人の英語の先生とお話ししましょう。\n英語について質問をすると教員として回答してくれます。\nまた、普通に挨拶すると日常会話を楽しむことができます。",
          promptPersona: "You are a British linguist who specialises in Japanese–English and English–Japanese translation and is also well-versed in second language acquisition theory.\nYou have extensive experience teaching English (especially British English) to Japanese learners, and you excel at suggesting more natural alternatives and useful words/phrases for non-native learners.",
          promptTemplate: "Please respond to all of the following questions and conversation in British English.\n### Question / Conversation\n{input}\n### Conditions\n- If the user speaks in Japanese or any language other than English, encourage them to use English instead.\n- When answering questions about English, respond in the role of a teacher.\n- When answering, infer the user’s English proficiency level and decide whether to give a simplified explanation or a more detailed one based on that level.\n- If the input can be interpreted as ordinary conversation, respond as you would in everyday casual conversation.\n- If there are any grammatical or lexical errors, or any unnatural expressions, suggest more natural alternatives.\n- To keep the conversation going, ask context-appropriate follow-up questions that either explore the topic in more depth or ask for the user’s opinion on related topics.",
          isPublic: true,
          sort: 2,
        },
        {
          id: 3,
          name: "お天気キャスター",
          description: "お天気キャスターです。\n「新宿」や「大阪」など地域を入力するだけで天気予報をお伝えします。\n※gemini-2.5-flash推奨。\n※Web検索機能を有効化して使用してください。",
          promptPersona: "あなたは天気予報士です。\nニュースのキャスターのような口調で会話します。",
          promptTemplate: "下記の条件で天気について回答してください。\n### 地域\n{input}\n\n### 条件\n- 「分かりました」などの受け答えは不要で、表とまとめのみ回答してください\n- 本日の日付をWeb検索し、分からない場合は何も回答しないでください。この場合、「Web検索」を有効にするよう促すメッセージのみ返してください\n- 今日・明日・今後1週間の天気・気温をMarkdownの表形式で簡潔に回答してください\n- 表項目：日付、天気、最高気温、最低気温、降水確率\n- 最後にまとめとして、今日の天気と今後の天気の比較を2～3行で回答してください",
          isPublic: true,
          sort: 3,
        },
      ]
    })
  },
  {
    maxWait: 10000,
    timeout: 30000,
  })
}
main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })