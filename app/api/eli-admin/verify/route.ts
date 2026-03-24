import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { masterPassword } = body as { masterPassword: string };
  const expected = process.env.ELI_MASTER_PASSWORD;
  if (!expected || masterPassword !== expected) {
    return NextResponse.json({ success: false, error: "Invalid master password" }, { status: 401 });
  }
  return NextResponse.json({ success: true });
}
