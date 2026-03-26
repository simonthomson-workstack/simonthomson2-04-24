import {
  Scale,
  Compass,
  Heart,
  HardHat,
  Calculator,
  ShieldCheck,
  TrendingUp,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

const legalImage = "/assets/tim-gouw-bwki71ap-y8-unsplash_1774080201333.jpg";
const engineeringImage = "/assets/alim-ng68bl7t5UU-unsplash_1774075802193.jpg";
const healthImage = "/assets/jonathan-borba-yQZkB9rbK7o-unsplash_1774159360124.jpg";
const constructionImage = "/assets/richard-heinen-cigfVTfU39I-unsplash_1774489519966.jpg";
const accountingImage = "/assets/jakub-zerdzicki-LNnmSumlwO4-unsplash_1774159478961.jpg";
const legalCredibilityImage = "/assets/amiel-gross-bOfROsjzrNs-unsplash_1774080074808.jpg";
const healthCredibilityImage = "/assets/vitaly-gariev-EiL21cqvo58-unsplash_1774080602106.jpg";
const engineeringCredibilityImage = "/assets/ricardo-gomez-angel-sYK-jN0sKBY-unsplash_1774160094786.jpg";

export interface IndustryStatBlock {
  value: string;
  label: string;
  source?: string;
}

export interface IndustryPillar {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  description: string;
  capabilities: string[];
}

export interface IndustryContent {
  slug: string;
  name: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroTagline: string;
  accentColor: string;
  accentColorLight: string;
  accentGradient: string;
  heroGradientCss?: string;
  heroIcon: LucideIcon;
  heroImage?: string;
  heroImageAspect?: string;

  problemTitle: string;
  problemNarrative: string;
  problemStats: IndustryStatBlock[];

  pillars: IndustryPillar[];

  managerTitle: string;
  managerSubtitle: string;
  managerNarrative: string;
  managerPoints: string[];

  complianceTitle: string;
  complianceNarrative: string;
  compliancePoints: string[];

  roiTitle: string;
  costOfInaction: { label: string; value: string; detail: string }[];
  roiPoints: string[];

  socialProofQuote?: string;
  socialProofAttribution?: string;
  credibilityImage?: string;
  regulatoryBodies: string[];

  ctaHeadline: string;
  ctaSubheadline: string;

  seoTitle: string;
  seoDescription: string;

  hazards: string[];
  buyerPersonas: { title: string; focus: string }[];
}

export const industries: Record<string, IndustryContent> = {
  legal: {
    slug: "legal",
    name: "Legal",
    heroHeadline: "Your people are your practice. Protect them proactively.",
    heroSubheadline: "From billable hours to burnout: the intelligence gap in legal",
    heroTagline: "The invisible risk on your partnership's balance sheet",
    accentColor: "#1B2A4A",
    accentColorLight: "#8144EC",
    accentGradient: "from-[#1B2A4A] via-[#1B073C] to-[#1B2A4A]",
    heroGradientCss: "linear-gradient(to bottom right, #1B2A4A, #1B073C, #1B2A4A)",
    heroIcon: Scale,
    heroImage: legalImage,

    problemTitle: "The legal profession is under unprecedented pressure",
    problemNarrative: "Legal professionals have the highest occupational depression prevalence of any profession in Australia. High-pressure billing targets, adversarial work, emotional labour, long hours, and partnership track pressure create acute psychosocial hazard exposure. Junior lawyers and graduates face particularly high burnout and attrition rates. Managing partners face dual pressure: maintain profitability while meeting duty of care obligations.",
    problemStats: [
      { value: "3.6×", label: "Depression rate vs general population", source: "Law Council of Australia" },
      { value: "$58,615", label: "Median cost per mental health claim", source: "Safe Work Australia" },
      { value: "34.2 wks", label: "Average time lost per mental health claim", source: "Safe Work Australia" },
      { value: "1.5–2×", label: "Salary cost to replace a mid-level associate", source: "Industry research" },
    ],

    pillars: [
      {
        title: "Compliance",
        subtitle: "Partnership governance & duty of care",
        icon: ShieldCheck,
        description: "A fully auditable system of record for psychosocial safety compliance — protecting the partnership from regulatory exposure and Fair Work Commission claims.",
        capabilities: [
          "Mitigate psychosocial safety risks across all 17 WorkSafe and Comcare hazards",
          "Documented, timestamped evidence of proactive risk identification and intervention",
          "Defence against Fair Work claims — evidence that the firm acted, not just surveyed",
        ],
      },
      {
        title: "Wellbeing",
        subtitle: "Protect your most valuable practitioners",
        icon: Heart,
        description: "Early identification of burnout risk in high-billing, high-value practitioners. AI-guided conversations help partners and team leaders support lawyers before issues become claims or resignations.",
        capabilities: [
          "Identify flight risk 3–6 months before resignation — act, don't react",
          "Bridge the awareness gap between partners and their teams",
          "Support managers in having the right conversation, at the right time",
        ],
      },
      {
        title: "Performance",
        subtitle: "Correlate wellbeing with billing & productivity",
        icon: TrendingUp,
        description: "Unify wellbeing signals with billing and productivity data to identify unsustainable performance patterns before they cost the practice talent and revenue.",
        capabilities: [
          "Correlation between wellbeing signals and billing/productivity data",
          "AI-powered coaching to improve partner and team leader effectiveness",
          "Measure what works, stop what doesn't, compound effectiveness over time",
        ],
      },
    ],

    managerTitle: "Arming partners with people intelligence",
    managerSubtitle: "The right conversation, with the right person, at the right time",
    managerNarrative: "Most partners are brilliant lawyers — but people leadership isn't always in their training. Everperform bridges this gap with AI-enabled conversation guides that tell partners and team leaders how to have better conversations, not just that they should. Transparent pulse data means action on signal, not noise.",
    managerPoints: [
      "AI-guided conversation prep tailored to legal team dynamics",
      "Transparent (non-anonymous) data enables specific, personalised interventions",
      "Identify unsustainable billing patterns before they become resignations",
      "Support junior lawyers navigating partnership track pressure",
    ],

    complianceTitle: "Your evidentiary backbone for partnership governance",
    complianceNarrative: "Currently, employers cannot adequately defend against Fair Work Commission claims — so insurers pay out and increase premiums regardless. Everperform provides the documented, timestamped evidence of proactive management that changes this equation.",
    compliancePoints: [
      "Fully documented system of record for psychosocial safety compliance",
      "Defence against Fair Work claims with timestamped evidence of proactive management",
      "Board-level reporting: demonstrate duty of care to partners and shareholders",
      "Not just compliance — competitive advantage through governance confidence",
    ],

    roiTitle: "The cost of not knowing",
    costOfInaction: [
      { label: "Turnover", value: "$120K–$200K+", detail: "Fully loaded cost to replace one mid-level associate" },
      { label: "Mental health claim", value: "$58,615", detail: "Median cost per claim — 34.2 weeks lost" },
      { label: "Regulatory exposure", value: "$100K+", detail: "WorkSafe investigation, legal defence, reputational damage" },
      { label: "Presenteeism", value: "20%", detail: "Productivity loss per affected employee" },
    ],
    roiPoints: [
      "Assessment Toolkit: $8K–$15K one-time — pays for itself if it prevents loss of 1 employee",
      "Platform: $20–$35 per employee/month — prevents 1–2 additional losses per year",
      "Early warning system identifies flight risk 3–6 months before resignation",
      "Conservative 10% reduction in cost of inaction = significant net benefit in Year 1",
    ],

    socialProofQuote: "One in three solicitors reported high or very high psychological distress — more than three times the rate of the general population. The profession's culture of overwork is a systemic risk, not an individual failing.",
    socialProofAttribution: "International Journal of the Legal Profession, 2020 — Adapted from the National Study of Wellbeing of Law Students and Lawyers",
    credibilityImage: legalCredibilityImage,
    regulatoryBodies: ["WorkSafe Victoria", "Comcare", "Safe Work Australia", "ISO 45003", "Law Council of Australia"],

    ctaHeadline: "See how leading legal practices are protecting their people",
    ctaSubheadline: "Book a confidential walkthrough to understand your firm's psychosocial risk profile and compliance position.",

    seoTitle: "Legal Workforce Intelligence | Everperform",
    seoDescription: "Protect your legal practice from burnout, attrition, and psychosocial safety risk. Everperform delivers proactive people intelligence for managing partners and legal leaders.",

    hazards: ["High job demands", "Low job control", "Emotional demands", "Traumatic events or material", "Bullying", "Poor support", "Inadequate reward and recognition"],
    buyerPersonas: [
      { title: "Managing Partner", focus: "Talent retention, risk, profitability" },
      { title: "Practice Group Leaders", focus: "Team performance, work allocation" },
      { title: "HR / People & Culture Director", focus: "Wellbeing programs, compliance" },
      { title: "Risk / Compliance Partner", focus: "Governance, regulatory obligations" },
    ],
  },

  engineering: {
    slug: "engineering",
    name: "Engineering",
    heroHeadline: "Engineer better outcomes — for your projects and your people.",
    heroSubheadline: "The structural integrity of your workforce",
    heroTagline: "Data-driven firms deserve data-driven people intelligence",
    accentColor: "#2866D6",
    accentColorLight: "#23C197",
    accentGradient: "from-[#1B2A4A] via-[#0F1B33] to-[#1B2A4A]",
    heroGradientCss: "linear-gradient(to bottom right, #1B2A4A, #0F1B33, #1B2A4A)",
    heroIcon: Compass,
    heroImage: engineeringImage,
    heroImageAspect: "4/5",

    problemTitle: "Engineering firms face a hidden structural risk",
    problemNarrative: "Engineering firms are inherently data-native — you understand measurement, systems thinking, and evidence-based decision making. Yet when it comes to your most important variable — your people — most firms are flying blind. High-pressure project environments, tight deadlines, matrix management complexity, and the site-vs-office divide create uneven workload distribution and psychosocial hazard exposure.",
    problemStats: [
      { value: "56%", label: "Professional services burnout rate", source: "Deloitte" },
      { value: "$58,615", label: "Median mental health claim cost", source: "Safe Work Australia" },
      { value: "80%", label: "Of traumatic fatalities in 6 industries incl. engineering", source: "Safe Work Australia" },
      { value: "34.2 wks", label: "Average time lost per mental health claim", source: "Safe Work Australia" },
    ],

    pillars: [
      {
        title: "Compliance",
        subtitle: "Extend physical WHS to psychosocial safety",
        icon: ShieldCheck,
        description: "Bridge the gap between your well-managed physical safety frameworks and the psychosocial safety blind spot. Same rigour, same system of record.",
        capabilities: [
          "System of record for psychosocial compliance alongside existing physical WHS frameworks",
          "Victoria's 2024–25 expanded psychosocial targeting includes engineering",
          "Board assurance through real-time risk register and governance dashboard",
        ],
      },
      {
        title: "Wellbeing",
        subtitle: "Identify workload imbalances before burnout",
        icon: Heart,
        description: "Identify workload imbalances across project teams before they become burnout or attrition. Correlate project performance data with team wellbeing signals.",
        capabilities: [
          "Early warning on overloaded team members across distributed project teams",
          "Bridge the site-vs-office divide with consistent wellbeing monitoring",
          "AI conversation guides for project leaders navigating matrix management",
        ],
      },
      {
        title: "Performance",
        subtitle: "Correlate project delivery with team health",
        icon: TrendingUp,
        description: "Extend your data-driven culture to your most important variable. Integrate pulse sentiment with project performance data for a complete intelligence layer.",
        capabilities: [
          "Correlate project performance data with team wellbeing signals",
          "Resource allocation intelligence — deploy the right people, at the right time",
          "Identify management capability gaps across project and line management",
        ],
      },
    ],

    managerTitle: "Empowering project leaders with people intelligence",
    managerSubtitle: "Navigate matrix management with confidence",
    managerNarrative: "Engineering teams operate in complex matrix structures where project leaders and line managers share responsibility for people — but often neither has full visibility. Everperform closes this gap with AI-enabled conversation guides and transparent pulse data that surfaces signals across project boundaries.",
    managerPoints: [
      "AI-guided conversations for project leaders managing diverse, distributed teams",
      "Transparent data surfaces workload imbalances across project boundaries",
      "Support managers navigating the dual reporting complexity of matrix structures",
      "Early identification of risk in remote and isolated workers",
    ],

    complianceTitle: "Your system of record for the psychosocial safety gap",
    complianceNarrative: "Engineering firms excel at physical safety management — documented, audited, and continuously improved. Psychosocial safety demands the same rigour. Everperform provides the evidentiary backbone that extends your existing WHS framework into the psychosocial domain.",
    compliancePoints: [
      "Extend your existing WHS documentation framework to psychosocial hazards",
      "Fully auditable system of record satisfying expanded compliance requirements",
      "Defence against Fair Work claims with documented evidence of proactive management",
      "Directors face personal liability for WHS failures — demonstrate duty of care",
    ],

    roiTitle: "The cost of the structural blind spot",
    costOfInaction: [
      { label: "Turnover", value: "$100K–$180K+", detail: "Fully loaded cost to replace one mid-level engineer" },
      { label: "Project delays", value: "$140K–$450K", detail: "Annual cost of burnout-driven delays and rework" },
      { label: "Mental health claim", value: "$58,615", detail: "Median cost per claim — 34.2 weeks lost" },
      { label: "Regulatory exposure", value: "$100K+", detail: "WorkSafe investigation and legal defence costs" },
    ],
    roiPoints: [
      "Assessment Toolkit: $8K–$15K one-time — pays for itself preventing 1 departure",
      "Platform: $20–$35 per employee/month — ROI positive preventing 1–2 losses per year",
      "Early warning identifies flight risk 3–6 months before resignation",
      "Reduce project delivery risk by monitoring team health alongside project health",
    ],

    socialProofQuote: "56% of professional services workers report burnout symptoms, with project-based environments showing significantly higher rates of psychological distress than role-based structures.",
    socialProofAttribution: "Deloitte — Workplace Burnout Survey & Engineers Australia Workforce Report, 2023",
    credibilityImage: engineeringCredibilityImage,
    regulatoryBodies: ["WorkSafe Victoria", "Comcare", "Safe Work Australia", "ISO 45003"],

    ctaHeadline: "See how engineering firms are building smarter people intelligence",
    ctaSubheadline: "Book a walkthrough tailored to project-based, matrix-managed engineering environments.",

    seoTitle: "Engineering Workforce Intelligence | Everperform",
    seoDescription: "Data-driven people intelligence for engineering firms. Monitor psychosocial safety, reduce burnout, and correlate project performance with team wellbeing.",

    hazards: ["High job demands", "Remote or isolated work", "Lack of role clarity", "Poor organisational change management", "Poor support", "Conflict or poor workplace relationships"],
    buyerPersonas: [
      { title: "CEO / Managing Director", focus: "Operational efficiency, risk management" },
      { title: "COO / Regional Director", focus: "Project delivery, resource utilisation" },
      { title: "Head of People & Culture", focus: "Retention, wellbeing programs" },
      { title: "Risk / Safety Director", focus: "Extending physical WHS to psychosocial" },
    ],
  },

  health: {
    slug: "health",
    name: "Healthcare",
    heroHeadline: "They care for everyone else. Who's looking after your people?",
    heroSubheadline: "Healthcare's hidden patient: your workforce",
    heroTagline: "From compassion fatigue to connected care teams",
    accentColor: "#23C197",
    accentColorLight: "#8144EC",
    accentGradient: "from-[#0F2B2B] via-[#1B073C] to-[#0F2B2B]",
    heroGradientCss: "linear-gradient(to bottom right, #0F2B2B, #1B073C, #0F2B2B)",
    heroIcon: Stethoscope,
    heroImage: healthImage,
    heroImageAspect: "1/1",

    problemTitle: "Healthcare leads Australia in workforce mental health claims",
    problemNarrative: "Healthcare and Social Assistance is the #1 sector for mental health claims volume in Australia. Compassion fatigue, emotional labour, shift work, understaffing, and exposure to traumatic events create extreme psychosocial hazard exposure. Manager capability is critical but underdeveloped — clinical expertise doesn't equal people leadership capability. High turnover compounds the problem as remaining staff absorb additional load.",
    problemStats: [
      { value: "#1", label: "Sector for mental health claims in Australia", source: "Safe Work Australia" },
      { value: "$2.2B", label: "Total mental health claims cost nationally", source: "Safe Work Australia 2024" },
      { value: "13%", label: "Growth in mental injury claims in Victoria", source: "WorkSafe Victoria" },
      { value: "70%", label: "Of engagement variance from the direct manager", source: "Gallup" },
    ],

    pillars: [
      {
        title: "Compliance",
        subtitle: "Meet WHS and accreditation obligations",
        icon: ShieldCheck,
        description: "A system of record satisfying both WHS obligations and healthcare accreditation standards. Continuous compliance, not point-in-time annual surveys.",
        capabilities: [
          "Continuous monitoring across all 17 psychosocial hazards relevant to healthcare",
          "Satisfy both WHS obligations and healthcare accreditation requirements",
          "Board assurance through real-time risk register and governance dashboard",
        ],
      },
      {
        title: "Wellbeing",
        subtitle: "Intervene before losing your best clinicians",
        icon: Heart,
        description: "Early warning on compassion fatigue and burnout. Connect wellbeing data with operational data — patient outcomes, staffing ratios, incident reports — for a complete picture.",
        capabilities: [
          "Detect compassion fatigue and burnout before they become claims or resignations",
          "AI conversation guides help clinical managers navigate sensitive conversations",
          "Connect wellbeing signals with staffing ratios and patient safety data",
        ],
      },
      {
        title: "Performance",
        subtitle: "Link team health to patient outcomes",
        icon: TrendingUp,
        description: "Correlate workforce wellbeing with operational performance. When your people are supported, patient outcomes improve. Make this connection visible and measurable.",
        capabilities: [
          "Integrate pulse sentiment with productivity and incident data",
          "Identify management capability gaps across clinical and operational teams",
          "Proactive insight for leaders — a playbook, not just a report card",
        ],
      },
    ],

    managerTitle: "Supporting clinical managers who lead people, not just patients",
    managerSubtitle: "Clinical expertise ≠ people leadership capability",
    managerNarrative: "Your best clinicians are promoted into management roles where people leadership skills matter most — but are least developed. Everperform bridges this gap with AI-enabled conversation guides that help managers navigate sensitive conversations with empathy and structure.",
    managerPoints: [
      "AI-guided conversation prep for clinicians managing teams for the first time",
      "Transparent data surfaces warning signs across wards, shifts, and departments",
      "Support managers navigating high-emotion, high-stakes team dynamics",
      "Early identification of compassion fatigue in your most experienced clinicians",
    ],

    complianceTitle: "Your system of record for the healthcare workforce crisis",
    complianceNarrative: "Healthcare leads Australia in mental health claims — proactive management isn't optional, it's survival. Everperform provides the documented evidence that demonstrates your organisation is actively identifying, assessing, and controlling psychosocial hazards.",
    compliancePoints: [
      "Fully documented system of record for psychosocial safety in healthcare settings",
      "Defence against Fair Work claims with timestamped evidence of proactive management",
      "Satisfy both WHS compliance and healthcare accreditation standards simultaneously",
      "Demonstrate duty of care to directors, boards, and accreditation bodies",
    ],

    roiTitle: "The cost of caring without intelligence",
    costOfInaction: [
      { label: "Turnover", value: "$80K–$150K+", detail: "Cost to replace one experienced clinician" },
      { label: "Mental health claims", value: "$58,615", detail: "Median cost per claim in healthcare" },
      { label: "National cost", value: "$2.2B", detail: "Total mental health claims in Australia (2024)" },
      { label: "Presenteeism", value: "15–30%", detail: "Of healthcare workforce affected by burnout" },
    ],
    roiPoints: [
      "Assessment Toolkit: $8K–$15K — pays for itself preventing loss of 1 clinician",
      "Platform: $20–$35 per employee/month — ROI positive in Year 1",
      "Early warning identifies compassion fatigue before it becomes a claim or resignation",
      "Reduce agency staffing costs by retaining experienced permanent staff",
    ],

    socialProofQuote: "Healthcare workers experience the highest rate of mental stress claims of any industry in Australia, with median claim costs exceeding $58,000 and average time lost of 34 weeks per claim.",
    socialProofAttribution: "Safe Work Australia — Work-related Mental Health Conditions Report, 2024",
    credibilityImage: healthCredibilityImage,
    regulatoryBodies: ["WorkSafe Victoria", "Comcare", "Safe Work Australia", "ISO 45003", "AHPRA"],

    ctaHeadline: "See how healthcare leaders are protecting their workforce",
    ctaSubheadline: "Book a walkthrough designed for healthcare's unique workforce challenges.",

    seoTitle: "Healthcare Workforce Intelligence | Everperform",
    seoDescription: "Proactive workforce intelligence for healthcare. Detect compassion fatigue early, meet psychosocial safety obligations, and support clinical managers with AI-guided tools.",

    hazards: ["High job demands", "Low job control", "Emotional demands", "Traumatic events or material", "Poor support", "Bullying", "Inadequate reward and recognition"],
    buyerPersonas: [
      { title: "CEO / Executive Director", focus: "Workforce sustainability, risk, quality of care" },
      { title: "COO / Director of Operations", focus: "Staffing, rostering, retention" },
      { title: "Director of Nursing / Clinical Director", focus: "Team wellbeing, patient safety" },
      { title: "CHRO / Head of People", focus: "Workforce planning, compliance, culture" },
    ],
  },

  construction: {
    slug: "construction",
    name: "Construction",
    heroHeadline: "Safety doesn't stop at the hard hat.",
    heroSubheadline: "The psychosocial safety gap on every construction site",
    heroTagline: "Build stronger teams. Protect your people as seriously as your sites.",
    accentColor: "#1B2A4A",
    accentColorLight: "#23C197",
    accentGradient: "from-[#1B2A4A] via-[#0A1520] to-[#1B2A4A]",
    heroGradientCss: "linear-gradient(to bottom right, #1B2A4A, #0A1520, #1B2A4A)",
    heroIcon: HardHat,
    heroImage: constructionImage,

    problemTitle: "Construction's deadliest hazard isn't on the safety board",
    problemNarrative: "Construction is one of the highest-risk industries for work-related fatalities — physical safety is well-legislated and managed, but psychosocial safety is the major gap. Unique workforce structures (subcontractors, FIFO/DIDO, project-based employment) create isolation. Masculine workplace culture can suppress help-seeking behaviour. The numbers are stark: construction workers are 6× more likely to die from suicide than a workplace accident.",
    problemStats: [
      { value: "6×", label: "More likely to die from suicide than a site accident", source: "MATES in Construction" },
      { value: "$58,615", label: "Median mental health claim (vs $15,743 physical)", source: "Safe Work Australia" },
      { value: "34.2 wks", label: "Average time lost per mental health claim", source: "Safe Work Australia" },
      { value: "80%", label: "Of traumatic fatalities in 6 industries incl. construction", source: "Safe Work Australia" },
    ],

    pillars: [
      {
        title: "Compliance",
        subtitle: "Extend your safety culture to psychosocial hazards",
        icon: ShieldCheck,
        description: "You already run world-class physical safety programs. Extend that same rigour to psychosocial safety — same system of record, same audit trail, same accountability.",
        capabilities: [
          "Compliance documentation that satisfies construction's existing WHS audit expectations",
          "Victoria's 2024–25 expanded psychosocial targeting includes construction",
          "Fully auditable evidence of proactive psychosocial risk management",
        ],
      },
      {
        title: "Wellbeing",
        subtitle: "Reach workers who won't walk into HR",
        icon: Heart,
        description: "Transparent pulse makes wellbeing check-ins easy, low-friction, and normalised — designed for dispersed, site-based workforces, not just office workers.",
        capabilities: [
          "Low-friction pulse designed for site-based, FIFO/DIDO workforces",
          "Early identification of risk in remote and isolated workers",
          "Normalise wellbeing conversations in traditionally masculine work cultures",
        ],
      },
      {
        title: "Performance",
        subtitle: "Link team health to project delivery",
        icon: TrendingUp,
        description: "When your people are struggling, projects suffer. Correlate workforce wellbeing with project delivery performance to identify risk before it becomes delay.",
        capabilities: [
          "Connect team health signals with project delivery and safety incident data",
          "AI coaching for site supervisors with limited people-leadership training",
          "Resource allocation intelligence across sites and project phases",
        ],
      },
    ],

    managerTitle: "Equipping site leaders with people intelligence",
    managerSubtitle: "Because a toolbox talk isn't enough",
    managerNarrative: "Site supervisors and project managers are the front line of people leadership in construction — but most have limited formal training in recognising and responding to psychosocial risk. Everperform gives them practical, AI-guided tools to have better conversations and act on early warning signals.",
    managerPoints: [
      "AI conversation guides designed for site supervisors and project managers",
      "Transparent data enables action on specific individuals, not anonymous trends",
      "Reach FIFO/DIDO and remote workers with consistent, low-friction check-ins",
      "Normalise mental health conversations without disrupting site culture",
    ],

    complianceTitle: "Your safety management system — extended to the invisible hazards",
    complianceNarrative: "Construction firms already understand safety management systems, audit trails, and regulatory compliance. Everperform extends this existing capability to psychosocial hazards — providing the documented evidence that you're managing the risks you can't see with the same rigour as the ones you can.",
    compliancePoints: [
      "Extend your existing WHS management system to psychosocial hazards",
      "Construction is in Victoria's 2024–25 expanded psychosocial compliance targeting",
      "Defence against Fair Work claims with documented proactive management evidence",
      "Directors face personal liability — demonstrate duty of care systematically",
    ],

    roiTitle: "The cost no safety report captures",
    costOfInaction: [
      { label: "Suicide vs accidents", value: "6×", detail: "Construction workers more likely to die by suicide than on site" },
      { label: "Mental health claim", value: "$58,615", detail: "Median cost (vs $15,743 for physical injury)" },
      { label: "Regulatory exposure", value: "$100K+", detail: "WorkSafe investigation, legal defence, reputational cost" },
      { label: "Project delays", value: "$140K–$450K", detail: "Annual cost from burnout, turnover, and absenteeism" },
    ],
    roiPoints: [
      "Assessment Toolkit: $8K–$15K — pays for itself preventing 1 incident or departure",
      "Platform: $20–$35 per employee/month — extends your safety investment to mental health",
      "Early warning identifies risk before it becomes crisis, claim, or tragedy",
      "Reduce workers' compensation premiums through documented proactive management",
    ],

    socialProofQuote: "Construction workers are six times more likely to die from suicide than a workplace accident. Every single day in Australia, a construction worker takes their own life.",
    socialProofAttribution: "MATES in Construction — National Suicide Prevention Research, 2023",
    regulatoryBodies: ["WorkSafe Victoria", "Comcare", "Safe Work Australia", "ISO 45003", "MATES in Construction"],

    ctaHeadline: "See how construction leaders are closing the psychosocial safety gap",
    ctaSubheadline: "Book a walkthrough designed for site-based, project-driven workforces.",

    seoTitle: "Construction Workforce Intelligence | Everperform",
    seoDescription: "Extend your safety culture to psychosocial hazards. Everperform delivers proactive people intelligence for construction leaders managing dispersed, site-based workforces.",

    hazards: ["High job demands", "Low job control", "Remote or isolated work", "Poor support", "Bullying", "Traumatic events or material", "Poor environmental conditions"],
    buyerPersonas: [
      { title: "CEO / Managing Director", focus: "Risk, retention, project delivery" },
      { title: "Head of Safety / WHS Director", focus: "Extending physical safety to psychosocial" },
      { title: "Head of People / HR Director", focus: "Workforce sustainability, compliance" },
      { title: "Project Directors", focus: "On-the-ground team management" },
    ],
  },

  accounting: {
    slug: "accounting",
    name: "Accounting",
    heroHeadline: "Your people aren't a line item. Protect your firm's most valuable asset.",
    heroSubheadline: "The numbers your practice isn't measuring",
    heroTagline: "From peak season burnout to year-round performance intelligence",
    accentColor: "#8144EC",
    accentColorLight: "#2866D6",
    accentGradient: "from-[#1B073C] via-[#0F0A2A] to-[#1B073C]",
    heroGradientCss: "linear-gradient(to bottom right, #1B073C, #0F0A2A, #1B073C)",
    heroIcon: Calculator,
    heroImage: accountingImage,

    problemTitle: "The accounting profession is losing its people faster than it can train them",
    problemNarrative: "90%+ of accounting firms are struggling to recruit skilled accountants. 68% cite unsustainable workloads as their top concern. Seasonal peaks create predictable but unmanaged burnout cycles — partners under fee pressure, managers absorbing the load, graduates burning out and leaving. The profession is losing graduates faster than it can train them. Retention is existential.",
    problemStats: [
      { value: "90%+", label: "Of firms struggling to recruit skilled accountants", source: "CPA Australia" },
      { value: "68%", label: "Of accountants cite unsustainable workloads", source: "CA ANZ" },
      { value: "56%", label: "Professional services burnout rate", source: "Deloitte" },
      { value: "19.6%", label: "Highly engaged employees (Q4 2024) — down 10%", source: "Gallup/Gartner" },
    ],

    pillars: [
      {
        title: "Compliance",
        subtitle: "Partnership governance & professional standards",
        icon: ShieldCheck,
        description: "A system of record for partnership governance — demonstrate duty of care to partners, staff, and professional bodies with documented, auditable evidence.",
        capabilities: [
          "System of record for psychosocial compliance satisfying professional standards",
          "Defence against Fair Work claims — documented evidence of proactive management",
          "Board-level reporting for partners demonstrating duty of care",
        ],
      },
      {
        title: "Wellbeing",
        subtitle: "Predict and manage seasonal burnout",
        icon: Heart,
        description: "Predict and manage the seasonal burnout cycle — intervene proactively before people resign in February. Retain your investment in graduates and mid-level staff.",
        capabilities: [
          "Early warning identifies flight risk 3–6 months before resignation",
          "Predict seasonal burnout patterns and intervene before peak pressure hits",
          "Retain the 2–5 year experience band — the highest attrition zone",
        ],
      },
      {
        title: "Performance",
        subtitle: "Correlate workload with team health",
        icon: TrendingUp,
        description: "Correlate workload allocation and client portfolio data with team wellbeing signals. Benchmark across practice groups to identify management capability gaps.",
        capabilities: [
          "Correlate client portfolio data with team wellbeing signals",
          "Benchmark across practice groups to find management gaps",
          "AI coaching helps partners who are technical experts develop people skills",
        ],
      },
    ],

    managerTitle: "Arming partners with the numbers that matter most",
    managerSubtitle: "Technical expertise ≠ people leadership instinct",
    managerNarrative: "Partners and practice leaders are exceptional technical professionals — but many lack formal people-leadership training. Everperform provides AI-enabled conversation guides that help partners have better conversations with their teams, especially during peak season when pressure is highest and visibility is lowest.",
    managerPoints: [
      "AI-guided conversation prep for partners managing teams through peak seasons",
      "Transparent data surfaces burnout risk before it becomes a February resignation",
      "Benchmark practice groups to identify where leadership development is needed",
      "Support graduates and mid-level staff navigating unsustainable workloads",
    ],

    complianceTitle: "Your evidentiary backbone for partnership governance",
    complianceNarrative: "Accounting firms are built on rigour, documentation, and audit trails. Apply the same discipline to your people risk. Everperform provides the documented evidence that your partnership is actively managing psychosocial hazards — not just surveying them once a year.",
    compliancePoints: [
      "Fully documented system of record for psychosocial safety compliance",
      "Defence against Fair Work claims — timestamped evidence of proactive management",
      "Demonstrate duty of care to partners, staff, and professional bodies",
      "Compliance as competitive advantage — attract talent who value genuine care",
    ],

    roiTitle: "The cost your P&L isn't showing",
    costOfInaction: [
      { label: "Turnover", value: "$120K–$200K+", detail: "Fully loaded cost to replace a mid-level accountant" },
      { label: "Burnout cost", value: "$6.5B", detail: "Annual cost of burnout to Australian employers", },
      { label: "Mental health claim", value: "$58,615", detail: "Median cost per claim — 34.2 weeks lost" },
      { label: "Engagement decline", value: "10%", detail: "Drop in highly engaged employees since Q1 2022" },
    ],
    roiPoints: [
      "Assessment Toolkit: $8K–$15K — pays for itself retaining 1 graduate or mid-level staff member",
      "Platform: $20–$35 per employee/month — ROI positive retaining 1–2 additional people per year",
      "Predict seasonal burnout cycles and intervene before peak pressure hits",
      "Conservative 10% reduction in cost of inaction = significant net benefit in Year 1",
    ],

    socialProofQuote: "Over 90% of accounting firms are struggling to recruit skilled professionals, while 68% of accountants cite unsustainable workloads as their primary concern. The profession is losing graduates faster than it can train them.",
    socialProofAttribution: "CPA Australia & Chartered Accountants ANZ — Workforce Attraction & Retention Report, 2023",
    regulatoryBodies: ["WorkSafe Victoria", "Comcare", "Safe Work Australia", "ISO 45003", "CPA Australia", "CA ANZ"],

    ctaHeadline: "See how accounting firms are protecting their people and their practice",
    ctaSubheadline: "Book a confidential walkthrough to understand your firm's risk profile and retention levers.",

    seoTitle: "Accounting Workforce Intelligence | Everperform",
    seoDescription: "Predict seasonal burnout, retain skilled accountants, and meet psychosocial safety obligations. Everperform delivers proactive people intelligence for accounting firms.",

    hazards: ["High job demands", "Low job control", "Lack of role clarity", "Poor support", "Bullying", "Poor organisational change management", "Inadequate reward and recognition"],
    buyerPersonas: [
      { title: "Managing Partner", focus: "Firm profitability, talent retention, risk" },
      { title: "Practice / Division Leaders", focus: "Team capacity, client delivery" },
      { title: "People & Culture Manager", focus: "Wellbeing programs, compliance" },
      { title: "Risk / Compliance Partner", focus: "Governance, professional standards" },
    ],
  },
};
