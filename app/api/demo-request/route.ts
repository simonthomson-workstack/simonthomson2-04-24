import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { insertDemoRequestSchema } from "@shared/schema";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = insertDemoRequestSchema.parse(body);
    const demoRequest = await storage.createDemoRequest(validatedData);
    return NextResponse.json({ success: true, id: demoRequest.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("Demo request error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
