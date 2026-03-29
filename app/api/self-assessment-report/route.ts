import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createEmailTransporter, canSendEmail } from "@/lib/email";

const reportSchema = z.object({
  reportForm: z.object({
    email: z.string().email("Invalid email address"),
    firstName: z.string().min(1).max(100),
    lastName: z.string().max(100).default(""),
    newsletter: z.boolean().default(false),
    contactMe: z.boolean().default(false),
    contactMethod: z.enum(["email", "phone"]).default("email"),
    contactDetail: z.string().max(50).default(""),
  }),
  answers: z.object({
    role: z.enum(["executive", "director", "hr", "manager", "employee"]),
    industry: z.string().min(1).max(200),
    orgSize: z.enum(["micro", "small", "medium", "large", "enterprise"]),
    initiative: z.enum(["none", "awareness", "policy", "survey_old", "survey_recent", "ongoing", "comprehensive"]),
    claims: z.enum(["many", "several", "few", "none_aware", "unsure"]),
    concern: z.enum(["very", "quite", "somewhat", "slightly", "not"]),
    awareness: z.record(z.string(), z.boolean()),
  }),
  complianceScore: z.number().min(0).max(100),
  riskLevel: z.enum(["Critical", "Developing", "Moderate", "Strong"]),
  industryProfile: z.object({
    claimsPerHundred: z.number(),
    avgClaimCost: z.number(),
    avgDuration: z.string().max(50),
    highRiskHazards: z.array(z.string().max(100)).max(10),
  }),
  adjustedClaimsPerHundred: z.number(),
  personalRisk: z.object({
    title: z.string().max(200),
    risks: z.array(z.string().max(500)).max(10),
    mitigations: z.array(z.string().max(500)).max(10),
  }),
  recommendations: z.array(z.object({
    title: z.string().max(200),
    description: z.string().max(1000),
    urgency: z.enum(["immediate", "soon", "planned"]),
  })).max(10),
});

type ReportPayload = z.infer<typeof reportSchema>;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const roleLabels: Record<string, string> = {
  executive: "Executive or Partner",
  director: "Director, Board Member or Owner",
  hr: "HR Leader",
  manager: "Senior Manager or Manager",
  employee: "Employee",
};

const orgSizeLabels: Record<string, string> = {
  micro: "1\u201319 employees",
  small: "20\u201399 employees",
  medium: "100\u2013499 employees",
  large: "500\u20131,999 employees",
  enterprise: "2,000+ employees",
};

const initiativeLabels: Record<string, string> = {
  none: "None \u2014 no specific action taken",
  awareness: "Basic awareness \u2014 talked about it but no formal action",
  policy: "Policy in place but no assessments implemented",
  survey_old: "Survey conducted more than 12 months ago",
  survey_recent: "Survey conducted within the last 12 months",
  ongoing: "Ongoing program with regular check-ins",
  comprehensive: "Comprehensive program with continuous monitoring",
};

const claimLabels: Record<string, string> = {
  many: "Many (5+)",
  several: "Several (3\u20134)",
  few: "A few (1\u20132)",
  none_aware: "None that I'm aware of",
  unsure: "I'm not sure",
};

const concernLabels: Record<string, string> = {
  very: "Very concerned",
  quite: "Quite concerned",
  somewhat: "Somewhat concerned",
  slightly: "Slightly concerned",
  not: "Not concerned",
};

function getRiskColor(level: string): string {
  switch (level) {
    case "Strong": return "#16a34a";
    case "Moderate": return "#d97706";
    case "Developing": return "#ea580c";
    default: return "#dc2626";
  }
}

function generateReportHTML(data: ReportPayload): string {
  const timestamp = new Date().toLocaleString("en-AU", {
    timeZone: "Australia/Melbourne",
    dateStyle: "full",
    timeStyle: "short",
  });
  const riskColor = getRiskColor(data.riskLevel);
  const eName = escapeHtml(data.reportForm.firstName);
  const fullName = escapeHtml([data.reportForm.firstName, data.reportForm.lastName].filter(Boolean).join(" "));
  const flowOnCost = Math.round(data.industryProfile.avgClaimCost * 4.8);
  const eIndustry = escapeHtml(data.answers.industry);

  const awarenessItems = [
    { key: "hazards", label: "Can name the 17 psychosocial hazards" },
    { key: "obligations", label: "Understands personal legal obligations" },
    { key: "reporting", label: "Clear process for reporting psychosocial risks" },
    { key: "training", label: "Managers trained on psychosocial hazards" },
    { key: "controls", label: "Control measures in place and reviewed" },
  ];

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1a1a2e; margin: 0; padding: 0; background: #f8f9fa; }
  .container { max-width: 680px; margin: 0 auto; background: #ffffff; }
  .header { background: linear-gradient(135deg, #1E1444, #261952, #2B1D63); padding: 40px; text-align: center; }
  .header h1 { color: #ffffff; font-size: 24px; margin: 0 0 8px 0; font-weight: 700; }
  .header p { color: rgba(255,255,255,0.6); font-size: 14px; margin: 0; }
  .header .logo { color: #6B8DD6; font-size: 16px; font-weight: 700; letter-spacing: 1px; margin-bottom: 16px; }
  .content { padding: 32px 40px; }
  .greeting { font-size: 16px; margin-bottom: 20px; }
  .score-card { background: linear-gradient(135deg, #f8f9ff, #eef1ff); border: 2px solid ${riskColor}33; border-radius: 16px; padding: 32px; text-align: center; margin: 24px 0; }
  .score-number { font-size: 56px; font-weight: 800; color: ${riskColor}; line-height: 1; }
  .score-label { display: inline-block; background: ${riskColor}18; color: ${riskColor}; padding: 4px 16px; border-radius: 20px; font-size: 14px; font-weight: 700; margin-top: 8px; }
  .score-desc { color: #6b7280; font-size: 13px; margin-top: 12px; line-height: 1.5; }
  .section { margin: 28px 0; }
  .section-title { font-size: 16px; font-weight: 700; color: #1a1a2e; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 2px solid #e5e7eb; }
  .detail-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f3f4f6; font-size: 13px; }
  .detail-label { color: #6b7280; }
  .detail-value { font-weight: 600; color: #1a1a2e; }
  .awareness-item { display: flex; align-items: center; gap: 8px; padding: 6px 0; font-size: 13px; }
  .awareness-yes { color: #16a34a; }
  .awareness-no { color: #dc2626; }
  .stat-grid { display: flex; flex-wrap: wrap; gap: 12px; margin: 16px 0; }
  .stat-box { flex: 1; min-width: 140px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; padding: 16px; }
  .stat-value { font-size: 22px; font-weight: 800; color: #1a1a2e; }
  .stat-desc { font-size: 11px; color: #6b7280; margin-top: 4px; line-height: 1.4; }
  .hazard-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .hazard-tag { background: #fef3c7; color: #92400e; padding: 3px 10px; border-radius: 12px; font-size: 11px; font-weight: 600; }
  .risk-item { padding: 8px 0; font-size: 13px; color: #6b7280; line-height: 1.5; display: flex; align-items: flex-start; gap: 8px; }
  .rec-item { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; padding: 16px; margin-bottom: 10px; }
  .rec-title { font-size: 14px; font-weight: 700; color: #1a1a2e; margin-bottom: 4px; }
  .rec-desc { font-size: 12px; color: #6b7280; line-height: 1.5; }
  .rec-urgency { display: inline-block; padding: 2px 8px; border-radius: 8px; font-size: 10px; font-weight: 700; margin-top: 6px; text-transform: uppercase; }
  .urgency-immediate { background: #fee2e2; color: #dc2626; }
  .urgency-soon { background: #fef3c7; color: #d97706; }
  .urgency-planned { background: #dcfce7; color: #16a34a; }
  .cta-card { background: linear-gradient(135deg, #6B8DD6, #635BFF); border-radius: 16px; padding: 32px; text-align: center; margin: 28px 0; }
  .cta-card h3 { color: #fff; font-size: 18px; margin: 0 0 8px 0; }
  .cta-card p { color: rgba(255,255,255,0.8); font-size: 13px; margin: 0 0 16px 0; }
  .cta-btn { display: inline-block; background: #ffffff; color: #635BFF; padding: 12px 28px; border-radius: 10px; font-size: 14px; font-weight: 700; text-decoration: none; }
  .footer { background: #f9fafb; padding: 24px 40px; text-align: center; border-top: 1px solid #e5e7eb; }
  .footer p { font-size: 11px; color: #9ca3af; margin: 4px 0; line-height: 1.4; }
  .timestamp { font-size: 11px; color: #9ca3af; text-align: right; margin-top: 16px; }
</style>
</head>
<body>
<div class="container">
  <div class="header">
    <div class="logo">EVERPERFORM</div>
    <h1>Psychosocial Safety Compliance Readiness Report</h1>
    <p>Prepared for ${fullName}</p>
  </div>
  <div class="content">
    <p class="greeting">Hi ${eName},</p>
    <p style="font-size: 14px; color: #6b7280; line-height: 1.6;">
      Thank you for completing the Psychosocial Safety Compliance Readiness Self-Assessment.
      Below is your personalised report with a summary of your responses, industry analysis,
      and recommended next steps.
    </p>

    <div class="score-card">
      <div class="score-number">${data.complianceScore}%</div>
      <div class="score-label">${escapeHtml(data.riskLevel)}</div>
      <p class="score-desc">Compliance Readiness Score</p>
    </div>

    <div class="section">
      <div class="section-title">Your Responses</div>
      <div class="detail-row">
        <span class="detail-label">Role</span>
        <span class="detail-value">${roleLabels[data.answers.role] || escapeHtml(data.answers.role)}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Industry</span>
        <span class="detail-value">${eIndustry}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Organisation Size</span>
        <span class="detail-value">${orgSizeLabels[data.answers.orgSize] || escapeHtml(data.answers.orgSize)}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Current Initiative</span>
        <span class="detail-value">${initiativeLabels[data.answers.initiative] || escapeHtml(data.answers.initiative)}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Claims / Departures</span>
        <span class="detail-value">${claimLabels[data.answers.claims] || escapeHtml(data.answers.claims)}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Level of Concern</span>
        <span class="detail-value">${concernLabels[data.answers.concern] || escapeHtml(data.answers.concern)}</span>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Awareness Check</div>
      ${awarenessItems.map(item => `
        <div class="awareness-item">
          <span class="${data.answers.awareness[item.key] ? 'awareness-yes' : 'awareness-no'}">${data.answers.awareness[item.key] ? '\u2713' : '\u2717'}</span>
          <span>${item.label}</span>
        </div>
      `).join("")}
    </div>

    <div class="section">
      <div class="section-title">Industry Impact Assessment \u2014 ${eIndustry}</div>
      <div class="stat-grid">
        <div class="stat-box">
          <div class="stat-value">${data.adjustedClaimsPerHundred}</div>
          <div class="stat-desc">per 100 employees likely impacted</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">$${data.industryProfile.avgClaimCost.toLocaleString()}</div>
          <div class="stat-desc">average direct claim cost</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">$${flowOnCost.toLocaleString()}</div>
          <div class="stat-desc">total cost per claim (4.8x multiplier)</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${escapeHtml(data.industryProfile.avgDuration)}</div>
          <div class="stat-desc">average claim duration</div>
        </div>
      </div>
      <p style="font-size: 12px; color: #6b7280; margin-top: 8px;">Highest-risk hazards for your industry:</p>
      <div class="hazard-tags">
        ${data.industryProfile.highRiskHazards.map(h => `<span class="hazard-tag">\u26A0 ${escapeHtml(h)}</span>`).join("")}
      </div>
    </div>

    <div class="section">
      <div class="section-title">${escapeHtml(data.personalRisk.title)}</div>
      <p style="font-size: 12px; color: #6b7280; margin-bottom: 12px;"><strong style="color: #dc2626;">Your Personal Exposure:</strong></p>
      ${data.personalRisk.risks.map(r => `<div class="risk-item"><span style="color: #dc2626;">\u26A0</span><span>${escapeHtml(r)}</span></div>`).join("")}
      <p style="font-size: 12px; color: #6b7280; margin: 16px 0 12px;"><strong style="color: #16a34a;">How You Can Protect Yourself:</strong></p>
      ${data.personalRisk.mitigations.map(m => `<div class="risk-item"><span style="color: #16a34a;">\u2713</span><span>${escapeHtml(m)}</span></div>`).join("")}
    </div>

    ${["executive", "director", "hr", "manager"].includes(data.answers.role) ? `
    <div class="section">
      <div style="background: #eef2ff; border: 1px solid #c7d2fe; border-radius: 12px; padding: 20px;">
        <div style="font-size: 14px; font-weight: 700; color: #4338ca; margin-bottom: 12px;">\u2139\uFE0F You Should Know \u2014 PCBU Duties</div>
        <p style="font-size: 12px; color: #6b7280; line-height: 1.6; margin-bottom: 12px;">
          A <strong>Person Conducting a Business or Undertaking (PCBU)</strong> is the primary duty holder under WHS law. The PCBU has a non-delegable duty to ensure, so far as is reasonably practicable, the health and safety of workers \u2014 including their <strong>psychological health</strong>. Penalties for PCBU breaches can reach up to <strong>$3.46 million</strong> for a body corporate.
        </p>
        <p style="font-size: 12px; color: #6b7280; line-height: 1.6;">
          ${data.answers.role === "executive" ? "As a C-suite executive or managing partner, you are typically classified as an &ldquo;officer&rdquo; of the PCBU. This means you hold a personal, concurrent duty of due diligence under WHS law."
            : data.answers.role === "director" ? "As a director, board member, or business owner, you are an &ldquo;officer&rdquo; of the PCBU and carry personal liability. For smaller businesses, you may simultaneously be the PCBU and officer."
            : data.answers.role === "hr" ? "While you may not personally be an &ldquo;officer&rdquo; under WHS law, you are typically the person responsible for implementing the PCBU&rsquo;s psychosocial safety systems. If the PCBU is found to have failed, the systems you designed will be central to any investigation."
            : "As a manager, you have a duty to take reasonable care and cooperate with the PCBU&rsquo;s safety policies. If you observe risks and do not report or act on them, this creates exposure for both you and the PCBU."
          }
        </p>
      </div>
    </div>
    ` : ""}

    ${["executive", "director"].includes(data.answers.role) ? `
    <div class="section">
      <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 12px; padding: 20px;">
        <div style="font-size: 14px; font-weight: 700; color: #b91c1c; margin-bottom: 12px;">\u26A0\uFE0F You Should Know \u2014 Director &amp; Officer Duties</div>
        <p style="font-size: 12px; color: #6b7280; line-height: 1.6; margin-bottom: 12px;">
          Under <strong>Section 27 of the WHS Act 2011</strong>, an &ldquo;officer&rdquo; of a PCBU must exercise <strong>due diligence</strong> to ensure the PCBU complies with its WHS duties. This duty is <strong>personal and non-delegable</strong>.
        </p>
        <p style="font-size: 12px; color: #6b7280; line-height: 1.6; margin-bottom: 8px;"><strong>Personal penalties for officers:</strong></p>
        <div class="risk-item"><span style="color: #dc2626;">\u26A0</span><span><strong>Category 1</strong> (reckless conduct): Up to $693,000 and/or 5 years imprisonment</span></div>
        <div class="risk-item"><span style="color: #dc2626;">\u26A0</span><span><strong>Category 2</strong> (failure exposing to risk): Up to $346,500</span></div>
        <div class="risk-item"><span style="color: #dc2626;">\u26A0</span><span><strong>Category 3</strong> (failure to comply): Up to $173,250</span></div>
        <div class="risk-item"><span style="color: #dc2626;">\u26A0</span><span>D&amp;O insurance policies typically <strong>exclude</strong> fines for WHS offences arising from wilful neglect</span></div>
        <p style="font-size: 12px; color: #6b7280; line-height: 1.6; margin-top: 12px;">
          Regulators across Australia have signalled that psychosocial safety is now an <strong>enforcement priority</strong>. The updated Managing Psychosocial Hazards at Work Code of Practice 2024 makes expectations explicit.
        </p>
      </div>
    </div>
    ` : ""}

    <div class="section">
      <div class="section-title">Recommended Next Steps</div>
      ${data.recommendations.map((rec, i) => `
        <div class="rec-item">
          <div class="rec-title">${i + 1}. ${escapeHtml(rec.title)}</div>
          <div class="rec-desc">${escapeHtml(rec.description)}</div>
          <span class="rec-urgency urgency-${rec.urgency}">${rec.urgency === "immediate" ? "Do this now" : rec.urgency === "soon" ? "Within 30 days" : "Within 90 days"}</span>
        </div>
      `).join("")}
    </div>

    <div class="cta-card">
      <h3>How Everperform Can Help</h3>
      <p>The only Australian platform that continuously monitors all 17 psychosocial hazards with transparent, individual-level signals.</p>
      <a href="https://everperform.com/resources/psychosocial-safety/assessment/everperform-approach" class="cta-btn">Learn About Our Approach \u2192</a>
    </div>

    <div class="timestamp">Report generated: ${timestamp} AEST</div>
  </div>
  <div class="footer">
    <p><strong>Everperform</strong> \u2014 Workforce Intelligence Platform</p>
    <p>This self-assessment provides general guidance based on publicly available data and regulatory frameworks. It does not constitute legal advice.</p>
    <p>Data sources: Safe Work Australia, state WHS regulators, Comcare, and published research.</p>
  </div>
</div>
</body>
</html>`;
}

export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    const parsed = reportSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
    }

    const body = parsed.data;
    const reportHTML = generateReportHTML(body);
    let emailSent = false;

    if (canSendEmail()) {
      try {
        const transporter = createEmailTransporter();
        const fullName = escapeHtml([body.reportForm.firstName, body.reportForm.lastName].filter(Boolean).join(" "));

        await transporter.sendMail({
          from: `"Everperform" <${process.env.SMTP_USER}>`,
          to: body.reportForm.email,
          subject: "Your Psychosocial Safety Compliance Readiness Report \u2014 Everperform",
          html: reportHTML,
        });

        emailSent = true;

        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: "simon.thomson@everperform.com",
          subject: `Self-Assessment Report: ${escapeHtml([body.reportForm.firstName, body.reportForm.lastName].filter(Boolean).join(" "))} (${escapeHtml(body.answers.industry)})`,
          html: `<h2>Self-Assessment Report Requested</h2>
<p><strong>Name:</strong> ${fullName}</p>
<p><strong>Email:</strong> ${escapeHtml(body.reportForm.email)}</p>
<p><strong>Role:</strong> ${escapeHtml(body.answers.role)}</p>
<p><strong>Industry:</strong> ${escapeHtml(body.answers.industry)}</p>
<p><strong>Org Size:</strong> ${escapeHtml(body.answers.orgSize)}</p>
<p><strong>Score:</strong> ${body.complianceScore}% (${escapeHtml(body.riskLevel)})</p>
<p><strong>Newsletter:</strong> ${body.reportForm.newsletter ? "Yes" : "No"}</p>
<p><strong>Contact Request:</strong> ${body.reportForm.contactMe ? `Yes \u2014 ${escapeHtml(body.reportForm.contactMethod)}: ${body.reportForm.contactMethod === "phone" ? escapeHtml(body.reportForm.contactDetail) : escapeHtml(body.reportForm.email)}` : "No"}</p>
<p><strong>Date:</strong> ${new Date().toISOString()}</p>`,
        });
      } catch (emailErr) {
        console.error("Self-assessment report email error:", emailErr);
        if (!emailSent) {
          return NextResponse.json({ error: "Failed to send report email. Please try again." }, { status: 502 });
        }
      }
    }

    const portalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
    const formGuid = process.env.NEXT_PUBLIC_HUBSPOT_FORM_GUID;

    if (portalId && formGuid && (body.reportForm.newsletter || body.reportForm.contactMe)) {
      try {
        const hubspotFields = [
          { name: "firstname", value: body.reportForm.firstName },
          { name: "lastname", value: body.reportForm.lastName || "" },
          { name: "email", value: body.reportForm.email },
        ];

        const messageParts: string[] = [];
        messageParts.push(`[PSH-Self-Assessment] Score: ${body.complianceScore}% (${body.riskLevel})`);
        messageParts.push(`Role: ${body.answers.role}, Industry: ${body.answers.industry}, Size: ${body.answers.orgSize}`);
        if (body.reportForm.newsletter) messageParts.push("Opted in to PSH newsletter");
        if (body.reportForm.contactMe) {
          messageParts.push(`Requested contact via ${body.reportForm.contactMethod}`);
          if (body.reportForm.contactMethod === "phone" && body.reportForm.contactDetail) {
            hubspotFields.push({ name: "phone", value: body.reportForm.contactDetail });
          }
        }

        hubspotFields.push({ name: "message", value: messageParts.join(". ") });
        hubspotFields.push({ name: "enquiry_type", value: "contact_enquiry" });

        const hubspotUrl = `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`;

        const hsRes = await fetch(hubspotUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields: hubspotFields,
            context: {
              pageUri: request.headers.get("referer") || "https://everperform.com/resources/psychosocial-safety/assessment/self-assessment",
              pageName: "PSH Self-Assessment Report",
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

    return NextResponse.json({ success: true, emailSent });
  } catch (error) {
    console.error("Self-assessment report error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
