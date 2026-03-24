import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { insertPshLeadSchema } from "@shared/schema";
import { createEmailTransporter, canSendEmail } from "@/lib/email";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = insertPshLeadSchema.parse(body);
    const lead = await storage.createPshLead(validatedData);

    if (canSendEmail()) {
      try {
        const transporter = createEmailTransporter();
        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: "simon.thomson@everperform.com",
          subject: `PSH Lead: ${validatedData.firstName} (${validatedData.email})`,
          text: `New PSH assessment lead:\n\nName: ${validatedData.firstName}\nEmail: ${validatedData.email}\nSource: ${validatedData.source || "PSHaccounting"}\nDate: ${new Date().toISOString()}`,
          html: `<h2>New PSH Assessment Lead</h2><p><strong>Name:</strong> ${validatedData.firstName}</p><p><strong>Email:</strong> ${validatedData.email}</p><p><strong>Source:</strong> ${validatedData.source || "PSHaccounting"}</p><p><strong>Date:</strong> ${new Date().toISOString()}</p>`,
        });
      } catch (emailErr) {
        console.error("PSH lead email notification error:", emailErr);
      }
    }

    return NextResponse.json({ success: true, id: lead.id, message: "Thank you — we'll be in touch within 24 hours." }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("PSH lead error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
