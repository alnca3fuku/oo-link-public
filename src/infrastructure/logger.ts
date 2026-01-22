import pino from "pino"

const level = process.env.NODE_ENV === 'production' ? 'info' : 'trace'
const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
const logUrl = `${baseUrl}/api/log`

const baseLogger = pino({
  level, // 出力するログレベルを設定、指定したレベル以上のログが出力される
  timestamp: pino.stdTimeFunctions.isoTime, // タイムスタンプの形式の設定
  customLevels: {
    alert: 60,
    error: 50,
    warn: 40,
    info: 30,
    debug: 20,
    trace: 10,
  },
  useOnlyCustomLevels: true,
  browser: {
    // ブラウザのコンソールにログを出力しないようにする
    write: () => {},
    // ブラウザやミドルウェアのログをサーバーに送信するための設定
    transmit: {
      send: (level, logEvent) => {
        const messages = logEvent.messages
        const option = messages[0]
        const message = messages[1]
        fetch(logUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ level, message, option }),
          // ミドルウェアではnavigator.sendBeaconは使用できないため、keepalive:true の fetch を使用
          keepalive: true,
        })
      },
    },
  },
})

type Level = "alert"|"error"|"warn"|"info"|"debug"|"trace"

type Options = {
  userId?: string
  filename?: string
  requestPath?: string
  requestMethod?: string
  requestStatus?: number
  error?: unknown
}

export type LoggerProps = {
  level: Level
  message: string
  options?: Options
}

export const logger = (
  level: Level,
  message: string,
  options?: Options,
) => {
  let error: string | undefined
  if (options?.error) {
    error = typeof options.error === "string"
      ? options.error
      : `[${(options.error as Error).name}] ${(options.error as Error).message}`
  }
  const _options = { ...options, error }
  switch (level) {
    case "alert": return baseLogger.alert(_options, message)
    case "error": return baseLogger.error(_options, message)
    case "warn": return baseLogger.warn(_options, message)
    case "info": return baseLogger.info(_options, message)
    case "debug": return baseLogger.debug(_options, message)
    case "trace": return baseLogger.trace(_options, message)
    default: throw new Error("The logger level is invalid.")
  }
}