import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  const hostname = request.headers.get("host") || ""

  // Only rewrite for the hanan-connect deployment
  if (hostname.includes("local-connect-jawahar-nagar")) {
    const url = request.nextUrl.clone()
    if (!url.pathname.startsWith("/hanan")) {
      url.pathname = `/hanan${url.pathname === "/" ? "" : url.pathname}`
      return NextResponse.rewrite(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next|favicon.ico).*)"],
}