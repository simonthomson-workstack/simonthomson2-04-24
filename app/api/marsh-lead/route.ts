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

    const portalId = process.env.MARSH_HUBSPOT_PORTAL_ID;
    const formGuid = process.env.MARSH_HUBSPOT_FORM_GUID;

    if (portalId && formGuid) {
      const hubspotFields = [
        { name: "firstname", value: validatedData.fullName },
        { name: "email", value: validatedData.email },
        { name: "source", value: "partners/marsh" },
      ];

      const hubspotUrl = `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`;

      try {
        const hsRes = await fetch(hubspotUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields: hubspotFields,
            context: {
              pageUri: "https://everperform.com/partners/marsh",
              pageName: "Marsh Partner Briefing",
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

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("Marsh lead submission error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
