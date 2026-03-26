import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { insertCpaEventLeadSchema } from "@shared/schema";
import { createEmailTransporter, canSendEmail } from "@/lib/email";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = insertCpaEventLeadSchema.parse(body);
    const leadSource = (body.source as string) || "CPA-Vic-MAR26";
    const lead = await storage.createCpaEventLead(validatedData);

    const portalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
    const formGuid = process.env.NEXT_PUBLIC_HUBSPOT_FORM_GUID;

    if (portalId && formGuid) {
      const nameParts = validatedData.fullName.trim().split(/\s+/);
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";
      const interestList = validatedData.primaryInterest.join(", ");

      const hubspotFields = [
        { name: "firstname", value: firstName },
        { name: "lastname", value: lastName },
        { name: "email", value: validatedData.email },
        { name: "company", value: validatedData.organisation },
        { name: "jobtitle", value: validatedData.roleTitle || "" },
        { name: "message", value: `[${leadSource}] Interest: ${interestList}. Team size: ${validatedData.teamSize}. Discount: ${validatedData.claimDiscount ? "Yes" : "No"}. ${validatedData.message || ""}`.trim() },
        { name: "enquiry_type", value: "contact_enquiry" },
      ];

      const hubspotUrl = `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`;

      try {
        const hsRes = await fetch(hubspotUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields: hubspotFields,
            context: {
              pageUri: request.headers.get("referer") || `https://everperform.com/offer/psh-compliance-mar26`,
              pageName: `${leadSource} Event Lead`,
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
        const interestList = validatedData.primaryInterest.join(", ");
        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: "simon.thomson@everperform.com",
          subject: `${leadSource} Lead: ${validatedData.fullName} (${validatedData.organisation})`,
          text: `New ${leadSource} lead:\n\nName: ${validatedData.fullName}\nEmail: ${validatedData.email}\nOrganisation: ${validatedData.organisation}\nRole: ${validatedData.roleTitle || "Not provided"}\nTeam Size: ${validatedData.teamSize}\nInterest: ${interestList}\nDiscount Claimed: ${validatedData.claimDiscount ? "Yes" : "No"}\nMessage: ${validatedData.message || "None"}\nSource: ${leadSource}\nDate: ${new Date().toISOString()}`,
          html: `<h2>New ${leadSource} Lead</h2>
<p><strong>Name:</strong> ${validatedData.fullName}</p>
<p><strong>Email:</strong> ${validatedData.email}</p>
<p><strong>Organisation:</strong> ${validatedData.organisation}</p>
<p><strong>Role:</strong> ${validatedData.roleTitle || "Not provided"}</p>
<p><strong>Team Size:</strong> ${validatedData.teamSize}</p>
<p><strong>Interest:</strong> ${interestList}</p>
<p><strong>Discount Claimed:</strong> ${validatedData.claimDiscount ? "Yes" : "No"}</p>
<p><strong>Message:</strong> ${validatedData.message || "None"}</p>
<p><strong>Source:</strong> ${leadSource}</p>
<p><strong>Date:</strong> ${new Date().toISOString()}</p>`,
        });
      } catch (emailErr) {
        console.error("CPA event lead email notification error:", emailErr);
      }
    }

    return NextResponse.json({
      success: true,
      id: lead.id,
      message: "Thanks! Tom and the Everperform team will be in touch within 48 hours to arrange your complimentary consultation.",
    }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("CPA event lead error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const leads = await storage.getCpaEventLeads();
    return NextResponse.json({ success: true, leads });
  } catch (error) {
    console.error("CPA event leads fetch error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
