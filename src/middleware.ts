import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/infrastructure/services/supabase/middleware"
import {
  PUBLIC_ROUTES,
  AUTH_ROUTES,
  API_AUTH_PREFIXES,
  API_PREFIX,
  APP_ROOT_PATH,
} from "@/route"
import { isAuthApiError } from "@supabase/supabase-js"

export async function middleware(request: NextRequest) {
  const supabase = createClient(request)
  let user = null
  try {
    const { data: { user: authUser }} = await supabase.auth.getUser()
    user = authUser
  } catch (error) {
    if (isAuthApiError(error)) {
      return NextResponse.json({
        errors: [{
          name: "root",
          error: { message: "認証に失敗しました。" }
        }]
      }, { status: error.status })
    }
  }

  const { nextUrl } = request

  const isLoggedIn = !!user
  const isApiAuthRoute = API_AUTH_PREFIXES.some(prefix => {
    return nextUrl.pathname.startsWith(prefix)
  })
  const isApiRoute = nextUrl.pathname.startsWith(API_PREFIX) && !isApiAuthRoute
  const isPublicRoute = PUBLIC_ROUTES.includes(nextUrl.pathname)
  const isAuthRoute = AUTH_ROUTES.includes(nextUrl.pathname)
  const isRootRoute = [""].includes(nextUrl.pathname)
  const isAppRootRoute = [APP_ROOT_PATH].includes(nextUrl.pathname)


  // 認証画面/APIであればパス
  if (
    isApiAuthRoute ||
    (!isLoggedIn && isAuthRoute)
  ) return null

  // APIで未認証のときは401を返す（リダイレクトしない）
  if (!isLoggedIn && isApiRoute) {
    return NextResponse.json({
      errors: [{
        name: "root",
        error: { message: "認証に失敗しました。" }
      }]
    }, { status: 401 })
  }

  // 未認証のとき、公開しているページ以外は認証画面へ
  if (!isLoggedIn && !isPublicRoute) {
    return NextResponse.redirect(new URL('/sign-in', nextUrl))
  }

  // 認証後は認証画面/ルートパスに飛ばない
  if (isLoggedIn && (isAuthRoute || isRootRoute || isAppRootRoute)) {
    return NextResponse.redirect(new URL("/oo-link/home", nextUrl))
  }

  return null
}

export const config = {
  matcher: ["/((?!auth|_next/static|_next/image|favicon.ico).*)"],
}