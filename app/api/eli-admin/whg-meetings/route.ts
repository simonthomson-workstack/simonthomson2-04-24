import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { verifyMasterPassword, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!verifyMasterPassword(request)) return unauthorizedResponse();
  try {
    const entries = await storage.getWhgMeetingRequests();
    return NextResponse.json(entries);
  } catch (error) {
    console.error("Eli admin whg-meetings error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
