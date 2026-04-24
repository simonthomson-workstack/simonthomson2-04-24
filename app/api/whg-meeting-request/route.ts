import { NextRequest, NextResponse } from "next/server";
import { createEmailTransporter, canSendEmail } from "@/lib/email";
import { storage } from "@/lib/storage";
import { z } from "zod";
import { WHG_MEETING_SOURCES } from "@shared/schema";

function escapeHtml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

const whgMeetingRateLimit = new Map<string, number[]>();

const HUBSPOT_PORTAL_ID = "4294602";
const HUBSPOT_FORM_GUID = "707b55e5-55c3-4e73-b862-4baef3588435";

export async function POST(request: NextRequest) {
  try {
    const schema = z.object({
      name: z.string().min(1, "Name is required").max(200),
      role: z.string().min(1, "Role is required").max(200),
      email: z.string().email("Valid email is required").max(200),
      phone: z.string().max(50).optional().or(z.literal("")),
      preferredDates: z.string().min(1, "Preferred dates are required").max(500),
      notes: z.string().max(2000).optional().or(z.literal("")),
      source: z.enum(WHG_MEETING_SOURCES).optional(),
    });

    const body = await request.json();
    const data = schema.parse(body);

    const ip = request.headers.get("x-forwarded-for") || "unknown";
    const now = Date.now();
    const windowMs = 60 * 60 * 1000;
    const maxPerWindow = 5;
    const timestamps = (whgMeetingRateLimit.get(ip) || []).filter(t => now - t < windowMs);
    if (timestamps.length >= maxPerWindow) {
      return NextResponse.json({ success: false, error: "Too many requests. Please try again later." }, { status: 429 });
    }
    timestamps.push(now);
    whgMeetingRateLimit.set(ip, timestamps);

    const failureReasons: string[] = [];

    const sendEmail = async (): Promise<boolean> => {
      if (!canSendEmail()) {
        failureReasons.push("SMTP not configured");
        return false;
      }
      try {
        const transporter = createEmailTransporter();
        const eName = escapeHtml(data.name);
        const eRole = escapeHtml(data.role);
        const eEmail = escapeHtml(data.email);
        const ePhone = data.phone ? escapeHtml(data.phone) : "<em>Not provided</em>";
        const eDates = escapeHtml(data.preferredDates);
        const eNotes = data.notes ? escapeHtml(data.notes).replace(/\n/g, "<br/>") : "<em>None</em>";

        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: ["matt.vondermuhll@everperform.com", "simon.thomson@everperform.com"],
          replyTo: data.email,
          subject: `${data.source === "defence" ? "WHG Defence Briefing Request" : "WHG Meeting Request"}: ${data.name} (${data.role})`,
          text: `New WHG meeting request from the partner page.\n\nName: ${data.name}\nRole: ${data.role}\nEmail: ${data.email}\nPhone: ${data.phone || "Not provided"}\nPreferred dates: ${data.preferredDates}\nNotes: ${data.notes || "None"}\n\nSubmitted: ${new Date().toISOString()}`,
          html: `<h2>New WHG Meeting Request</h2>
            <p style="color:#444;">A Wilson Hammond Group representative has requested an in-person Melbourne meeting via the partner page.</p>
            <table style="border-collapse:collapse;width:100%;max-width:600px;">
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;width:160px;">Name</td><td style="padding:8px;border-bottom:1px solid #eee;">${eName}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Role</td><td style="padding:8px;border-bottom:1px solid #eee;">${eRole}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;"><a href="mailto:${eEmail}">${eEmail}</a></td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Phone</td><td style="padding:8px;border-bottom:1px solid #eee;">${ePhone}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Preferred dates</td><td style="padding:8px;border-bottom:1px solid #eee;">${eDates}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;">Notes</td><td style="padding:8px;">${eNotes}</td></tr>
            </table>
            <p style="color:#888;font-size:12px;margin-top:16px;">Submitted: ${new Date().toISOString()}</p>`,
        });
        return true;
      } catch (emailErr) {
        const msg = emailErr instanceof Error ? emailErr.message : String(emailErr);
        console.error("WHG meeting email notification error:", emailErr);
        failureReasons.push(`email send failed: ${msg}`);
        return false;
      }
    };

    const sendToHubSpot = async (): Promise<boolean> => {
      try {
        const [firstName, ...rest] = data.name.trim().split(/\s+/);
        const lastName = rest.join(" ") || "(not provided)";
        const messageParts = [
          `Preferred dates: ${data.preferredDates}`,
          data.phone ? `Phone: ${data.phone}` : null,
          data.notes ? `Notes: ${data.notes}` : null,
        ].filter(Boolean);

        const isDefence = data.source === "defence";
        const hubspotFields = [
          { name: "firstname", value: firstName || data.name },
          { name: "lastname", value: lastName },
          { name: "email", value: data.email },
          { name: "company", value: "Wilson Hammond Group" },
          { name: "jobtitle", value: data.role },
          { name: "focus_area", value: isDefence ? "WHG defence briefing request" : "WHG meeting request" },
          { name: "lead_source", value: isDefence ? "WHG Defence Partner Page — Defence Briefing" : "WHG Partner Page — Arrange Meeting" },
          { name: "message", value: messageParts.join("\n") },
        ];

        const hubspotUrl = `https://api-ap1.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_GUID}`;
        const hsRes = await fetch(hubspotUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields: hubspotFields,
            context: {
              pageUri: request.headers.get("referer") || "https://everperform.com/partners/whg/eveda-X-everperform/",
              pageName: "WHG Partner Page — Arrange Meeting",
            },
          }),
        });

        if (hsRes.ok) return true;
        const hsBody = await hsRes.text();
        console.error("HubSpot submission failed:", hsRes.status, hsBody);
        failureReasons.push(`hubspot ${hsRes.status}`);
        return false;
      } catch (hsErr) {
        const msg = hsErr instanceof Error ? hsErr.message : String(hsErr);
        console.error("HubSpot submission error:", hsErr);
        failureReasons.push(`hubspot error: ${msg}`);
        return false;
      }
    };

    // Run email and HubSpot in parallel so neither can block the other.
    const [emailResult, hubspotResult] = await Promise.allSettled([sendEmail(), sendToHubSpot()]);
    const emailSent = emailResult.status === "fulfilled" && emailResult.value === true;
    const hubspotSent = hubspotResult.status === "fulfilled" && hubspotResult.value === true;

    let persisted = false;
    try {
      await storage.createWhgMeetingRequest({
        name: data.name,
        role: data.role,
        email: data.email,
        phone: data.phone || null,
        preferredDates: data.preferredDates,
        notes: data.notes || null,
        source: data.source ?? "eveda",
        emailSent,
        hubspotSent,
        failureReasons: failureReasons.length ? failureReasons.join("; ") : null,
      });
      persisted = true;
    } catch (persistErr) {
      const msg = persistErr instanceof Error ? persistErr.message : String(persistErr);
      console.error("WHG meeting request persistence error:", persistErr);
      failureReasons.push(`db persist failed: ${msg}`);
    }

    if (!emailSent && !hubspotSent) {
      if (persisted) {
        console.error("WHG meeting request not delivered but saved to DB for recovery:", failureReasons, data);
      } else {
        console.error("WHG meeting request not delivered AND not persisted:", failureReasons, data);
      }
      return NextResponse.json(
        {
          success: false,
          error:
            "We couldn't send your request automatically. Please email matt.vondermuhll@everperform.com and simon.thomson@everperform.com directly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Thanks — Matt and Simon have been notified and will be in touch shortly to confirm a time.",
      emailSent,
      hubspotSent,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("WHG meeting request error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
