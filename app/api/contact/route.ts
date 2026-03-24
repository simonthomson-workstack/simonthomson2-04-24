import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { insertContactSchema } from "@shared/schema";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = insertContactSchema.parse(body);
    const contact = await storage.createContactSubmission(validatedData);
    return NextResponse.json({ success: true, id: contact.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("Contact submission error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
