import { NextRequest, NextResponse } from "next/server";
import { createEmailTransporter, canSendEmail } from "@/lib/email";
import { z } from "zod";

const evedaLeadSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  organisation: z.string().optional(),
  preferredContact: z.enum(["email", "phone", "either"]),
  message: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = evedaLeadSchema.parse(body);

    if (canSendEmail()) {
      try {
        const transporter = createEmailTransporter();
        await transporter.sendMail({
          from: `"Everperform Website" <${process.env.SMTP_USER || "noreply@everperform.com"}>`,
          to: "simon.thomson@everperform.com",
          bcc: "matt.vondermuhll@everperform.com",
          subject: `[Eveda HPP Lead] ${data.fullName} wants High Performance`,
          html: `
            <div style="font-family: -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <h2 style="color: #1a1a2e;">New Eveda × Everperform HPP Lead</h2>
              <p style="color: #666;">A new lead has submitted interest via the Eveda × Everperform HPP partnership page.</p>
              <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600; width: 140px;">Name</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.fullName}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Email</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.email}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Phone</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.phone || "Not provided"}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Organisation</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.organisation || "Not provided"}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Preferred Contact</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.preferredContact}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Message</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.message || "No message"}</td></tr>
              </table>
              <p style="color: #999; font-size: 12px; margin-top: 20px;">Source: /partners/eveda-x-everperform/</p>
            </div>
          `,
        });
      } catch (emailErr) {
        console.error("Eveda HPP lead email error:", emailErr);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.errors }, { status: 400 });
    }
    console.error("Eveda HPP lead error:", error);
    return NextResponse.json({ success: false, message: "Internal error" }, { status: 500 });
  }
}
