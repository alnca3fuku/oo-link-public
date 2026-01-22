import { NextRequest, NextResponse } from "next/server"
import { getAuthorizedUser } from "@/infrastructure/data/auth"
import { logger } from "@/infrastructure/logger"
import { User } from "@supabase/supabase-js"
import { CustomZodError } from "@/server/api/types/error"

/**
 * The actual API route handler that receives the request and the authenticated user.
 */
export type AuthenticatedRouteHandler = (
  request: NextRequest,
  user: User,
) => Promise<NextResponse>

/**
 * A higher-order function to wrap Next.js API route handlers with authentication.
 * It checks for an authorized user and passes the user object to the handler.
 * If authentication fails, it returns a 401 Unauthorized response.
 *
 * @param handler The route handler to execute upon successful authentication.
 * @returns A Next.js API route handler.
 */
export function withAuth(handler: AuthenticatedRouteHandler) {
  return async (request: NextRequest): Promise<NextResponse> => {
    const user = await getAuthorizedUser()

    if (!user) {
      logger("warn", "Failed to authenticate a user.", {
        requestPath: request.nextUrl.pathname,
        requestMethod: request.method,
        requestStatus: 401,
      })
      const errors: CustomZodError[] = [{
        name: "root",
        errors: ["認証に失敗しました。"]
      }]
      return NextResponse.json({ errors }, { status: 401 })
    }

    // If authentication is successful, call the original handler with the user object.
    return handler(request, user)
  }
}