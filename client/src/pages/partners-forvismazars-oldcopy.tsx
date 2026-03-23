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
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import logoIcon from "@assets/image_1770743595788.png";
import fmLogo from "@assets/fm-logo-transparent.png";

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
    owner: "Forvis Mazars Led",
    ownerColor: "bg-[#0057B8]/10 text-[#0057B8]",
    color: "bg-[#0057B8]",
    borderColor: "border-[#0057B8]",
    desc: "Understanding your organisation, culture, strategic context, and current psychosocial challenges.",
    icon: Search,
  },
  {
    step: 2,
    label: "Assess & Measure",
    owner: "Everperform Deployed",
    ownerColor: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
    color: "bg-violet-600",
    borderColor: "border-violet-600",
    desc: "Forvis Mazars and Everperform codesign a tailored pulse programme aligned to your organisational priorities — covering 17 hazard dimensions with named attribution.",
    icon: Layers,
  },
  {
    step: 3,
    label: "Insights & Priority",
    owner: "Joint Analysis",
    ownerColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    color: "bg-emerald-600",
    borderColor: "border-emerald-600",
    desc: "Intelligence Engine surfaces risk heatmaps and individual signals. FM translates into priority action plan.",
    icon: Lightbulb,
  },
  {
    step: 4,
    label: "Programme Delivery",
    owner: "Forvis Mazars Led",
    ownerColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    color: "bg-amber-600",
    borderColor: "border-amber-600",
    desc: "Targeted interventions: leadership development, policy reform, change management, cultural alignment.",
    icon: Rocket,
  },
  {
    step: 5,
    label: "Review & Sustain",
    owner: "Everperform Monitors",
    ownerColor: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
    color: "bg-sky-500",
    borderColor: "border-sky-500",
    desc: "Tailored pulse surveys, quarterly assessments, live dashboard, progress tracking, programme adjustment.",
    icon: RotateCcw,
  },
];

const serviceOfferings = [
  {
    color: "#0057B8",
    iconBg: "bg-[#0057B8]/10",
    iconColor: "text-[#0057B8]",
    icon: Shield,
    category: "People Risk & Compliance",
    title: "Psychosocial Safety Programme",
    desc: "Full psychosocial hazard assessment aligned to the Managing Psychosocial Hazards at Work Code of Practice (2024). Includes risk identification, control recommendations, and compliance documentation.",
    bullets: [
      "Validated assessment across 17 psychosocial hazard dimensions",
      "Named attribution for targeted individual outreach",
      "Risk register with documented audit trail",
      "Board-ready governance reporting",
    ],
    epTag: "17 hazard dimensions · Named attribution · Tailored pulse surveys · Individual risk register",
  },
  {
    color: "#7C3AED",
    iconBg: "bg-violet-100 dark:bg-violet-900/30",
    iconColor: "text-violet-600",
    icon: RefreshCw,
    category: "Change Management",
    title: "Business Transformation Support",
    desc: "Data-driven change management programmes that plan, test, and embed transformation effectiveness across your organisation. Monitor workforce sentiment, track adoption, and evidence cultural shifts.",
    bullets: [
      "Change readiness and adoption tracking across teams",
      "Department-level heatmaps during transitions",
      "Longitudinal trend data to prove programme impact",
      "Leadership coaching informed by real-time data",
    ],
    epTag: "Change readiness tracking · Department heatmaps · Longitudinal trend data",
  },
  {
    color: "#0EA5E9",
    iconBg: "bg-sky-100 dark:bg-sky-900/30",
    iconColor: "text-sky-600",
    icon: Users,
    category: "Culture & Engagement",
    title: "Cultural Alignment & Wellbeing Programme",
    desc: "Deep cultural assessment that goes beyond traditional engagement surveys. Measures organisational justice, support dimensions, and psychosocial protective factors to build healthier cultures.",
    bullets: [
      "Organisational justice scores across teams",
      "Bullying and support dimension analysis",
      "Seniority cohort comparisons",
      "Culture health tracking over time",
    ],
    epTag: "Organisational justice scores · Bullying & support dimensions · Seniority cohort analysis",
  },
  {
    color: "#10B981",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    iconColor: "text-emerald-600",
    icon: TrendingUp,
    category: "Leadership Development",
    title: "Managing Psychosocial Safety for Leaders",
    desc: "Equip leaders with the skills, confidence and tools to support employee wellbeing, prevent psychosocial risks, and create a healthier, more productive workplace.",
    bullets: [
      "3-hour programme for leaders, managers, HR & HSR professionals",
      "Legal obligations and state-specific WHS requirements",
      "Interactive risk identification workshops",
      "Practical action plans for psychosocial risk mitigation",
    ],
    epTag: "Real-time data feeds programme content · Executive leadership hazard profiles inform coaching",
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

const statePerformance = [
  { name: "SA", score: 44, level: "Elevated" },
  { name: "NSW", score: 48, level: "Elevated" },
  { name: "QLD", score: 52, level: "Healthy" },
  { name: "VIC", score: 56, level: "Healthy" },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function PartnersForvisMazars() {
  usePageMeta({
    title: "Forvis Mazars People Risk Programme | Powered by Everperform",
    description: "Expert-led psychosocial safety programmes powered by AI-driven workforce intelligence.",
    ogTitle: "Forvis Mazars × Everperform | People Risk Programme",
    ogDescription: "Expert-led psychosocial safety programmes powered by AI-driven workforce intelligence.",
    noIndex: true,
  });

  return (
    <div className="min-h-screen bg-background dark:bg-slate-950">
      {/* SECTION 1: Co-branded Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-border" data-testid="nav-fm-partner">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img src={fmLogo} alt="Forvis Mazars" className="h-7 w-auto" data-testid="img-fm-logo" />
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="flex items-center gap-2">
              <img src={logoIcon} alt="Everperform" className="h-6 w-auto" data-testid="img-ep-logo-nav" />
              <span className="text-sm font-semibold text-foreground tracking-wider uppercase">Everperform</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <Badge variant="outline" className="text-xs no-default-active-elevate" data-testid="badge-programme-name">
              People Risk & Psychosocial Safety Programme
            </Badge>
            <Button
              size="sm"
              className="gap-1.5"
              onClick={() => scrollToSection("cta-section")}
              data-testid="button-nav-request-briefing"
            >
              Request a Briefing <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* SECTION 2: Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900" data-testid="section-fm-hero">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end min-h-[480px]">
            <motion.div variants={stagger} initial="hidden" animate="visible">
              <motion.div variants={fadeIn}>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-px bg-sky-400" />
                  <span className="text-[11px] font-bold text-sky-400 uppercase tracking-[0.12em]" data-testid="text-fm-eyebrow">
                    Forvis Mazars × Everperform
                  </span>
                </div>
              </motion.div>

              <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6" data-testid="text-fm-hero-headline">
                Your trusted HR partners.<br />
                <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                  Certainty and action
                </span><br />
                through transparent intelligence.
              </motion.h1>

              <motion.p variants={fadeIn} className="text-base md:text-lg text-white/65 max-w-[520px] leading-relaxed mb-8" data-testid="text-fm-hero-sub">
                Forvis Mazars brings deep HR advisory expertise in psychosocial safety, cultural transformation, and change management. Everperform provides the AI-driven intelligence engine that pinpoints risk, quantifies impact, and tracks improvement — turning your engagement programme into a data-driven business investment.
              </motion.p>

              <motion.div variants={fadeIn} className="flex items-center gap-3">
                <Button
                  size="lg"
                  className="gap-2"
                  onClick={() => scrollToSection("journey-section")}
                  data-testid="button-explore-approach"
                >
                  Explore Our Approach <ArrowRight className="h-4 w-4" />
                </Button>
                <Link href="/demo">
                  <Button size="lg" variant="outline" className="gap-2 backdrop-blur-md bg-white/10" data-testid="button-see-demo">
                    See Platform Demo
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Hero Dashboard Preview */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="bg-white/[0.06] backdrop-blur-xl border border-white/[0.12] rounded-2xl rounded-b-none p-6" data-testid="card-dashboard-preview">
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
                  <div className="bg-white/[0.05] rounded-xl p-3 text-center" data-testid="text-dashboard-elevated">
                    <p className="text-2xl font-bold text-amber-400">27</p>
                    <p className="text-[10px] text-white/50 mt-0.5">Elevated Risk</p>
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

      {/* SECTION 3: Partner Stats Strip */}
      <section className="bg-slate-50 dark:bg-slate-900/50 border-b border-border" data-testid="section-fm-stats">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-7">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider shrink-0">Proven Impact</span>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8 flex-1">
              {[
                { value: "28%", label: "Reduction in risk indicators" },
                { value: "$681K+", label: "Estimated cost savings" },
                { value: "16.5×", label: "Average ROI" },
                { value: "75%", label: "Survey participation rate" },
                { value: "48hrs", label: "Survey close to outreach" },
              ].map((stat) => (
                <div key={stat.label} className="text-center md:text-left" data-testid={`text-fm-stat-${stat.value.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>
                  <p className="text-xl md:text-2xl font-bold text-[#0057B8] dark:text-sky-400">{stat.value}</p>
                  <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Engagement Journey (5-Step) */}
      <section id="journey-section" className="py-16 md:py-20" data-testid="section-fm-journey">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-testid="text-journey-tag">Our Programme of Works</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3" data-testid="text-journey-heading">From Scoping to Sustained Outcomes</h2>
            <p className="text-base text-muted-foreground max-w-[700px] leading-relaxed" data-testid="text-journey-desc">
              A structured, five-stage engagement that combines Forvis Mazars advisory expertise with Everperform's real-time intelligence — giving your organisation clarity on where to act and confidence that the work is having impact.
            </p>
          </motion.div>

          <motion.div
            className="relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="hidden md:block absolute top-[52px] left-0 right-0 h-0.5 bg-border z-0" />
            <motion.div
              className="hidden md:block absolute top-[52px] left-0 right-0 h-0.5 bg-gradient-to-r from-[#0057B8] via-violet-600 to-sky-500 z-[1] origin-left"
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
                      style={{ boxShadow: "0 0 0 0 transparent" }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {step.step}
                    </motion.div>
                    <Badge className={`text-[10px] mb-2 no-default-active-elevate ${step.ownerColor}`}>
                      {step.owner}
                    </Badge>
                    <h3 className="text-sm font-bold text-foreground mb-1.5" data-testid={`text-journey-step-${step.step}`}>{step.label}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed" data-testid={`text-journey-desc-${step.step}`}>{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5: Service Offerings (2×2 Cards) */}
      <section className="py-16 md:py-20 bg-slate-50 dark:bg-slate-900/50" data-testid="section-fm-offerings">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Forvis Mazars Service Offerings</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2" data-testid="text-offerings-heading">Advisory Programmes — Informed by Real Data</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {serviceOfferings.map((offering, i) => (
              <motion.div
                key={offering.title}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 border border-border h-full relative" data-testid={`card-offering-${i}`}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${offering.iconBg} flex items-center justify-center shrink-0`}>
                      <offering.icon className={`h-6 w-6 ${offering.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: offering.color }} data-testid={`text-offering-category-${i}`}>{offering.category}</p>
                      <h3 className="text-lg font-bold text-foreground" data-testid={`text-offering-title-${i}`}>{offering.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4" data-testid={`text-offering-desc-${i}`}>{offering.desc}</p>
                  <ul className="space-y-2 mb-4">
                    {offering.bullets.map((bullet, bi) => (
                      <li key={bullet} className="flex items-start gap-2 text-sm text-muted-foreground" data-testid={`text-offering-bullet-${i}-${bi}`}>
                        <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" style={{ color: offering.color }} />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <div className="bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800/40 rounded-lg px-3 py-2 flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 mt-1.5 shrink-0" />
                    <p className="text-[11px] text-violet-700 dark:text-violet-300 leading-tight">{offering.epTag}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Everperform Intelligence Engine */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 py-16 md:py-24" data-testid="section-fm-engine">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-violet-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div variants={fadeIn}>
                <span className="text-[11px] font-bold text-violet-400 uppercase tracking-[0.12em]" data-testid="text-engine-label">
                  The Everperform Intelligence Engine
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4 leading-tight" data-testid="text-engine-heading">
                  See risk.<br />Act with certainty.<br />Prove improvement.
                </h2>
                <p className="text-base text-white/60 leading-relaxed mb-8 max-w-[520px]" data-testid="text-engine-desc-main">
                  Everperform's AI-powered platform transforms workforce data into actionable intelligence — giving Forvis Mazars advisors and your leadership team a transparent, real-time view of psychosocial risk across every division, location, and seniority level.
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
                      <p className="text-xs text-white/50 leading-relaxed" data-testid={`text-engine-desc-${i}`}>{cap.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right: Data preview cards */}
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
              {/* Critical Priority Card */}
              <div className="bg-white/[0.06] backdrop-blur-xl border border-white/[0.12] rounded-xl p-5" data-testid="card-critical-priority">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-semibold text-red-400">Critical Priority — P1</span>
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

              {/* Division Heatmap Card */}
              <div className="bg-white/[0.06] backdrop-blur-xl border border-white/[0.12] rounded-xl p-5" data-testid="card-division-heatmap">
                <p className="text-xs font-semibold text-white/60 mb-4">Division Heatmap</p>
                <div className="space-y-2.5">
                  {divisionHeatmap.map((div) => (
                    <div key={div.name} className="flex items-center justify-between" data-testid={`text-division-${div.name.toLowerCase().replace(/\s+/g, '-')}`}>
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

              {/* State Performance Card */}
              <div className="bg-white/[0.06] backdrop-blur-xl border border-white/[0.12] rounded-xl p-5" data-testid="card-state-performance">
                <p className="text-xs font-semibold text-white/60 mb-4">State Performance</p>
                <div className="space-y-2.5">
                  {statePerformance.map((state) => (
                    <div key={state.name} className="flex items-center justify-between" data-testid={`text-state-${state.name.toLowerCase()}`}>
                      <span className="text-xs text-white/50">{state.name}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold ${state.score < 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
                          {state.score}
                        </span>
                        <Badge className={`text-[9px] no-default-active-elevate ${state.score < 50 ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                          {state.level}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Business Outcomes */}
      <section className="py-16 md:py-20" data-testid="section-fm-outcomes">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Business Outcomes</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2" data-testid="text-outcomes-heading">What Clients Achieve</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                icon: TrendingUp,
                value: "28%",
                label: "Risk Reduction",
                desc: "Measurable decrease in psychosocial risk indicators within 12 months",
                color: "text-[#0057B8]",
                iconBg: "bg-[#0057B8]/10",
              },
              {
                icon: Zap,
                value: "$681K",
                label: "Cost Avoidance",
                desc: "Estimated savings from reduced WorkCover claims, absenteeism, turnover",
                color: "text-[#0057B8]",
                iconBg: "bg-[#0057B8]/10",
              },
              {
                icon: Shield,
                value: "100%",
                label: "Compliance Confidence",
                desc: "Documented audit trail meets duty of care under WHS legislation",
                color: "text-[#0057B8]",
                iconBg: "bg-[#0057B8]/10",
              },
              {
                icon: Target,
                value: "16.5×",
                label: "Return on Investment",
                desc: "Average ROI across productivity, performance, and risk avoidance",
                color: "text-[#0057B8]",
                iconBg: "bg-[#0057B8]/10",
              },
            ].map((outcome, i) => (
              <motion.div
                key={outcome.label}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 border border-border text-center h-full" data-testid={`card-outcome-${i}`}>
                  <div className={`w-12 h-12 rounded-xl ${outcome.iconBg} flex items-center justify-center mx-auto mb-4`}>
                    <outcome.icon className={`h-6 w-6 ${outcome.color}`} />
                  </div>
                  <p className={`text-3xl font-bold ${outcome.color} mb-1`} data-testid={`text-outcome-value-${i}`}>{outcome.value}</p>
                  <p className="text-sm font-semibold text-foreground mb-2" data-testid={`text-outcome-label-${i}`}>{outcome.label}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed" data-testid={`text-outcome-desc-${i}`}>{outcome.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Named vs Anonymous Comparison */}
      <section className="py-16 md:py-20 bg-slate-50 dark:bg-slate-900/50" data-testid="section-fm-comparison">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10 text-center">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Why This Approach Is Different</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2" data-testid="text-comparison-heading">Named Intelligence vs Anonymous Surveys</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1000px] mx-auto">
            {/* Anonymous Survey Card */}
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Card className="p-6 border border-border bg-slate-100 dark:bg-slate-800/50 h-full" data-testid="card-anonymous-survey">
                <Badge variant="outline" className="mb-5 text-xs no-default-active-elevate">Traditional Anonymous Survey</Badge>
                <div className="space-y-4">
                  {[
                    "Group averages dilute individual distress",
                    "No targeting — generic organisation-wide programmes",
                    "Months from data to action",
                    "No manager accountability",
                    "Weak legal defensibility",
                  ].map((item, index) => (
                    <div key={item} className="flex items-start gap-3" data-testid={`text-anon-item-${index}`}>
                      <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5">
                        <X className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Named Intelligence Card */}
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-xl p-6 border border-violet-500/20 h-full" data-testid="card-named-intelligence">
                <Badge className="mb-5 text-xs bg-violet-500/20 text-violet-300 border-violet-500/30 no-default-active-elevate">Everperform Named Intelligence</Badge>
                <div className="space-y-4">
                  {[
                    "Individual risk signals enable direct action for optimal support and mitigation",
                    "Right person, right support, right time",
                    "Hours from survey close to individual welfare outreach",
                    "Managers know which team members need support",
                    "Full documented audit trail ready for regulatory/legal scrutiny",
                  ].map((item, index) => (
                    <div key={item} className="flex items-start gap-3" data-testid={`text-named-item-${index}`}>
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3 w-3 text-emerald-400" />
                      </div>
                      <p className="text-sm text-white/80">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 9: CTA */}
      <section
        id="cta-section"
        className="relative overflow-hidden bg-gradient-to-r from-[#0057B8] via-[#1A1A6E] to-violet-700 py-16 md:py-24"
        data-testid="section-fm-cta"
      >
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-[700px] mx-auto px-6 text-center">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight" data-testid="text-cta-heading">
              Ready to see what's really happening in your organisation?
            </h2>
            <p className="text-base text-white/70 leading-relaxed mb-8 max-w-[550px] mx-auto" data-testid="text-cta-desc">
              A Forvis Mazars scoping conversation takes 60 minutes. We'll show you how the Everperform platform would map to your organisation and what a programme of works would look like.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                size="lg"
                className="gap-2"
                onClick={() => window.location.href = "mailto:sales@everperform.com?subject=Forvis%20Mazars%20Scoping%20Conversation"}
                data-testid="button-request-scoping"
              >
                Request a Scoping Conversation <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 backdrop-blur-md bg-white/10"
                data-testid="button-download-overview"
              >
                Download Programme Overview
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <div className="bg-slate-950 py-8 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <img src={fmLogo} alt="Forvis Mazars" className="h-5 w-auto opacity-60" data-testid="img-fm-logo-footer" />
              </div>
              <div className="w-px h-4 bg-white/20" />
              <div className="flex items-center gap-2">
                <img src={logoIcon} alt="Everperform" className="h-4 w-auto opacity-60" data-testid="img-ep-logo-footer" />
                <span className="text-xs text-white/40 font-semibold tracking-wider uppercase">Everperform</span>
              </div>
            </div>
            <p className="text-xs text-white/30">
              © Everperform Pty Ltd 2026. All rights reserved. Confidential — for Forvis Mazars client use only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}