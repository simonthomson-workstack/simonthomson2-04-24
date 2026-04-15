import type { SlideData } from "@/components/slide-player";

export const pitchDeckSlides: SlideData[] = [
  {
    type: "title",
    bgColor: "brand",
    overline: "AI-Driven Workforce Intelligence",
    heading: "Elevate wellbeing.\nDrive sustainable performance.",
    subheading: "The AI platform uniting Performance, Wellbeing and Compliance — transforming complex human data into adaptive, actionable intelligence.",
    items: [
      { label: "Performance", desc: "Measurable Outcomes", color: "#10b981" },
      { label: "Wellbeing", desc: "Human Sustainability", color: "#8b5cf6" },
      { label: "Compliance", desc: "Organisational Trust", color: "#f59e0b" },
    ],
  },
  {
    type: "stats",
    overline: "The Burning Platform",
    heading: "Why Now",
    subheading: "Psychosocial wellbeing is now a board-level responsibility. Burnout and disengagement drain billions in productivity.",
    items: [
      { value: "$17B", label: "Lost annually to absenteeism and presenteeism in Australia" },
      { value: "1 in 5", label: "Directors unaware of psychosocial liability", color: "#ef4444" },
      { value: "74%", label: "Of firms manage people risk reactively", color: "#ef4444" },
      { value: "70%", label: "Of engagement variance attributable to the manager" },
    ],
  },
  {
    type: "split",
    heading: "The Cost of Inaction",
    columns: [
      {
        heading: "Reactive Organisations",
        items: [
          "Respond only after burnout, turnover or incidents occur",
          "Rely on periodic surveys and HR interventions",
          "Performance, wellbeing and compliance data in silos",
          "Issues detected weeks or months too late",
          "Directors exposed under new WHS psychosocial laws",
        ],
      },
      {
        heading: "Predictive Organisations",
        items: [
          "Continuously monitor wellbeing and performance indicators",
          "AI detects emerging patterns before they escalate",
          "Managers guided by real-time insights and actions",
          "Integrated financial, sentiment and compliance data",
          "Board-level dashboards provide governance assurance",
        ],
      },
    ],
  },
  {
    type: "split",
    overline: "A New Category",
    heading: "Introducing Everperform",
    columns: [
      {
        heading: "Performance",
        badge: "Measurable Outcomes",
        items: [
          "Pair subjective engagement with objective billing and utilisation data",
          "Scorecard tracking across service lines and teams",
          "Identify high performers and underperformance early",
          "Revenue uplift through clarity and accountability",
        ],
      },
      {
        heading: "Wellbeing",
        badge: "Human Sustainability",
        items: [
          "Continuous pulse surveys across the workforce",
          "AI-driven early warning for burnout and disengagement",
          "Manager conversation prompts and coaching nudges",
          "Heatmap visualisation of team health",
        ],
      },
      {
        heading: "Compliance",
        badge: "Organisational Trust",
        items: [
          "Psychosocial hazard risk register with audit trail",
          "Automated compliance monitoring and evidence collection",
          "Board-ready governance dashboards",
          "WHS 2024 psychosocial safety obligations met",
        ],
      },
    ],
    imageSrc: "/assets/Screenshot_2026-03-03_at_1.06.11_pm_1772503573131.png",
    imageAlt: "Everperform platform dashboard",
  },
  {
    type: "dark",
    overline: "How It Works",
    heading: "The AI-Native Advantage",
    subheading: "Everperform is built AI-first — every interaction strengthens our intelligence engine. The more it's used, the smarter it becomes.",
    items: [
      { value: "1", label: "Capture", desc: "Continuous signals from people, teams, and systems" },
      { value: "2", label: "Analyse", desc: "AI detects behavioural and operational patterns" },
      { value: "3", label: "Act", desc: "Insight-driven recommendations guide teams", color: "highlight" },
      { value: "4", label: "Assure", desc: "Compliance automatically monitored and evidenced" },
      { value: "5", label: "Learn", desc: "Outcomes feed back, refining predictive accuracy" },
    ],
    body: "\"The more Everperform is used, the smarter it becomes — creating a compounding data and intelligence moat.\"",
    imageSrc: "/assets/screenshot-1772501270173.png",
    imageAlt: "Eli AI dashboard",
  },
  {
    type: "content",
    heading: "The EP Score™",
    subheading: "A single metric that links performance, wellbeing and compliance across every level of an organisation — from individual contributor to board room.",
    layout: "centered",
    items: [
      { label: "Performance", desc: "Drives Growth", color: "#10b981" },
      { label: "Wellbeing", desc: "Sustains It", color: "#8b5cf6" },
      { label: "Compliance", desc: "Protects It", color: "#f59e0b" },
    ],
  },
  {
    type: "stats",
    overline: "Real Results",
    heading: "Proof of Impact",
    items: [
      { value: "+9%", label: "Revenue Growth" },
      { value: "–28%", label: "Risk Incidents Reduced" },
      { value: "19×", label: "Return on Investment" },
    ],
  },
  {
    type: "split",
    heading: "Case Studies",
    columns: [
      {
        heading: "Safety & Wellbeing",
        badge: "National firm, 150+ employees",
        items: [
          "21 employees identified with risk signals",
          "28% reduction in risk indicators within 3 months",
          "Estimated cost saving: $681,750+",
          "Improved engagement, productivity, and revenue",
        ],
      },
      {
        heading: "Performance & Productivity",
        badge: "Sydney-based firm, 275 employees",
        items: [
          "Revenue uplift: $3.05M",
          "High performers up: +14.06%",
          "Underperformance down: –28.33%",
          "ROI: 16.46×",
        ],
      },
    ],
  },
  {
    type: "quote",
    quote: "Everperform has helped AFS bridge the gap between wellbeing and performance, enabling the firm to build on a healthy culture to raise expectations, focusing on increased performance while improving the wellbeing experience for team members, managers and partners.",
    attribution: "Kate Mannix, CEO, AFS & Associates",
  },
  {
    type: "image",
    overline: "Platform Capabilities",
    heading: "What It Looks Like",
    subheading: "A unified workforce intelligence command centre — real-time EP Scores, risk signals, action tracking, and compliance monitoring in a single view.",
    imageSrc: "/assets/Screenshot_2026-03-03_at_1.06.11_pm_1772503573131.png",
    imageAlt: "Everperform platform dashboard overview",
  },
  {
    type: "grid",
    overline: "Platform Capabilities",
    heading: "Five Integrated Modules",
    subheading: "A comprehensive workforce intelligence system.",
    items: [
      { label: "Heatmap", desc: "Visual representation of wellbeing, performance and risk across your organisation" },
      { label: "Pulse", desc: "Continuous, lightweight surveys that capture real-time sentiment and engagement" },
      { label: "Insights", desc: "AI-powered analysis that surfaces patterns and predicts emerging risks" },
      { label: "Inbox", desc: "Guided action centre with AI recommendations for managers and leaders" },
      { label: "Performance", desc: "Objective data integration — billing, targets, utilisation — paired with engagement" },
    ],
  },
  {
    type: "grid",
    overline: "Structured Approach",
    heading: "Assessment Toolkit",
    items: [
      { value: "1", label: "Awareness", desc: "Recognise WHS psychosocial obligations", tag: "Mandatory", tagColor: "rgba(239,68,68,0.15)" },
      { value: "2", label: "Assessment", desc: "Conduct anonymous survey or baseline", tag: "Mandatory", tagColor: "rgba(239,68,68,0.15)" },
      { value: "3", label: "Analysis", desc: "Deep analysis of psychosocial hazards", tag: "Mandatory", tagColor: "rgba(239,68,68,0.15)" },
      { value: "4", label: "Implement", desc: "Deploy ongoing measurement structure", tag: "Mandatory", tagColor: "rgba(239,68,68,0.15)" },
      { value: "5", label: "Support", desc: "Workshops, prevention, leadership dev", tag: "Recommended", tagColor: "rgba(139,92,246,0.15)" },
      { value: "6", label: "Govern", desc: "Board governance, audit trail, reporting", tag: "Best Practice", tagColor: "rgba(16,185,129,0.15)" },
    ],
  },
  {
    type: "grid",
    heading: "Implementation Journey",
    subheading: "The roadmap to organisational trust through transparent performance intelligence.",
    items: [
      { value: "1", label: "Onboarding", desc: "Data mapping, system integration, user setup", tag: "Week 1" },
      { value: "2", label: "Pulse Ready", desc: "Baseline pulse designed, employee data upload", tag: "Week 2" },
      { value: "3", label: "Go Live", desc: "First pulse deployed, baseline captured", tag: "Week 3" },
      { value: "4", label: "Review & Report", desc: "Interpretation, insights workshop, risk register", tag: "Week 4–5" },
      { value: "5", label: "Action & Control", desc: "Platform implementation, pulse cadence, training", tag: "Month 2+" },
    ],
  },
  {
    type: "grid",
    heading: "Pricing",
    subheading: "Flexible per-seat pricing that scales with your organisation.",
    items: [
      { label: "Standard", value: "$20", desc: "Performance & Wellbeing Analytics" },
      { label: "Pro", value: "$30", desc: "+ Billing & Target Tracking" },
      { label: "Pro+", value: "$35", desc: "+ AI Insights & Compliance" },
      { label: "Enterprise", value: "Custom", desc: "Full Custom Deployment" },
    ],
  },
  {
    type: "split",
    heading: "Why We Win",
    columns: [
      {
        heading: "Competitive Advantage",
        items: [
          "AI-native platform continuously learning from performance, wellbeing, and compliance data",
          "Compounding data advantage — every client strengthens the model",
          "18–24 month competitive lead in applied, enterprise-ready AI",
          "Direct access to market influence through WorkSafe Ambassador",
          "Built in world's strictest compliance market (Australia)",
        ],
      },
      {
        heading: "Market Opportunity",
        items: [
          "TAM: USD $175B — HR Tech + People Analytics + Wellness + GRC",
          "SAM: USD $128B — People Analytics + Wellness + GRC Tech",
          "SOM: USD $2.4B — Professional services (AU/NZ focus)",
        ],
      },
    ],
  },
  {
    type: "cta",
    overline: "Next Steps",
    heading: "Ready to see your\nEP Score baseline?",
    subheading: "Baseline in weeks. Early actions in month one. Board-ready evidence by quarter two.",
    items: [
      { value: "01", label: "Book a Demo", desc: "See the platform in action with your data." },
      { value: "02", label: "View Pricing", desc: "Flexible plans from $20/seat/month." },
    ],
  },
];
