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
  // Exception: the WHG partner page intentionally keeps a capital X in its slug.
  const pathname = request.nextUrl.pathname;
  const lowered = pathname.toLowerCase();
  const isWhgEvedaPath = pathname.toLowerCase().startsWith("/partners/whg/eveda-x-everperform");
  if (pathname !== lowered && !isWhgEvedaPath) {
    const url = request.nextUrl.clone();
    url.pathname = lowered;
    return NextResponse.redirect(url, 301);
  }
  // For the WHG path, force the canonical capital X form.
  if (isWhgEvedaPath) {
    const canonical = pathname.replace(/\/eveda-x-everperform/i, "/eveda-X-everperform");
    if (canonical !== pathname) {
      const url = request.nextUrl.clone();
      url.pathname = canonical;
      return NextResponse.redirect(url, 301);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.png|assets/).*)",
};
