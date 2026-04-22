import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { insertMarshLeadSchema } from "@shared/schema";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = insertMarshLeadSchema.parse(body);

    if (validatedData.honeypot) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const lead = await storage.createMarshLead({ ...validatedData, source: "partners/marsh" });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("Marsh lead submission error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
