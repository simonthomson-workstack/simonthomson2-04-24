import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { verifyMasterPassword, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!verifyMasterPassword(request)) return unauthorizedResponse();
  try {
    const logs = await storage.getEliAccessLogs();
    return NextResponse.json(logs);
  } catch (error) {
    console.error("Eli admin logs error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
