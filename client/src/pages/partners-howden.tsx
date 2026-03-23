import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  Shield,
  CheckCircle2,
  ArrowRight,
  Zap,
  FileCheck,
  RefreshCw,
  Target,
  BarChart3,
  TrendingUp,
  Users,
  X,
  Check,
  Search,
  Layers,
  Lightbulb,
  Rocket,
  RotateCcw,
  Brain,
  Heart,
  Leaf,
  ClipboardList,
  Phone,
  Mail,
  ExternalLink,
} from "lucide-react";
import { motion } from "framer-motion";
import logoIcon from "@assets/image_1770743595788.png";
import howdenLogo from "@assets/IMG_1040_1771864715843.png";
import howdenBanner from "@assets/Howden-People-Risk-Banner-cropped_1771984086033.jpg";

const HOWDEN_BLUE = "#1565C0";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const journeySteps = [
  {
    step: 1,
    label: "Scope & Consult",
    owner: "Howden Led",
    ownerColor: "bg-[#1565C0]/10 text-[#1565C0]",
    color: "bg-[#1565C0]",
    borderColor: "border-[#1565C0]",
    desc: "Understanding your organisation, workforce profile, insurance programme, and current psychosocial challenges.",
    icon: Search,
  },
  {
    step: 2,
    label: "Assess & Measure",
    owner: "Everperform Deployed",
    ownerColor: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
    color: "bg-violet-600",
    borderColor: "border-violet-600",
    desc: "Howden and Everperform codesign a tailored pulse programme aligned to your organisational priorities — covering 17 hazard dimensions with named attribution.",
    icon: Layers,
  },
  {
    step: 3,
    label: "Insights & Priority",
    owner: "Joint Analysis",
    ownerColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    color: "bg-emerald-600",
    borderColor: "border-emerald-600",
    desc: "Intelligence Engine surfaces risk heatmaps and individual signals. Howden translates into priority action plan and insurance strategy.",
    icon: Lightbulb,
  },
  {
    step: 4,
    label: "Programme Delivery",
    owner: "Howden Led",
    ownerColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    color: "bg-amber-600",
    borderColor: "border-amber-600",
    desc: "Targeted interventions: leadership development, policy reform, change management, insurance programme optimisation.",
    icon: Rocket,
  },
  {
    step: 5,
    label: "Review & Sustain",
    owner: "Everperform Monitors",
    ownerColor: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
    color: "bg-sky-500",
    borderColor: "border-sky-500",
    desc: "Tailored pulse surveys, quarterly assessments, live dashboard, progress tracking, programme adjustment, premium improvement tracking.",
    icon: RotateCcw,
  },
];

const capabilityCards = [
  {
    icon: Shield,
    title: "Workers Compensation & Injury Management",
    epBadge: false,
    desc: "Specialist advice across state and federal WC schemes. Premium analysis, injury trend modelling, return-to-work optimisation, balance sheet protection strategies.",
    borderColor: "from-[#1565C0] to-[#1E88E5]",
  },
  {
    icon: Brain,
    title: "Psychosocial Safety & Mental Health Risk",
    epBadge: true,
    desc: "End-to-end PSH programme delivery — validated hazard assessment, executive briefing, targeted intervention, leadership coaching, compliance monitoring. Named intelligence methodology.",
    borderColor: "from-teal-500 to-teal-400",
  },
  {
    icon: Heart,
    title: "Employee Wellbeing & Health Strategy",
    epBadge: true,
    desc: "Proactive health and wellbeing strategies reducing absenteeism and improving engagement. Bespoke programmes aligned to workforce demographics and risk profile.",
    borderColor: "from-violet-500 to-purple-400",
  },
  {
    icon: Leaf,
    title: "Talent Retention & Engagement",
    epBadge: true,
    desc: "Data-driven insights identifying structural and cultural factors driving voluntary attrition. Everperform hazard analysis pinpoints disengagement origins before talent leaves.",
    borderColor: "from-emerald-500 to-green-400",
  },
  {
    icon: Rocket,
    title: "Future Readiness & Workforce Transformation",
    epBadge: true,
    desc: "Prepare workforce for structural change — mergers, acquisitions, technology transformation. Risk-informed change management built on psychosocial hazard data, not assumptions.",
    borderColor: "from-amber-500 to-yellow-400",
  },
  {
    icon: ClipboardList,
    title: "People Risk Insurance Programme Review",
    epBadge: false,
    desc: "Comprehensive review of people risk insurance portfolio — premiums, injury/illness trends, risk management approach, balance sheet exposures. 3-year roadmap to improve outcomes.",
    borderColor: "from-indigo-500 to-indigo-400",
  },
];

const triggerPills = [
  "Increased premiums",
  "Organisational growth",
  "High incident frequency",
  "Rising absenteeism",
  "Silent risk factors identified",
  "Regulatory or legislation change",
  "Change in business profile",
  "Enhance employee benefits",
];

const reviewColumns = [
  {
    header: "When to Review",
    headerColor: "bg-[#1565C0]",
    items: [
      "Increased annual premiums",
      "Organisational growth (organic or acquisition)",
      "Change in business profile or industry sector",
      "High frequency of incidents, injuries, illness",
      "High or increasing absenteeism rates",
      "Identification of silent risk factors",
      "Desire to enhance employee benefits",
      "Regulatory compliance obligations",
      "Legislation change (e.g. new WHS psychosocial duties)",
    ],
  },
  {
    header: "What Is Involved",
    headerColor: "bg-teal-600",
    items: [
      "Comprehensive review of people risk insurances",
      "Analysis of premium, injury and illness trends",
      "Review of risk management approach to injury and illness",
      "Review of approach to employee health and wellbeing",
      "Psychosocial hazard assessment via Everperform Intelligence Engine",
      "Identification of silent risks not visible in claims data",
    ],
  },
  {
    header: "What It Delivers",
    headerColor: "bg-emerald-600",
    items: [
      "Identification of key risks impacting your People Risk Programme",
      "Uncover silent risk factors including named individual psychosocial signals",
      "Development of roadmap to guide improvement areas",
      "Strategies to minimise balance sheet exposures",
      "Improved premium positioning over a 3-year horizon",
      "Legal defensibility documentation for duty-of-care",
    ],
  },
];

const engineCapabilities = [
  {
    icon: Target,
    title: "Named Individual Risk Identification",
    desc: "Unlike anonymous surveys, every response is attributed — enabling targeted, individual-level interventions. Right person, right support, right time.",
  },
  {
    icon: BarChart3,
    title: "Multi-Dimensional Hazard Mapping",
    desc: "17 psychosocial hazard dimensions scored and visualised as heatmaps by department, state, and seniority level.",
  },
  {
    icon: RefreshCw,
    title: "Longitudinal Trend Tracking",
    desc: "Tailored pulse surveys and quarterly assessments create a continuous improvement record, proving programme ROI and tracking risk reduction over time.",
  },
  {
    icon: FileCheck,
    title: "Regulatory Alignment & Legal Defensibility",
    desc: "Aligned to the Code of Practice 2024, with a documented audit trail that provides legal defensibility for duty of care obligations.",
  },
];

const namedVsAnonymous = {
  anonymous: [
    "Aggregation masks individual distress — small number severely affected employees diluted by majority",
    "No targeted intervention possible — every response must be broad and generic",
    "Post-event reporting — annual surveys mean months pass before action",
    "Weak legal defensibility — limited evidence of individual risk identification for insurers and regulators",
  ],
  named: [
    "Individual-level identification — named employees flagged by hazard domain, score, and zero-score distress signals",
    "Proportionate targeted response — right support to right person at right time calibrated to severity",
    "Prevention not post-incident response — welfare intervention before situations escalate to claims",
    "Insurance-grade audit trail — timestamped evidence satisfying duty-of-care, Code of Practice, and insurer requirements",
  ],
};

const dashboardRiskData = [
  { name: "Poor Change Management", score: 65.6, color: "bg-amber-500" },
  { name: "Job Insecurity", score: 67.6, color: "bg-amber-500" },
  { name: "Intrusive Surveillance", score: 72.7, color: "bg-amber-400" },
  { name: "Job Demands", score: 73.4, color: "bg-amber-400" },
  { name: "Low Job Control", score: 73.8, color: "bg-amber-400" },
];

const criticalIndividuals = [
  { name: "Firman", score: 15.8 },
  { name: "Hilton", score: 32.1 },
  { name: "McAlpine", score: 42.8 },
];

const divisionHeatmap = [
  { name: "Quality Assurance", score: 31, level: "At Risk" },
  { name: "Finance & Accounting", score: 35, level: "Elevated" },
  { name: "Supply Chain", score: 41, level: "Elevated" },
  { name: "Operations & Logistics", score: 54, level: "Healthy" },
];

const businessOutcomes = [
  {
    iconBg: "bg-[#1565C0]/10",
    color: "text-[#1565C0]",
    icon: Shield,
    title: "Premium & Balance Sheet Protection",
    desc: "Proactive PSH risk management directly reduces WorkCover claims frequency and severity — improving risk profile with insurers and delivering measurable premium savings over 3-year horizon.",
  },
  {
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    color: "text-emerald-600",
    icon: Users,
    title: "Talent Retention & Reduced Attrition",
    desc: "Everperform hazard data identifies structural factors driving voluntary attrition before people leave. Replacing a single employee can cost 50–200% of their annual salary — prevention pays.",
  },
  {
    iconBg: "bg-amber-100 dark:bg-amber-900/30",
    color: "text-amber-600",
    icon: RefreshCw,
    title: "Future Readiness & Change Resilience",
    desc: "Data-informed change management grounded in real psychosocial hazard signals. Poor change management is consistently the highest-risk hazard and a leading WorkCover driver during transformation.",
  },
  {
    iconBg: "bg-violet-100 dark:bg-violet-900/30",
    color: "text-violet-600",
    icon: Heart,
    title: "Cultural Alignment & Engagement",
    desc: "Structural risk patterns reveal cultural misalignment before it becomes a compliance issue or claims liability. AI identifies whether issues are isolated or systemic.",
  },
  {
    iconBg: "bg-teal-100 dark:bg-teal-900/30",
    color: "text-teal-600",
    icon: TrendingUp,
    title: "Change Management Confidence",
    desc: "Named data identifies precisely where change communication is failing — down to individual and team level. Howden equips leaders to address root causes and prevent absenteeism spikes.",
  },
  {
    iconBg: "bg-indigo-100 dark:bg-indigo-900/30",
    color: "text-indigo-600",
    icon: FileCheck,
    title: "Regulatory Compliance & Legal Defensibility",
    desc: "Timestamped audit-ready evidence of hazard identification, individual outreach, and control implementation satisfying duty of care under the Managing Psychosocial Hazards at Work Code of Practice (2024).",
  },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function PartnersHowden() {
  usePageMeta({
    title: "Howden People Risk Programme | Powered by Everperform",
    description: "Specialist people risk advisory and psychosocial safety programmes powered by AI-driven workforce intelligence.",
    ogTitle: "Howden People Risk × Everperform | People Risk Programme",
    ogDescription: "Specialist people risk advisory and psychosocial safety programmes powered by AI-driven workforce intelligence.",
    noIndex: true,
  });

  return (
    <div className="min-h-screen bg-background dark:bg-slate-950">
      {/* SECTION 1: Co-branded Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/10" data-testid="nav-howden-partner">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img src={logoIcon} alt="Everperform" className="h-6 w-auto" data-testid="img-ep-logo-nav" />
              <span className="text-sm font-semibold text-white tracking-wider uppercase">Everperform</span>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="flex items-center gap-2">
              <img src={howdenLogo} alt="Howden" className="h-8 w-auto" data-testid="img-howden-logo-nav" />
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <Button
              size="sm"
              className="gap-1.5"
              onClick={() => scrollToSection("contact")}
              data-testid="button-nav-request-briefing"
            >
              Request a Briefing <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* SECTION 2: Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" data-testid="section-howden-hero">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end min-h-[520px]">
            <motion.div variants={stagger} initial="hidden" animate="visible">
              <motion.div variants={fadeIn}>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-px bg-sky-400" />
                  <span className="text-[11px] font-bold text-sky-400 uppercase tracking-[0.12em]" data-testid="text-howden-eyebrow">
                    Howden People Risk × Everperform
                  </span>
                </div>
              </motion.div>

              <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6" data-testid="text-howden-hero-headline">
                Take control of your<br />
                <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-teal-400 bg-clip-text text-transparent">
                  people risk.
                </span><br />
                Protect your greatest investment.
              </motion.h1>

              <motion.p variants={fadeIn} className="text-base md:text-lg text-white/65 max-w-[520px] leading-relaxed mb-8" data-testid="text-howden-hero-sub">
                Workforce costs represent up to 70% of total business costs in Australia*. Howden People Risk combines 20+ years of specialist advisory expertise with Everperform's AI-driven intelligence engine to identify, quantify, and manage your people risk — turning reactive insurance spend into proactive workforce strategy.
              </motion.p>

              {/* Hero Cost Callout */}
              <motion.div
                variants={fadeIn}
                className="border-l-4 border-[#1565C0] bg-[#1565C0]/10 backdrop-blur-sm rounded-r-lg p-4 mb-8 max-w-[500px]"
                data-testid="card-hero-cost-callout"
              >
                <div className="flex items-center divide-x divide-white/20">
                  <div className="pr-4 text-center flex-1">
                    <p className="text-2xl md:text-3xl font-bold text-white">70%*</p>
                    <p className="text-[10px] text-white/50 mt-0.5 leading-tight">of total business costs<br />are workforce-related</p>
                  </div>
                  <div className="px-4 text-center flex-1">
                    <p className="text-2xl md:text-3xl font-bold text-white">70%*</p>
                    <p className="text-[10px] text-white/50 mt-0.5 leading-tight">of insurance spend<br />relates to your people</p>
                  </div>
                  <div className="pl-4 text-center flex-1">
                    <p className="text-2xl md:text-3xl font-bold text-white">20yrs</p>
                    <p className="text-[10px] text-white/50 mt-0.5 leading-tight">avg. experience across<br />Howden People Risk team</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeIn} className="flex items-center gap-3">
                <Button
                  size="lg"
                  className="gap-2"
                  onClick={() => scrollToSection("capabilities")}
                  data-testid="button-explore-capabilities"
                >
                  Explore Our Capabilities <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 backdrop-blur-md bg-white/10 text-white border-white/20 hover:bg-white/20"
                  onClick={() => scrollToSection("contact")}
                  data-testid="button-contact-team"
                >
                  Contact the Team
                </Button>
              </motion.div>
            </motion.div>

            {/* Hero Banner + Dashboard Preview */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="rounded-2xl rounded-b-none overflow-hidden">
                <img
                  src={howdenBanner}
                  alt="Howden People Risk team collaboration"
                  className="w-full h-48 object-cover"
                  data-testid="img-howden-hero-banner"
                />
              </div>
              <div className="bg-white/[0.06] backdrop-blur-xl border border-white/[0.12] border-t-0 rounded-b-none p-6" data-testid="card-dashboard-preview">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-sm font-semibold text-white/80">Organisation Risk Dashboard — Live View</p>
                  <Badge className="text-[10px] bg-violet-500/20 text-violet-300 border-violet-500/30 no-default-active-elevate">
                    Powered by Everperform
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                  <div className="bg-white/[0.05] rounded-xl p-3 text-center" data-testid="text-dashboard-sentiment">
                    <p className="text-2xl font-bold text-emerald-400">+53</p>
                    <p className="text-[10px] text-white/50 mt-0.5">Org Sentiment</p>
                  </div>
                  <div className="bg-white/[0.05] rounded-xl p-3 text-center" data-testid="text-dashboard-at-risk">
                    <p className="text-2xl font-bold text-red-400">5</p>
                    <p className="text-[10px] text-white/50 mt-0.5">At Risk Individuals</p>
                  </div>
                  <div className="bg-white/[0.05] rounded-xl p-3 text-center" data-testid="text-dashboard-healthy">
                    <p className="text-2xl font-bold text-emerald-400">110</p>
                    <p className="text-[10px] text-white/50 mt-0.5">Healthy</p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {dashboardRiskData.map((hazard) => (
                    <div key={hazard.name} className="flex items-center gap-3" data-testid={`text-hazard-${hazard.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span className="text-xs text-white/50 w-40 truncate">{hazard.name}</span>
                      <div className="flex-1 h-2 bg-white/[0.08] rounded-full overflow-hidden">
                        <div className={`h-full ${hazard.color} rounded-full`} style={{ width: `${hazard.score}%` }} />
                      </div>
                      <span className="text-xs text-white/40 w-8 text-right">{hazard.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Stats Strip (5 columns) */}
      <section className="bg-slate-900/80 border-y border-white/10" data-testid="section-howden-stats">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-7">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {[
              { value: "70%*", label: "of business costs are workforce-related" },
              { value: "70%*", label: "of insurance spend relates to your people" },
              { value: "20+yrs", label: "average experience across Howden People Risk team" },
              { value: "48hrs", label: "welfare intervention window from named assessment delivery" },
              { value: "3yr", label: "premium improvement horizon from programme review" },
            ].map((stat) => (
              <div key={stat.label} className="text-center" data-testid={`text-howden-stat-${stat.value.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>
                <p className="text-xl md:text-2xl font-bold text-[#42A5F5]">{stat.value}</p>
                <p className="text-[11px] text-white/50 leading-tight mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Howden Capability Suite (6 cards) */}
      <section id="capabilities" className="relative overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900 py-16 md:py-20" data-testid="section-howden-capabilities">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <span className="text-[11px] font-bold text-[#42A5F5] uppercase tracking-[0.12em]">Full Capability Suite</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-3" data-testid="text-capabilities-heading">
              Howden People Risk — These are costs you can control
            </h2>
            <p className="text-base text-white/60 max-w-[700px] leading-relaxed">
              With 20+ years of specialist People Risk experience, Howden delivers end-to-end workforce risk advisory — from workers compensation to psychosocial safety, talent retention, and future readiness.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {capabilityCards.map((card, i) => (
              <motion.div
                key={card.title}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="bg-white/[0.04] border border-white/[0.1] rounded-xl overflow-hidden h-full hover:bg-white/[0.06] transition-colors" data-testid={`card-capability-${i}`}>
                  <div className={`h-1 bg-gradient-to-r ${card.borderColor}`} />
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-white/[0.08] flex items-center justify-center">
                        <card.icon className="h-5 w-5 text-white/70" />
                      </div>
                      {card.epBadge && (
                        <Badge className="text-[9px] bg-violet-500/20 text-violet-300 border-violet-500/30 no-default-active-elevate" data-testid={`badge-ep-powered-${i}`}>
                          Everperform Powered
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-white mb-2" data-testid={`text-capability-title-${i}`}>{card.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed" data-testid={`text-capability-desc-${i}`}>{card.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Programme Health Check Banner */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="border border-[#1565C0]/30 bg-gradient-to-r from-[#1565C0]/10 to-[#1565C0]/5 rounded-xl overflow-hidden"
            data-testid="card-health-check-banner"
          >
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 p-6 md:p-8">
              <div className="lg:col-span-3">
                <h3 className="text-xl font-bold text-white mb-3" data-testid="text-health-check-title">People Risk Programme Health Check</h3>
                <p className="text-sm text-white/60 leading-relaxed mb-5">
                  A regular review of your workforce-related insurance programmes can ensure you are minimising what is typically your largest business cost. Howden's Programme Health Check identifies key risks, uncovers silent risk factors, and develops a roadmap to guide improvement — with strategies to minimise balance sheet exposures.
                </p>
                <div className="flex flex-wrap gap-2">
                  {triggerPills.map((pill) => (
                    <span
                      key={pill}
                      className="text-xs px-3 py-1.5 rounded-full bg-[#1565C0]/15 text-[#42A5F5] border border-[#1565C0]/20"
                      data-testid={`pill-trigger-${pill.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-2 space-y-3">
                <div className="bg-slate-900/80 border border-white/10 rounded-xl p-4" data-testid="card-contact-shehan">
                  <p className="text-sm font-bold text-white">Shehan Peiris</p>
                  <p className="text-xs text-white/50 mb-2">Partner, People Risk</p>
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <Phone className="h-3 w-3" /> 0406 963 909
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/40 mt-1">
                    <Mail className="h-3 w-3" /> shehan.peiris@howdengroup.com
                  </div>
                </div>
                <div className="bg-slate-900/80 border border-white/10 rounded-xl p-4" data-testid="card-contact-jacqui">
                  <p className="text-sm font-bold text-white">Jacqui Milson</p>
                  <p className="text-xs text-white/50 mb-2">Partner, People Risk</p>
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <Phone className="h-3 w-3" /> 0447 151 360
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/40 mt-1">
                    <Mail className="h-3 w-3" /> jacqui.milson@howdengroup.com
                  </div>
                </div>
                <div className="bg-slate-900/80 border border-white/10 rounded-xl p-4" data-testid="card-contact-georgie">
                  <p className="text-sm font-bold text-white">Georgie Ahern</p>
                  <p className="text-xs text-white/50 mb-2">Head of Workers Compensation</p>
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <Phone className="h-3 w-3" /> 0402 838 725
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/40 mt-1">
                    <Mail className="h-3 w-3" /> georgie.ahern@howdengroup.com
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5: People Risk Programme Review (When to Review 3-col) */}
      <section className="bg-slate-900/50 border-y border-white/10 py-16 md:py-20" data-testid="section-howden-review">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white" data-testid="text-review-heading">
              Is it time to review your people risk programme?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviewColumns.map((col, i) => (
              <motion.div
                key={col.header}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-white/[0.04] border border-white/[0.1] rounded-xl overflow-hidden h-full" data-testid={`card-review-col-${i}`}>
                  <div className={`${col.headerColor} px-5 py-3`}>
                    <h3 className="text-sm font-bold text-white">{col.header}</h3>
                  </div>
                  <div className="p-5">
                    <ul className="space-y-3">
                      {col.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm text-white/60 leading-relaxed">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-white/30" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: PSH Programme of Works - 6 Steps */}
      <section id="process" className="bg-slate-900/50 py-16 md:py-20" data-testid="section-howden-journey">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <span className="text-[11px] font-bold text-white/40 uppercase tracking-[0.12em]">Our Programme of Works</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-3" data-testid="text-journey-heading">From Scoping to Sustained Outcomes</h2>
            <p className="text-base text-white/50 max-w-[700px] leading-relaxed">
              A structured, five-stage engagement that combines Howden People Risk advisory expertise with Everperform's real-time intelligence — giving your organisation clarity on where to act and confidence that the work is having impact.
            </p>
          </motion.div>

          <motion.div
            className="relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="hidden md:block absolute top-[52px] left-0 right-0 h-0.5 bg-white/10 z-0" />
            <motion.div
              className="hidden md:block absolute top-[52px] left-0 right-0 h-0.5 bg-gradient-to-r from-[#1565C0] via-violet-600 to-sky-500 z-[1] origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
              {journeySteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: i * 0.4 }}
                >
                  <div className="flex flex-col items-center text-center" data-testid={`card-journey-step-${step.step}`}>
                    <motion.div
                      className={`w-12 h-12 rounded-full ${step.color} text-white text-lg font-bold flex items-center justify-center mb-3`}
                      initial={{ scale: 0.6, opacity: 0.3 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.4, delay: i * 0.4 + 0.2, type: "spring", stiffness: 300, damping: 15 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {step.step}
                    </motion.div>
                    <Badge className={`text-[10px] mb-2 no-default-active-elevate ${step.ownerColor}`}>
                      {step.owner}
                    </Badge>
                    <h3 className="text-sm font-bold text-white mb-1.5">{step.label}</h3>
                    <p className="text-xs text-white/50 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 7: Everperform Intelligence Engine */}
      <section id="intelligence" className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 py-16 md:py-24" data-testid="section-howden-engine">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-violet-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div variants={fadeIn}>
                <span className="text-[11px] font-bold text-violet-400 uppercase tracking-[0.12em]">
                  The Everperform Intelligence Engine
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4 leading-tight" data-testid="text-engine-heading">
                  See risk.<br />Act with certainty.<br />Prove improvement.
                </h2>
                <p className="text-base text-white/60 leading-relaxed mb-8 max-w-[520px]">
                  Everperform's AI-powered platform transforms workforce data into actionable intelligence — giving Howden advisors and your leadership team a transparent, real-time view of psychosocial risk across every division, location, and seniority level.
                </p>
              </motion.div>

              <div className="space-y-5">
                {engineCapabilities.map((cap, i) => (
                  <motion.div key={cap.title} variants={fadeIn} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center shrink-0">
                      <cap.icon className="h-5 w-5 text-violet-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1" data-testid={`text-engine-cap-${i}`}>{cap.title}</h4>
                      <p className="text-xs text-white/50 leading-relaxed">{cap.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
              <div className="bg-white/[0.06] backdrop-blur-xl border border-white/[0.12] rounded-xl p-5" data-testid="card-critical-priority">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-semibold text-red-400">Critical Priority — P1</span>
                  <span className="text-[10px] text-white/30 ml-auto">48hr welfare window</span>
                </div>
                <div className="space-y-3">
                  {criticalIndividuals.map((person) => (
                    <div key={person.name} className="flex items-center justify-between bg-white/[0.04] rounded-lg px-3 py-2" data-testid={`text-critical-${person.name.toLowerCase()}`}>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <span className="text-sm text-white/80">{person.name}</span>
                      </div>
                      <span className="text-sm font-bold text-red-400">{person.score}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/[0.06] backdrop-blur-xl border border-white/[0.12] rounded-xl p-5" data-testid="card-division-heatmap">
                <p className="text-xs font-semibold text-white/60 mb-4">Division Heatmap</p>
                <div className="space-y-2.5">
                  {divisionHeatmap.map((div) => (
                    <div key={div.name} className="flex items-center justify-between">
                      <span className="text-xs text-white/50 w-36 truncate">{div.name}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold ${div.score <= 35 ? 'text-red-400' : div.score <= 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
                          {div.score}
                        </span>
                        <Badge className={`text-[9px] no-default-active-elevate ${div.score <= 35 ? 'bg-red-500/20 text-red-300' : div.score <= 50 ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                          {div.level}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/[0.06] backdrop-blur-xl border border-white/[0.12] rounded-xl p-5" data-testid="card-17-hazards">
                <p className="text-xs font-semibold text-white/60 mb-4">17+ Psychosocial Hazard Categories Assessed</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Change Management", "Job Demands", "Job Control", "Support", "Role Clarity", "Organisational Justice", "Recognition", "Bullying", "Violence", "Harassment", "Remote Work", "Environmental", "Job Insecurity", "Work-Life Balance", "Surveillance", "Emotional Demands", "Trauma Exposure"].map((hazard) => (
                    <span key={hazard} className="text-[10px] px-2 py-1 rounded bg-white/[0.06] text-white/40">{hazard}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 8: Named vs Anonymous Comparison */}
      <section className="bg-slate-900/50 border-y border-white/10 py-16 md:py-20" data-testid="section-howden-comparison">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10 text-center">
            <span className="text-[11px] font-bold text-white/40 uppercase tracking-[0.12em]">Why This Approach Is Different</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2" data-testid="text-comparison-heading">Named Intelligence vs Anonymous Surveys</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1000px] mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl overflow-hidden h-full" data-testid="card-anonymous-survey">
                <div className="h-1 bg-red-500/60" />
                <div className="p-6">
                  <Badge className="mb-5 text-xs bg-red-500/10 text-red-400 border-red-500/20 no-default-active-elevate">Anonymous Survey</Badge>
                  <div className="space-y-4">
                    {namedVsAnonymous.anonymous.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center shrink-0 mt-0.5">
                          <X className="h-3 w-3 text-red-400/60" />
                        </div>
                        <p className="text-sm text-white/50">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="bg-white/[0.03] border border-emerald-500/20 rounded-xl overflow-hidden h-full" data-testid="card-named-intelligence">
                <div className="h-1 bg-emerald-500" />
                <div className="p-6">
                  <Badge className="mb-5 text-xs bg-emerald-500/10 text-emerald-400 border-emerald-500/20 no-default-active-elevate">Everperform Named Assessment</Badge>
                  <div className="space-y-4">
                    {namedVsAnonymous.named.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="h-3 w-3 text-emerald-400" />
                        </div>
                        <p className="text-sm text-white/70">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 9: PSH Assessment Framework + Co-design Banner */}
      <section id="assessment" className="relative overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900 py-16 md:py-20" data-testid="section-howden-assessment">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <span className="text-[11px] font-bold text-violet-400 uppercase tracking-[0.12em]">Assessment Framework</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-3" data-testid="text-assessment-heading">
              Structured, Evidence-Based Assessment
            </h2>
            <p className="text-base text-white/60 max-w-[700px] leading-relaxed">
              Every Everperform assessment follows a validated, repeatable framework — designed to surface both organisational patterns and individual distress signals that traditional approaches miss.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { step: "01", title: "Codesign & Configure", desc: "Howden and Everperform work with your team to tailor hazard dimensions, cohort segmentation, and communication strategy." },
              { step: "02", title: "Deploy & Collect", desc: "Validated assessment deployed across your workforce with named attribution — ensuring individual-level insight from day one." },
              { step: "03", title: "Analyse & Report", desc: "AI engine processes responses into heatmaps, risk registers, priority actions, and board-ready governance reports." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-white/[0.04] border border-white/[0.1] rounded-xl p-6 h-full" data-testid={`card-assessment-step-${i}`}>
                  <span className="text-3xl font-bold text-white/10">{item.step}</span>
                  <h3 className="text-base font-bold text-white mt-2 mb-2">{item.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Co-design Banner */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-violet-500/10 border border-violet-500/20 rounded-xl p-6 md:p-8 text-center"
            data-testid="card-codesign-banner"
          >
            <h3 className="text-lg font-bold text-white mb-2">Every Programme is Co-designed</h3>
            <p className="text-sm text-white/60 max-w-[600px] mx-auto leading-relaxed">
              No two organisations are the same. Howden People Risk and Everperform co-design every assessment programme to align with your workforce demographics, risk profile, industry context, and strategic priorities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 10: Business Outcomes (6 cards) */}
      <section className="bg-slate-900/50 border-y border-white/10 py-16 md:py-20" data-testid="section-howden-outcomes">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <span className="text-[11px] font-bold text-white/40 uppercase tracking-[0.12em]">Business Outcomes</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2" data-testid="text-outcomes-heading">What Clients Achieve</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessOutcomes.map((outcome, i) => (
              <motion.div
                key={outcome.title}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="bg-white/[0.04] border border-white/[0.1] rounded-xl p-6 h-full" data-testid={`card-outcome-${i}`}>
                  <div className={`w-11 h-11 rounded-xl ${outcome.iconBg} flex items-center justify-center mb-4`}>
                    <outcome.icon className={`h-5 w-5 ${outcome.color}`} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2" data-testid={`text-outcome-title-${i}`}>{outcome.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{outcome.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: Team Contacts */}
      <section id="team" className="relative overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900 py-16 md:py-20" data-testid="section-howden-team">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10 text-center">
            <span className="text-[11px] font-bold text-[#42A5F5] uppercase tracking-[0.12em]">Your Howden People Risk Team</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2" data-testid="text-team-heading">Talk to the Experts</h2>
            <p className="text-base text-white/50 mt-3 max-w-[500px] mx-auto">
              20+ years of combined People Risk experience. Specialist advice across workers compensation, psychosocial safety, and workforce strategy.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] mx-auto">
            {[
              {
                name: "Shehan Peiris",
                role: "Partner, People Risk",
                phone: "0406 963 909",
                email: "shehan.peiris@howdengroup.com",
              },
              {
                name: "Jacqui Milson",
                role: "Partner, People Risk",
                phone: "0447 151 360",
                email: "jacqui.milson@howdengroup.com",
              },
              {
                name: "Georgie Ahern",
                role: "Head of Workers Compensation",
                phone: "0402 838 725",
                email: "georgie.ahern@howdengroup.com",
              },
            ].map((person, i) => (
              <motion.div
                key={person.name}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-white/[0.06] border border-white/[0.12] rounded-xl p-6 text-center" data-testid={`card-team-${i}`}>
                  <div className="w-16 h-16 rounded-full bg-[#1565C0]/20 flex items-center justify-center mx-auto mb-4">
                    <Users className="h-7 w-7 text-[#42A5F5]" />
                  </div>
                  <h3 className="text-lg font-bold text-white" data-testid={`text-team-name-${i}`}>{person.name}</h3>
                  <p className="text-sm text-white/50 mb-4">{person.role}</p>
                  <div className="space-y-2">
                    <a href={`tel:${person.phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-2 text-sm text-white/60 hover:text-white transition-colors" data-testid={`link-phone-${i}`}>
                      <Phone className="h-4 w-4" /> {person.phone}
                    </a>
                    <a href={`mailto:${person.email}`} className="flex items-center justify-center gap-2 text-sm text-[#42A5F5] hover:text-[#64B5F6] transition-colors" data-testid={`link-email-${i}`}>
                      <Mail className="h-4 w-4" /> {person.email}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: CTA / Contact */}
      <section
        id="contact"
        className="relative overflow-hidden bg-gradient-to-r from-[#1565C0] via-[#0D47A1] to-indigo-700 py-16 md:py-24"
        data-testid="section-howden-cta"
      >
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-[700px] mx-auto px-6 text-center">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight" data-testid="text-cta-heading">
              Ready to take control of your people risk?
            </h2>
            <p className="text-base text-white/70 leading-relaxed mb-8 max-w-[600px] mx-auto" data-testid="text-cta-desc">
              Talk to the Howden People Risk team today. Whether you need a Programme Health Check, a full Psychosocial Safety assessment, or a longer-term people risk strategy — we can show you how a review today improves your outcomes for the next 3 years.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                size="lg"
                className="gap-2 bg-white text-[#1565C0] hover:bg-white/90"
                onClick={() => window.location.href = "mailto:shehan.peiris@howdengroup.com?subject=Howden%20People%20Risk%20Programme%20Enquiry"}
                data-testid="button-contact-howden"
              >
                Contact Howden People Risk <ArrowRight className="h-4 w-4" />
              </Button>
              <a href="https://www.howdeninsurance.com.au" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 backdrop-blur-md bg-white/10 text-white border-white/20 hover:bg-white/20"
                  data-testid="button-howden-website"
                >
                  howdeninsurance.com.au <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 13: Legal Disclaimer */}
      <section className="bg-slate-900/80 border-t border-white/10 py-8" data-testid="section-howden-disclaimer">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-[11px] text-white/30 leading-relaxed">
            <strong className="text-white/40">Disclaimer:</strong> Statistics relating to workforce costs and insurance spend (70% figures) are general industry indicators sourced from Howden People Risk programme experience and should not be relied upon as specific advice for your organisation. Individual programme outcomes including premium savings, risk reduction metrics, and cost savings will vary based on organisation size, industry, claims history, engagement depth, and programme delivery. Past outcomes do not guarantee future results. Howden Insurance Brokers (Australia) Pty Ltd (ABN 79 644 885 389 | AFSL 539613). Any advice is general in nature and does not take into account your individual objectives, financial situation or needs. Please read all relevant Policy Wordings and Product Disclosure Statements before deciding. Statistics from the Everperform assessment dashboard shown are illustrative of a single assessment example only.
          </p>
        </div>
      </section>

      {/* Footer */}
      <div className="bg-slate-950 py-8 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <img src={logoIcon} alt="Everperform" className="h-5 w-auto opacity-60" data-testid="img-ep-logo-footer" />
                <span className="text-xs text-white/40 font-semibold tracking-wider uppercase">Everperform</span>
              </div>
              <div className="w-px h-4 bg-white/20" />
              <div className="flex items-center gap-2">
                <img src={howdenLogo} alt="Howden" className="h-4 w-auto opacity-60" data-testid="img-howden-logo-footer" />
              </div>
            </div>
            <p className="text-xs text-white/30">
              © Everperform Pty Ltd 2026. All rights reserved. Howden Insurance Brokers (Australia) Pty Ltd | ABN 79 644 885 389 | AFSL 539613
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}