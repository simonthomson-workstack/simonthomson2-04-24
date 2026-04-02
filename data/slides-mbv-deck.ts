import type { SlideData } from "@/components/slide-player";

export const mbvDeckSlides: SlideData[] = [
  {
    type: "title",
    overline: "Master Builders Victoria × Everperform",
    heading: "Protecting the People\nWho Build Our State",
    subheading: "A workforce intelligence partnership to extend physical safety into psychological wellbeing — giving MBV members the tools to detect risk early, act decisively, and build a defensible system of record.",
    bgColor: "dark",
  },
  {
    type: "stats",
    heading: "An Industry in Silent Crisis",
    subheading: "Construction workers face systemic challenges with mental health, substance abuse, gambling, domestic violence, and coercive work cultures — yet most interventions come too late.",
    items: [
      { label: "190", desc: "Construction workers lost to suicide annually in Australia", color: "#ef4444" },
      { label: "$502K", desc: "Average cost per mental health claim", color: "#f59e0b" },
      { label: "6×", desc: "More likely to die from suicide than a workplace accident", color: "#ef4444" },
      { label: "32 wks", desc: "Average paid time off per mental health claim", color: "#f59e0b" },
    ],
  },
  {
    type: "grid",
    heading: "MBV Strategic Priorities",
    subheading: "How Everperform aligns to MBV's workforce mandate",
    items: [
      { label: "Workforce Capacity", desc: "Understand the capacity of the workforce to deliver on Victorian construction needs at a macro level", icon: "👷", color: "#3b82f6" },
      { label: "Wellbeing & Retention", desc: "Support and intervene with the wellbeing and retention of the Victorian construction workforce", icon: "❤️", color: "#f43f5e" },
      { label: "Suicide Prevention", desc: "Prevent suicide, substance abuse, domestic violence, and other critical risks prevalent in construction", icon: "⚠️", color: "#ef4444" },
      { label: "Workforce Intelligence", desc: "Capture data about how people work, where they work, what issues they face, and the risks they present", icon: "📊", color: "#8b5cf6" },
      { label: "Program Effectiveness", desc: "Evidence how programs have improved circumstances, mitigated psychosocial risks, and improved wellbeing", icon: "✅", color: "#10b981" },
      { label: "PCBU & Director Risk", desc: "Support members to reduce PCBU and director liability under the new WorkSafe psychosocial safety regulations", icon: "🛡️", color: "#f59e0b" },
    ],
  },
  {
    type: "split",
    heading: "The Everperform Solution",
    columns: [
      {
        heading: "SMS-First Delivery",
        body: "30-second pulse surveys via text message. No app download required — works with any web-enabled phone. Reaches workers on site, in transit, or on break. Proven scalable to 300+ respondents.",
        items: [
          "Response rates via SMS higher for blue collar workforce",
          "Construction-calibrated language",
          "Available in multiple languages",
        ],
        color: "rgba(245,158,11,0.06)",
      },
      {
        heading: "Early Warning System",
        body: "AI-driven analysis surfaces individual and team-level risk signals across all 17 psychosocial hazard dimensions. Detects patterns invisible to traditional annual surveys.",
        items: [
          "Mental health crisis indicators",
          "Substance use and DV exposure signals",
          "Coercive management detection",
        ],
        color: "rgba(239,68,68,0.06)",
      },
    ],
  },
  {
    type: "content",
    heading: "Construction-Specific Features",
    subheading: "Built for the realities of construction work",
    items: [
      { label: "Site-based pulse surveys", desc: "Simple, fast questions calibrated for tradespeople", color: "#f59e0b" },
      { label: "Weather & season awareness", desc: "Context-aware timing for outdoor workforce", color: "#3b82f6" },
      { label: "Subcontractor coverage", desc: "Reaches workers across the full supply chain", color: "#8b5cf6" },
      { label: "Multilingual support", desc: "Accessible to diverse construction teams", color: "#10b981" },
      { label: "Fatigue & hours tracking", desc: "Monitors workload and recovery patterns", color: "#ef4444" },
      { label: "Incident follow-up", desc: "Post-incident pulse checks auto-deployed", color: "#f43f5e" },
    ],
  },
  {
    type: "split",
    heading: "Three-Tier Reporting Architecture",
    columns: [
      {
        heading: "Business Owners",
        badge: "Tier 1",
        body: "Monthly workforce risk reports with actionable insights per team or site. System of record for manager consultations and WorkSafe compliance evidence.",
        color: "rgba(245,158,11,0.06)",
      },
      {
        heading: "MBV (Aggregate)",
        badge: "Tier 2",
        body: "Deidentified cross-cohort analytics with industry-wide threat patterns, regional benchmarks, and program effectiveness evidence for policy and advocacy.",
        color: "rgba(139,92,246,0.06)",
      },
      {
        heading: "Insurance Partners",
        badge: "Tier 3",
        body: "Deidentified risk assessment lens with claims frequency trends, proactive risk mitigation evidence, and premium reduction justification data.",
        color: "rgba(6,182,212,0.06)",
      },
    ],
  },
  {
    type: "content",
    heading: "12-Month Pilot Program",
    subheading: "20 businesses · ~300 workers · Phased rollout",
    items: [
      { label: "Week 1–2: DEPLOY", desc: "Automated setup across 20 pilot businesses. SMS-first pulse deployment. Baseline psychosocial risk assessment.", color: "#f59e0b" },
      { label: "Month 1: DETECT", desc: "Continuous listening via construction-specific pulses. Early warning signals for mental health, substance use, DV exposure.", color: "#ef4444" },
      { label: "Month 2–3: DIRECT", desc: "Business owners receive monthly risk reports and guided conversation frameworks. System of record captures compliance evidence.", color: "#8b5cf6" },
      { label: "Month 3–6: ACT", desc: "Targeted support pathways activated. Connection to EAP, mental health services, community programs.", color: "#10b981" },
      { label: "Month 6: REPORT", desc: "Deidentified aggregate industry insights delivered to MBV. Threat pattern analysis across trades and regions.", color: "#3b82f6" },
      { label: "Month 7–12: SCALE", desc: "Business co-investment phase begins. Pilot learnings inform broader rollout to 6,000+ MBV members.", color: "#06b6d4" },
    ],
  },
  {
    type: "content",
    heading: "WorkSafe Compliance Loop",
    subheading: "A continuous cycle of identification, assessment, control, and documentation",
    items: [
      { label: "Identify", desc: "Continuous pulse surveys detect psychosocial hazards across the workforce — all 17 Comcare hazard dimensions", color: "#f59e0b" },
      { label: "Assess", desc: "AI-driven analysis evaluates risk severity, patterns, and combinations at individual, team, and site level", color: "#ef4444" },
      { label: "Control", desc: "Guided manager interventions with conversation frameworks, support pathways, and escalation protocols", color: "#8b5cf6" },
      { label: "Record", desc: "Complete system of record — every signal, conversation, and action documented for WorkSafe defensibility", color: "#10b981" },
    ],
  },
  {
    type: "dark",
    heading: "WorkSafe Aligned · Australian Sovereign",
    body: "Everperform is fully aligned with WorkSafe Victoria's psychosocial safety framework. All workforce data is hosted on sovereign Australian infrastructure — never offshore. The platform is built with privacy-first architecture, enterprise-grade encryption, and full individual consent controls. Private. Secure. Compliant.",
  },
  {
    type: "content",
    heading: "Strategic Scale Value",
    subheading: "Beyond the pilot — a platform for the entire Victorian construction industry",
    items: [
      { label: "6,000+ member businesses", desc: "MBV's membership base represents scale opportunity for industry-wide transformation", color: "#f59e0b" },
      { label: "Industry benchmarking", desc: "Aggregate data creates construction-sector benchmarks unavailable anywhere else", color: "#8b5cf6" },
      { label: "Insurance partnerships", desc: "Risk mitigation evidence supports premium reduction conversations with insurers", color: "#06b6d4" },
      { label: "Regulatory leadership", desc: "Position MBV as the leader in psychosocial safety compliance for construction", color: "#10b981" },
    ],
  },
  {
    type: "quote",
    quote: "From physical safety to psychological safety — protecting the people who build our state.",
  },
  {
    type: "cta",
    heading: "Let's Protect Victoria's\nConstruction Workforce",
    subheading: "Ready to discuss the pilot program?",
    items: [
      { label: "Matt Von der Muhll", desc: "matt.vondermuhll@everperform.com\n+61 409 133 561", icon: "📧" },
      { label: "Simon Thomson", desc: "simon.thomson@everperform.com\n+61 409 355 508", icon: "📧" },
    ],
  },
];
