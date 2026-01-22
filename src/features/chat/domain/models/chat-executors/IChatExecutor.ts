export interface IChatExecutor {
  execute(): Promise<ReadableStream>
}