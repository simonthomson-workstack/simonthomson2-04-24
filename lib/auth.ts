import { NextRequest, NextResponse } from "next/server";

export function verifyMasterPassword(request: NextRequest): boolean {
  const masterPassword = request.headers.get("x-master-password");
  const expected = process.env.ELI_MASTER_PASSWORD;
  return !!expected && masterPassword === expected;
}

export function unauthorizedResponse() {
  return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
}
