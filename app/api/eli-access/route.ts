import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { generateEliToken } from "@/lib/eli-token";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const schema = z.object({
      code: z.string().min(1),
      email: z.string().email("Invalid email format"),
    });
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: "Valid email and code are required" }, { status: 400 });
    }
    const { code, email } = parsed.data;

    const accessCode = await storage.getEliAccessCodeByCode(code);
    if (!accessCode) {
      return NextResponse.json({ success: false, error: "Invalid access code" });
    }

    await storage.createEliAccessLog({
      codeId: accessCode.id,
      codeValue: accessCode.code,
      email,
    });

    const token = generateEliToken(email);
    return NextResponse.json({ success: true, token, isAdmin: accessCode.label === "Admin" });
  } catch (error) {
    console.error("Eli access error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
