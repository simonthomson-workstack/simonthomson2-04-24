import { NextRequest, NextResponse } from "next/server";
import { createEmailTransporter, canSendEmail } from "@/lib/email";
import { z } from "zod";

function escapeHtml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

const consultationRateLimit = new Map<string, number[]>();

export async function POST(request: NextRequest) {
  try {
    const schema = z.object({
      firstName: z.string().min(1, "First name is required"),
      lastName: z.string().min(1, "Last name is required"),
      organisation: z.string().min(1, "Organisation is required"),
      role: z.string().min(1, "Role is required"),
      email: z.string().email("Valid work email is required"),
      focusArea: z.string().min(1, "Please select a focus area"),
      message: z.string().optional(),
      source: z.string().optional(),
    });

    const body = await request.json();
    const data = schema.parse(body);

    const ip = request.headers.get("x-forwarded-for") || "unknown";
    const now = Date.now();
    const windowMs = 60 * 60 * 1000;
    const maxPerWindow = 5;
    const timestamps = (consultationRateLimit.get(ip) || []).filter(t => now - t < windowMs);
    if (timestamps.length >= maxPerWindow) {
      return NextResponse.json({ success: false, error: "Too many requests. Please try again later." }, { status: 429 });
    }
    timestamps.push(now);
    consultationRateLimit.set(ip, timestamps);

    const portalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
    const formGuid = process.env.NEXT_PUBLIC_HUBSPOT_FORM_GUID;

    if (portalId && formGuid) {
      const hubspotFields = [
        { name: "firstname", value: data.firstName },
        { name: "lastname", value: data.lastName },
        { name: "email", value: data.email },
        { name: "company", value: data.organisation },
        { name: "jobtitle", value: data.role },
        { name: "message", value: `[${data.focusArea}] ${data.message || ""}`.trim() },
        { name: "enquiry_type", value: "partner_enquiry" },
      ];

      const hubspotUrl = `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`;

      try {
        const hsRes = await fetch(hubspotUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields: hubspotFields,
            context: {
              pageUri: request.headers.get("referer") || "https://everperform.com/partners/gphr",
              pageName: `Consultation Request — ${data.source || "Partner page"}`,
            },
          }),
        });

        if (!hsRes.ok) {
          const hsBody = await hsRes.text();
          console.error("HubSpot submission failed:", hsRes.status, hsBody);
        }
      } catch (hsErr) {
        console.error("HubSpot submission error:", hsErr);
      }
    }

    if (canSendEmail()) {
      try {
        const transporter = createEmailTransporter();
        const eName = escapeHtml(`${data.firstName} ${data.lastName}`);
        const eOrg = escapeHtml(data.organisation);
        const eRole = escapeHtml(data.role);
        const eEmail = escapeHtml(data.email);
        const eFocus = escapeHtml(data.focusArea);
        const eMsg = data.message ? escapeHtml(data.message) : "<em>None</em>";
        const eSource = escapeHtml(data.source || "Partner page");

        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: "sales@everperform.com",
          replyTo: data.email,
          subject: `Consultation Request: ${data.firstName} ${data.lastName} — ${data.organisation}`,
          text: `New consultation request:\n\nName: ${data.firstName} ${data.lastName}\nOrganisation: ${data.organisation}\nRole: ${data.role}\nEmail: ${data.email}\nFocus Area: ${data.focusArea}\nAdditional Notes: ${data.message || "None"}\nSource: ${data.source || "Partner page"}\nDate: ${new Date().toISOString()}`,
          html: `<h2>New Consultation Request</h2>
            <table style="border-collapse:collapse;width:100%;max-width:600px;">
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Name</td><td style="padding:8px;border-bottom:1px solid #eee;">${eName}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Organisation</td><td style="padding:8px;border-bottom:1px solid #eee;">${eOrg}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Role</td><td style="padding:8px;border-bottom:1px solid #eee;">${eRole}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;"><a href="mailto:${eEmail}">${eEmail}</a></td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Focus Area</td><td style="padding:8px;border-bottom:1px solid #eee;">${eFocus}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Additional Notes</td><td style="padding:8px;border-bottom:1px solid #eee;">${eMsg}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;">Source</td><td style="padding:8px;">${eSource}</td></tr>
            </table>
            <p style="color:#888;font-size:12px;margin-top:16px;">Submitted: ${new Date().toISOString()}</p>`,
        });
      } catch (emailErr) {
        console.error("Consultation email notification error:", emailErr);
      }
    }

    return NextResponse.json({ success: true, message: "Thank you — we'll be in touch within one business day." });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("Consultation request error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
