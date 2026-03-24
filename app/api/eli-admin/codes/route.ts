import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { verifyMasterPassword, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!verifyMasterPassword(request)) return unauthorizedResponse();
  try {
    const codes = await storage.getEliAccessCodes();
    return NextResponse.json(codes);
  } catch (error) {
    console.error("Eli admin codes error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!verifyMasterPassword(request)) return unauthorizedResponse();
  try {
    const body = await request.json();
    const { code, label } = body as { code: string; label?: string };
    if (!code) {
      return NextResponse.json({ error: "Code is required" }, { status: 400 });
    }
    const accessCode = await storage.createEliAccessCode({ code, label: label || null, isActive: true });
    return NextResponse.json(accessCode);
  } catch (error: any) {
    console.error("Eli admin create code error:", error);
    return NextResponse.json({ error: error.message || "Failed to create code" }, { status: 400 });
  }
}
