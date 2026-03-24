import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { insertEnquirySchema } from "@shared/schema";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = insertEnquirySchema.parse(body);
    const enquiry = await storage.createEnquiry(validatedData);

    const portalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
    const formGuid = process.env.NEXT_PUBLIC_HUBSPOT_FORM_GUID;

    if (portalId && formGuid) {
      const enquiryTypeMap: Record<string, string> = {
        careers: "careers_enquiry",
        press: "press_enquiry",
        partners: "partner_enquiry",
        contact: "contact_enquiry",
        security: "security_enquiry",
      };

      const hubspotFields = [
        { name: "firstname", value: validatedData.name },
        { name: "email", value: validatedData.email },
        { name: "message", value: validatedData.message },
        { name: "enquiry_type", value: enquiryTypeMap[validatedData.enquiryType] || validatedData.enquiryType },
        { name: "company", value: validatedData.company || "" },
      ];

      const hubspotUrl = `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`;

      try {
        const hsRes = await fetch(hubspotUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields: hubspotFields,
            context: {
              pageUri: request.headers.get("referer") || "https://everperform.com",
              pageName: "Everperform Website",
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

    return NextResponse.json({ success: true, id: enquiry.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("Enquiry submission error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
