import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";

  // Redirect bare domain to www
  if (host === "everperform.com") {
    const url = request.nextUrl.clone();
    url.host = "www.everperform.com";
    return NextResponse.redirect(url, 301);
  }

  // Redirect uppercase paths to lowercase (e.g. /partners/NAB-HPP → /partners/nab-hpp)
  const pathname = request.nextUrl.pathname;
  const lowered = pathname.toLowerCase();
  if (pathname !== lowered) {
    const url = request.nextUrl.clone();
    url.pathname = lowered;
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.png|assets/).*)",
};
