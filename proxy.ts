import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const host = request.headers.get("host") || "";

  // Redirect bare domain to www
  if (host === "everperform.com") {
    const url = request.nextUrl.clone();
    url.host = "www.everperform.com";
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.png|assets/).*)",
};
