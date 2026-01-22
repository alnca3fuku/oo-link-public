import { AzureKeyCredential } from "@azure/ai-form-recognizer"
import { DocumentAnalysisClient } from "@azure/ai-form-recognizer"
import { logger } from "../../logger"

const key = process.env.DOCUMENT_INTELLIGENCE_API_KEY || ""
const endpoint = process.env.DOCUMENT_INTELLIGENCE_ENDPOINT || ""

export function getDocumentIntelligenceClient(): DocumentAnalysisClient {
  if (!key || !endpoint) {
    const msg = "Document Intelligence api key or endpoint is not configured."
    logger("error", msg, { filename: __filename })
    throw new Error(msg)
  }

  const credential = new AzureKeyCredential(key)
  return new DocumentAnalysisClient(endpoint, credential)
}