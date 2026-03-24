import type { SlideData } from "@/components/slide-player";

export const salesDeckSlides: SlideData[] = [
  {
    type: "title",
    overline: "AI-Driven Workforce Intelligence",
    heading: "Elevate wellbeing.\nDrive sustainable performance.",
    subheading: "Everperform unites performance, wellbeing, and compliance data into one AI-driven platform — so leaders can see risk early, act consistently, and prove improvement over time.",
    items: [
      { label: "Performance", desc: "Measurable Outcomes", color: "#10b981" },
      { label: "Wellbeing", desc: "Human Sustainability", color: "#8b5cf6" },
      { label: "Compliance", desc: "Organisational Trust", color: "#f59e0b" },
    ],
  },
  {
    type: "split",
    heading: "The Three Pillars",
    columns: [
      {
        heading: "Performance",
        badge: "Performance",
        body: "Link subjective sentiment with objective data — billing, utilisation, targets — to drive clarity and accountability.",
        color: "rgba(16,185,129,0.06)",
      },
      {
        heading: "Wellbeing",
        badge: "Wellbeing",
        body: "Continuous pulse surveys and AI-driven signals detect burnout, disengagement, and psychosocial risk before they escalate.",
        color: "rgba(139,92,246,0.06)",
      },
      {
        heading: "Compliance",
        badge: "Compliance",
        body: "Automated evidence trail, risk registers, and board-ready reporting for WHS psychosocial safety obligations.",
        color: "rgba(245,158,11,0.06)",
      },
    ],
  },
  {
    type: "quote",
    quote: "Performance drives growth. Wellbeing sustains it. Compliance protects it.",
  },
  {
    type: "split",
    heading: "The Performance–Wellbeing Gap",
    columns: [
      {
        heading: "The Problem",
        body: "Organisations manage people reactively — fragmented data across HR, finance, and WHS systems means issues are detected too late.",
        items: [
          "$17B lost annually to absenteeism and presenteeism",
          "1 in 5 directors unaware of psychosocial liability",
          "74% of firms manage people risk reactively",
          "Data fragmented across HR, finance and WHS systems",
        ],
        color: "rgba(239,68,68,0.04)",
      },
      {
        heading: "The EP Score™",
        body: "A single metric that links performance, wellbeing and compliance across every level of your organisation. One number to understand, one system to act on.",
        items: [
          "Performance → Growth",
          "Wellbeing → Sustainability",
          "Compliance → Trust",
        ],
        color: "rgba(99,66,168,0.04)",
      },
    ],
  },
  {
    type: "split",
    overline: "Real Results",
    heading: "Proof of Impact",
    columns: [
      {
        heading: "Safety & Wellbeing",
        badge: "National firm, 150+ employees",
        items: [
          "21 employees identified with risk signals",
          "28% reduction in risk indicators",
          "Estimated cost saving: $681,750+",
        ],
        color: "rgba(16,185,129,0.05)",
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
        color: "rgba(59,130,246,0.05)",
      },
    ],
  },
  {
    type: "stats",
    heading: "Key Metrics",
    items: [
      { value: "+9%", label: "Revenue Growth" },
      { value: "–28%", label: "Risk Incidents" },
      { value: "19×", label: "Return on Investment" },
    ],
  },
  {
    type: "quote",
    quote: "Everperform has helped AFS bridge the gap between wellbeing and performance, enabling the firm to build on a healthy culture to raise expectations, focusing on increased performance while improving the wellbeing experience for team members, managers and partners.",
    attribution: "Kate Mannix, CEO, AFS & Associates",
  },
  {
    type: "grid",
    heading: "How It Works",
    items: [
      { value: "1", label: "Capture", desc: "Continuous signals from people and systems" },
      { value: "2", label: "Analyse", desc: "AI detects patterns and emerging risks" },
      { value: "3", label: "Act", desc: "Insight-driven recommendations for teams" },
      { value: "4", label: "Assure", desc: "Compliance monitored and evidenced" },
      { value: "5", label: "Learn", desc: "Outcomes refine models continuously" },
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
