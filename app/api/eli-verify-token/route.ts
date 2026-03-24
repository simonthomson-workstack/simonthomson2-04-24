import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { verifyEliToken } from "@/lib/eli-token";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { token } = body as { token: string };
  if (!token) return NextResponse.json({ valid: false });

  const result = verifyEliToken(token);
  if (!result.valid) return NextResponse.json({ valid: false });

  if (result.email) {
    try {
      await storage.createEliAccessLog({
        codeId: "token-return",
        codeValue: "Returning visit",
        email: result.email,
      });
    } catch {}
  }

  return NextResponse.json({ valid: true });
}
