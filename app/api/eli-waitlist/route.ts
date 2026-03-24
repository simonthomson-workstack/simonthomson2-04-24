import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { insertEliWaitlistSchema } from "@shared/schema";
import { createEmailTransporter, canSendEmail } from "@/lib/email";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = insertEliWaitlistSchema.parse(body);
    const entry = await storage.createEliWaitlistEntry(validatedData);

    if (canSendEmail()) {
      try {
        const transporter = createEmailTransporter();
        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: "wade.keenan@everperform.com",
          subject: `Eli Waitlist: ${validatedData.name} registered`,
          text: `New Eli waitlist registration:\n\nName: ${validatedData.name}\nEmail: ${validatedData.email}\nCompany: ${validatedData.company || "Not provided"}\nDate: ${new Date().toISOString()}`,
          html: `<h2>New Eli Waitlist Registration</h2><p><strong>Name:</strong> ${validatedData.name}</p><p><strong>Email:</strong> ${validatedData.email}</p><p><strong>Company:</strong> ${validatedData.company || "Not provided"}</p><p><strong>Date:</strong> ${new Date().toISOString()}</p>`,
        });
      } catch (emailErr) {
        console.error("Email notification error:", emailErr);
      }
    }

    return NextResponse.json({ success: true, id: entry.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("Eli waitlist error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
