import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { insertNewsletterSchema } from "@shared/schema";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = insertNewsletterSchema.parse(body);
    const subscription = await storage.createNewsletterSubscription(validatedData);
    return NextResponse.json({ success: true, id: subscription.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Invalid email address", details: error.errors }, { status: 400 });
    }
    console.error("Newsletter subscription error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
