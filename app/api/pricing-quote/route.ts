import { NextRequest, NextResponse } from "next/server";
import { createEmailTransporter, canSendEmail } from "@/lib/email";
import { z } from "zod";

const VALID_TIERS = ["Core", "Pro", "Pro Plus", "Enterprise"] as const;
const VALID_PRODUCTS = ["Continuous Listening", "Continuous Action", "Continuous Connection", "Continuous Performance"] as const;

const TIER_PRICES: Record<string, { annual: number; monthly: number }> = {
  Core: { annual: 20, monthly: 24 },
  Pro: { annual: 30, monthly: 36 },
  "Pro Plus": { annual: 35, monthly: 42 },
  Enterprise: { annual: 45, monthly: 54 },
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const quoteSchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(320),
  company: z.string().max(200).optional(),
  tier: z.enum(VALID_TIERS),
  product: z.enum(VALID_PRODUCTS),
  users: z.number().int().min(1).max(100000),
  billing: z.enum(["Annual", "Monthly"]),
  addons: z.array(z.string().max(100)).max(20).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = quoteSchema.parse(body);

    const tierPricing = TIER_PRICES[data.tier];
    const pricePerUser = data.billing === "Annual" ? tierPricing.annual : tierPricing.monthly;
    const monthlyTotal = pricePerUser * data.users;
    const annualTotal = monthlyTotal * 12;

    const safeName = escapeHtml(data.name);
    const safeCompany = data.company ? escapeHtml(data.company) : "";
    const safeTier = escapeHtml(data.tier);
    const safeProduct = escapeHtml(data.product);
    const safeAddons = data.addons?.map(escapeHtml) || [];

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #3831FA 0%, #3EA8AE 100%); border-radius: 12px; padding: 32px; text-align: center; margin-bottom: 24px;">
          <h1 style="color: white; margin: 0; font-size: 24px;">Your Everperform Quote</h1>
          <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0 0; font-size: 14px;">Personalised pricing summary for ${safeName}${safeCompany ? ` at ${safeCompany}` : ""}</p>
        </div>

        <div style="background: #f8f9fa; border-radius: 8px; padding: 24px; margin-bottom: 16px;">
          <h2 style="margin: 0 0 16px 0; font-size: 18px; color: #111;">Plan Details</h2>
          <table style="width: 100%; font-size: 14px; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #666;">Plan</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${safeTier} (${safeProduct})</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Employees</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${data.users}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Billing</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${data.billing}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Per Employee / Month</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">$${pricePerUser}</td></tr>
          </table>
        </div>

        <div style="background: #f0f0ff; border-radius: 8px; padding: 24px; margin-bottom: 16px;">
          <h2 style="margin: 0 0 16px 0; font-size: 18px; color: #111;">Pricing Summary</h2>
          <table style="width: 100%; font-size: 14px; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #666;">Monthly Total</td><td style="padding: 8px 0; text-align: right; font-weight: 700; font-size: 18px; color: #3831FA;">$${monthlyTotal.toLocaleString()}/mo</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Annual Total</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">$${annualTotal.toLocaleString()}/yr</td></tr>
          </table>
        </div>

        ${safeAddons.length ? `
        <div style="background: #f8f9fa; border-radius: 8px; padding: 24px; margin-bottom: 16px;">
          <h2 style="margin: 0 0 12px 0; font-size: 18px; color: #111;">Selected Add-ons</h2>
          <ul style="margin: 0; padding-left: 20px; font-size: 14px; color: #444;">
            ${safeAddons.map((a) => `<li style="padding: 4px 0;">${a}</li>`).join("")}
          </ul>
        </div>
        ` : ""}

        <div style="text-align: center; margin-top: 24px;">
          <a href="https://www.everperform.com/demo" style="display: inline-block; background: #3831FA; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px;">Book a Demo &rarr;</a>
        </div>

        <p style="text-align: center; color: #999; font-size: 12px; margin-top: 24px;">
          All prices in AUD, excluding GST. This quote is indicative only &mdash; final pricing confirmed upon agreement.
          <br/>&copy; ${new Date().getFullYear()} Everperform. All rights reserved.
        </p>
      </div>
    `;

    if (canSendEmail()) {
      const transporter = createEmailTransporter();
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: data.email,
        bcc: "simon.thomson@everperform.com",
        subject: `Your Everperform ${data.tier} Quote — ${data.users} Users`,
        html: htmlBody,
      });
    } else {
      console.log("SMTP not configured. Quote request:", JSON.stringify({
        tier: data.tier,
        users: data.users,
        billing: data.billing,
        monthlyTotal,
        annualTotal,
      }));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("Pricing quote error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
