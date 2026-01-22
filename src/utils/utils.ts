import { TOOLS } from "@/constants/const"

/** 日本時間文字列の生成 */
export function convertToJpDateString(
  originalDate: string|Date,
  option?: Intl.DateTimeFormatOptions
): string|undefined {
  let date: Date|undefined
  if (typeof originalDate === "string") {
    date = new Date(originalDate)
  }
  if (originalDate instanceof Date) {
    date = originalDate
  }
  if (!date) return undefined

  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Tokyo",
    ...option,
  }
  return new Intl.DateTimeFormat("ja-JP", options).format(date)
}

export const getToolName = (tool: string) => {
  const targetTool = TOOLS.find(t => t.tool === tool)
  if (!targetTool) throw new Error("Tool is invalid.")
  return targetTool.name
}