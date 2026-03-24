import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { verifyMasterPassword, unauthorizedResponse } from "@/lib/auth";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!verifyMasterPassword(request)) return unauthorizedResponse();
  try {
    const { id } = await params;
    const body = await request.json();
    const updates = body as Partial<{ code: string; label: string; isActive: boolean }>;
    const updated = await storage.updateEliAccessCode(id, updates);
    if (!updated) {
      return NextResponse.json({ error: "Code not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (error) {
    console.error("Eli admin update code error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!verifyMasterPassword(request)) return unauthorizedResponse();
  try {
    const { id } = await params;
    const deleted = await storage.deleteEliAccessCode(id);
    if (!deleted) {
      return NextResponse.json({ error: "Code not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Eli admin delete code error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
