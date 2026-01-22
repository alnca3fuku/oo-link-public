import { withAuth } from "@/server/api/with-auth"
import { saveLog } from "@/features/log/presentation/controllers/logController"

export const POST = withAuth(saveLog)