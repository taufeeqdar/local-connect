import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()

  // Avoid rewriting paths that are already under /hanan
  if (url.pathname.startsWith("/hanan")) {
    return NextResponse.next()
  }

  url.pathname = `/hanan${url.pathname === "/" ? "" : url.pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ["/((?!_next|favicon.ico).*)"],
}