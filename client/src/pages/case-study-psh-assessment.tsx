import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  ArrowRight,
  Shield,
  Target,
  Building2,
  AlertTriangle,
  CheckCircle2,
  Zap,
  ClipboardCheck,
  RefreshCw,
  BarChart3,
  Users,
  Handshake,
  ChevronRight,
  X,
  Check,
  Quote,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { useRef } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const impactStats = [
  { value: "75%", label: "Response rate across all 5 state locations", color: "text-violet-600 dark:text-violet-400" },
  { value: "32", label: "Individuals identified at elevated or at-risk level", color: "text-red-500" },
  { value: "16", label: "Psychosocial hazard dimensions assessed", color: "text-sky-600 dark:text-sky-400" },
  { value: "P1", label: "Prioritised actions within 48 hours of delivery", color: "text-emerald-600 dark:text-emerald-400" },
];

const challengeCards = [
  {
    icon: AlertTriangle,
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    iconColor: "text-emerald-600",
    title: "Compliance obligation",
    desc: "Growing regulatory requirements under SafeWork Australia and ComCare demanded a structured, defensible assessment aligned to the 17 recognised psychosocial hazard categories.",
  },
  {
    icon: Target,
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-blue-600",
    title: "Actionable intelligence",
    desc: "Traditional anonymous surveys couldn't identify who was at risk or where. The organisation needed individual-level data to enable targeted, not generic, intervention.",
  },
  {
    icon: Building2,
    iconBg: "bg-violet-100 dark:bg-violet-900/30",
    iconColor: "text-violet-600",
    title: "Multi-site complexity",
    desc: "With operations spanning VIC, QLD, NSW, SA and WA — each with different risk profiles — the assessment needed to surface state-level and division-level variation, not just averages.",
  },
];

const timelineSteps = [
  {
    step: 1,
    label: "Deploy",
    title: "Organisation-wide survey deployment",
    desc: "39 validated questions across 16 psychosocial hazard dimensions, delivered by email and SMS to all 189 employees. Scored on a 0–100 scale, aligned to the Job Demands–Resources (JDR) model and SafeWork Australia hazard categories.",
    dotColor: "bg-violet-600",
    ringColor: "ring-violet-200 dark:ring-violet-800",
  },
  {
    step: 2,
    label: "Identify",
    title: "Real-time risk scoring at every level",
    desc: "Individual, division, location and seniority-level scores generated automatically. Named-response methodology enabled identification of 5 critical-tier individuals requiring immediate welfare outreach — invisible in any anonymous survey.",
    dotColor: "bg-emerald-600",
    ringColor: "ring-emerald-200 dark:ring-emerald-800",
  },
  {
    step: 3,
    label: "Prioritise",
    title: "Tiered hazard criticality framework",
    desc: "Hazards classified by harm type, latency and severity — distinguishing acute Tier 1 risks (bullying, trauma) from cumulative Tier 2 risks (change management, job demands) and amplifying Tier 3 factors. Priority actions assigned P1–P4 with named owners and 48-hour timelines.",
    dotColor: "bg-violet-500",
    ringColor: "ring-violet-200 dark:ring-violet-800",
  },
  {
    step: 4,
    label: "Act",
    title: "Structured action plans, not just findings",
    desc: "Division-by-division and location-by-location action plans, individual-level P1 welfare registers, and a human capital risk analysis for senior managers and executives — translating data into decisions, not recommendations to further investigate.",
    dotColor: "bg-amber-500",
    ringColor: "ring-amber-200 dark:ring-amber-800",
  },
];

const hazardFindings = [
  { score: 65.6, name: "Poor Change Management", detail: "39% of responses at critical level (≤50)", risk: "At Risk", riskColor: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400", scoreColor: "text-red-500" },
  { score: 67.2, name: "Job Insecurity", detail: "34% of responses at critical level", risk: "At Risk", riskColor: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400", scoreColor: "text-red-500" },
  { score: 72.7, name: "Intrusive Surveillance", detail: "28% of responses flagged", risk: "Elevated", riskColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", scoreColor: "text-amber-500" },
  { score: 73.4, name: "High Job Demands", detail: "26% of responses at critical level", risk: "Elevated", riskColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", scoreColor: "text-amber-500" },
  { score: 73.5, name: "Remote / Isolated Work", detail: "32% of applicable respondents flagged", risk: "Elevated", riskColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", scoreColor: "text-amber-500" },
  { score: 73.8, name: "Low Job Control", detail: "25% of responses at critical level", risk: "Elevated", riskColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", scoreColor: "text-amber-500" },
  { score: 74.7, name: "Bullying", detail: "29% flagged; Tier 1 signal at executive level", risk: "Elevated", riskColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", scoreColor: "text-amber-500" },
  { score: 75.6, name: "Poor Organisational Justice", detail: "23% of responses flagged", risk: "Elevated", riskColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", scoreColor: "text-amber-500" },
];

const comparisonRows = [
  {
    dimension: "Organisational average score",
    anonymous: "+53 net sentiment (low exposure) — appears reassuring",
    named: "+53 with division, state, seniority and individual breakdowns that reveal critical variation beneath the average",
  },
  {
    dimension: "Bullying risk",
    anonymous: "74.7 average — appears moderate; no action trigger",
    named: "29% flagged; Tier 1 signal at executive level with specific team concentration identified — immediate escalation required",
  },
  {
    dimension: "Critical-tier individuals",
    anonymous: "Not visible — group data only",
    named: "5 individuals at critical tier (mean score <45) identified by name, enabling welfare outreach within 48 hours",
  },
  {
    dimension: "People & Culture division risk",
    anonymous: "Division average suggests elevated concern",
    named: "Job insecurity score of 25 — critical level — in the team responsible for managing employee welfare. A structural risk requiring executive escalation",
  },
  {
    dimension: "Zero-score distress signals",
    anonymous: "Averaged away; invisible at group level",
    named: "Individual zero scores on Tier 1 hazards (bullying, trauma, harassment) documented by name for immediate investigation",
  },
];

const advantageCards = [
  {
    icon: Zap,
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-blue-600",
    title: "Swift deployment",
    desc: "Full organisation assessed in a single cycle via email and SMS. No setup complexity, no lengthy procurement. Results available in real time from the Everperform platform.",
  },
  {
    icon: Target,
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    iconColor: "text-emerald-600",
    title: "Targeted precision",
    desc: "Individual, division, location and seniority breakdowns enable the consulting partner to recommend targeted intervention — not generic programmes that miss the populations most in need.",
  },
  {
    icon: ClipboardCheck,
    iconBg: "bg-violet-100 dark:bg-violet-900/30",
    iconColor: "text-violet-600",
    title: "Compliance-ready output",
    desc: "Every finding maps to the Managing Psychosocial Hazards at Work Code of Practice (2024). The report is structured to support regulatory submissions, insurance reporting, and board-level governance.",
  },
  {
    icon: RefreshCw,
    iconBg: "bg-amber-100 dark:bg-amber-900/30",
    iconColor: "text-amber-600",
    title: "Ongoing management",
    desc: "The assessment is a baseline, not a one-time event. The Everperform platform enables quarterly pulse tracking, progress measurement, and continuous compliance.",
  },
  {
    icon: BarChart3,
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    iconColor: "text-emerald-600",
    title: "Data-driven decisions",
    desc: "Priority tiers, human capital risk analysis, and named action registers give leadership and consulting partners the confidence to act decisively.",
  },
  {
    icon: Handshake,
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-blue-600",
    title: "Partner-led delivery",
    desc: "The consulting partner retains full ownership of the client relationship and the implementation strategy. Everperform provides the data infrastructure; the partner provides the expertise.",
  },
];

export default function CaseStudyPSHAssessment() {
  usePageMeta({
    title: "PSH Assessment Case Study — From Risk Exposure to Targeted Action | Everperform",
    description: "How a consulting partner used Everperform to deliver a complete psychosocial safety assessment for a 189-employee Australian manufacturer, producing individual-level insights in weeks.",
    ogTitle: "Case Study: From Risk Exposure to Targeted Action in Weeks | Everperform",
    ogDescription: "189 employees, 5 states, 16 hazard dimensions — see how named-response methodology transforms psychosocial safety assessments.",
    noIndex: true,
  });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Breadcrumb */}
      <div className="border-b border-border bg-background sticky top-16 z-40" data-testid="nav-breadcrumb">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-3 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/case-studies" className="hover:text-foreground transition-colors" data-testid="link-breadcrumb-cs">Case Studies</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium">Australian Product Design & Manufacturing Company</span>
        </div>
      </div>

      {/* Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 pt-16 pb-12 md:pt-24 md:pb-16" data-testid="section-cs-hero">
        <div className="absolute inset-0">
          <motion.div style={{ y: heroY }} className="absolute top-20 right-1/4 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-[900px] mx-auto px-6 md:px-12">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeIn}>
              <span className="text-[11px] font-bold text-violet-400 uppercase tracking-[0.14em]" data-testid="text-cs-hero-eyebrow">
                Consulting Partner Case Study · Psychosocial Safety
              </span>
            </motion.div>

            <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] mt-5 mb-6" data-testid="text-cs-hero-heading">
              From risk exposure to<br />
              <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                targeted action in weeks.
              </span>
            </motion.h1>

            <motion.p variants={fadeIn} className="text-base md:text-lg text-white/60 max-w-[700px] leading-relaxed mb-8" data-testid="text-cs-hero-sub">
              How a trusted consulting partner used Everperform to deliver a complete, organisation-wide psychosocial safety assessment for an Australian household-name product design, manufacturing and distribution company — producing individual-level insights, prioritised action plans, and a compliance-ready roadmap in a single assessment cycle.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-wrap gap-2">
              <Badge className="bg-blue-500/10 text-blue-300 border-blue-500/20 no-default-active-elevate">189 Employees · 5 States</Badge>
              <Badge className="bg-emerald-500/10 text-emerald-300 border-emerald-500/20 no-default-active-elevate">SafeWork Australia Aligned</Badge>
              <Badge className="bg-violet-500/10 text-violet-300 border-violet-500/20 no-default-active-elevate">Named-Response Methodology</Badge>
              <Badge className="bg-blue-500/10 text-blue-300 border-blue-500/20 no-default-active-elevate">16 Hazard Dimensions</Badge>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats Bar */}
      <section className="border-b border-border" data-testid="section-cs-impact">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {impactStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="px-6 md:px-10 py-8 md:py-10 border-r border-border last:border-r-0"
                data-testid={`text-impact-stat-${i}`}
              >
                <p className={`text-3xl md:text-4xl font-bold ${stat.color} mb-1`}>{stat.value}</p>
                <p className="text-sm text-muted-foreground leading-snug">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="py-16 md:py-24" data-testid="section-cs-challenge">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-challenge-heading">The challenge</h2>
            <p className="text-base text-muted-foreground max-w-[680px] leading-relaxed">
              A national product design, manufacturing and distribution organisation with nearly 200 employees across five states needed to fulfil its obligations under the <em>Managing Psychosocial Hazards at Work Code of Practice (2024)</em>. Leadership needed more than a compliance tick-box — they needed to understand exactly where risk sat, at the individual and team level, and what to do about it immediately.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {challengeCards.map((card, i) => (
              <motion.div
                key={card.title}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 h-full border border-border" data-testid={`card-challenge-${i}`}>
                  <div className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center mb-4`}>
                    <card.icon className={`h-5 w-5 ${card.iconColor}`} />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Approach - Timeline */}
      <section className="py-16 md:py-24 bg-muted/30" data-testid="section-cs-approach">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-approach-heading">The approach</h2>
            <p className="text-base text-muted-foreground max-w-[680px] leading-relaxed">
              The consulting partner deployed the Everperform Wellness & Safety Pulse across the full organisation via email and SMS. Within a single assessment cycle, the platform produced a complete picture of psychosocial risk — from organisational averages down to named individual signals.
            </p>
          </motion.div>

          <div className="relative pl-8 md:pl-10">
            <div className="absolute left-3 md:left-4 top-2 bottom-0 w-0.5 bg-border" />

            <div className="space-y-10">
              {timelineSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  className="relative"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  data-testid={`card-timeline-step-${step.step}`}
                >
                  <div className={`absolute -left-8 md:-left-10 top-1 w-4 h-4 rounded-full ${step.dotColor} ring-4 ${step.ringColor}`} />
                  <div className="ml-2">
                    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.1em]">
                      Step {step.step} — {step.label}
                    </span>
                    <h3 className="text-lg font-bold text-foreground mt-1 mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-[620px]">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Proof of Impact */}
      <section className="py-16 md:py-24" data-testid="section-cs-proof">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-proof-heading">Proof of impact</h2>
            <p className="text-base text-muted-foreground max-w-[680px] leading-relaxed">
              The assessment produced organisation-wide and location-specific findings that enabled the consulting partner to deliver precise, immediate, and long-term value across compliance, wellbeing, and performance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Card className="p-6 md:p-8 h-full border border-border" data-testid="card-proof-compliance">
                <Badge className="mb-5 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 no-default-active-elevate">
                  <Shield className="h-3 w-3 mr-1" /> Compliance & Safety
                </Badge>
                <p className="text-xs text-muted-foreground mb-5">Australian household-name manufacturer · 189 employees · 5 states</p>
                <div className="space-y-3">
                  {[
                    "Full alignment with Managing Psychosocial Hazards at Work Code of Practice (2024)",
                    "5 critical-tier individuals identified requiring immediate (48-hour) welfare intervention",
                    "32 at-risk or elevated individuals documented in a complete, named welfare register",
                    "Zero-score signals surfaced for targeted Tier 1 hazard follow-up across operations",
                  ].map((item, j) => (
                    <div key={j} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3 w-3 text-emerald-600" />
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <Card className="p-6 md:p-8 h-full border border-border" data-testid="card-proof-insights">
                <Badge className="mb-5 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 no-default-active-elevate">
                  <BarChart3 className="h-3 w-3 mr-1" /> Insights & Action
                </Badge>
                <p className="text-xs text-muted-foreground mb-5">Complete organisational view in a single assessment cycle</p>
                <div className="space-y-3">
                  {[
                    "Net sentiment score of +53 — Low Exposure benchmark — with meaningful division-level variation surfaced beneath it",
                    "WA identified as highest-performing location (score: 89.4), used as internal best-practice benchmark",
                    "Division, state, seniority and individual action plans with P1–P4 priority tiers and named owners",
                    "Human capital risk assessment for senior managers and executives, including commercial and succession implications",
                  ].map((item, j) => (
                    <div key={j} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3 w-3 text-blue-600" />
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Hazard Findings */}
      <section className="py-16 md:py-24 bg-muted/30" data-testid="section-cs-hazards">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-hazards-heading">Key hazard findings</h2>
            <p className="text-base text-muted-foreground max-w-[680px] leading-relaxed">
              Eight priority hazards were identified from 16 dimensions assessed. Poor change management emerged as the top organisational risk, with 39% of individual responses at critical levels — a finding invisible to any anonymous survey instrument.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hazardFindings.map((hazard, i) => (
              <motion.div
                key={hazard.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="p-4 md:p-5 flex items-center gap-4 border border-border" data-testid={`card-hazard-${i}`}>
                  <span className={`text-2xl font-bold ${hazard.scoreColor} min-w-[52px] text-center tabular-nums`}>
                    {hazard.score}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-foreground">{hazard.name}</h4>
                    <p className="text-xs text-muted-foreground">{hazard.detail}</p>
                  </div>
                  <Badge className={`text-[11px] shrink-0 no-default-active-elevate ${hazard.riskColor}`}>
                    {hazard.risk}
                  </Badge>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Quote Block */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-10 bg-gradient-to-r from-violet-50 via-indigo-50 to-sky-50 dark:from-violet-950/20 dark:via-indigo-950/20 dark:to-sky-950/20 border-l-4 border-violet-500 rounded-r-xl p-8"
            data-testid="card-quote"
          >
            <div className="flex gap-4">
              <Quote className="h-8 w-8 text-violet-400 shrink-0 mt-1" />
              <div>
                <p className="text-base md:text-lg text-foreground/80 italic leading-relaxed mb-4">
                  "The data reveals a workforce that is, in large parts, doing well. It also reveals specific individuals, teams, and divisions where the risk of psychological harm is elevated and, in some cases, critical. The organisation now has both the knowledge and the obligation to act."
                </p>
                <p className="text-sm font-semibold text-violet-600 dark:text-violet-400">
                  — Assessment Report, Everperform Consulting Partner Engagement
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Named-Response Changes Everything */}
      <section className="py-16 md:py-24" data-testid="section-cs-comparison">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-comparison-heading">Why named-response changes everything</h2>
            <p className="text-base text-muted-foreground max-w-[680px] leading-relaxed">
              Anonymous surveys have been the industry default for decades. But anonymity has a cost: it trades actionability for perceived candour. Here's what this assessment could — and couldn't — have found with a traditional approach.
            </p>
          </motion.div>

          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden border border-border" data-testid="card-comparison-table">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted/50">
                      <th className="text-left px-5 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-border w-[200px]">Assessment dimension</th>
                      <th className="text-left px-5 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-border">
                        <span className="flex items-center gap-1.5">
                          <X className="h-3 w-3 text-red-400" /> Anonymous survey result
                        </span>
                      </th>
                      <th className="text-left px-5 py-4 text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider border-b border-border">
                        <span className="flex items-center gap-1.5">
                          <Check className="h-3 w-3" /> Everperform named-response
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row, i) => (
                      <tr key={i} className="border-b border-border last:border-b-0" data-testid={`row-comparison-${i}`}>
                        <td className="px-5 py-4 text-sm font-medium text-foreground align-top">{row.dimension}</td>
                        <td className="px-5 py-4 text-sm text-muted-foreground align-top leading-relaxed">{row.anonymous}</td>
                        <td className="px-5 py-4 text-sm text-emerald-700 dark:text-emerald-400 font-medium align-top leading-relaxed">{row.named}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* The Consulting Partner Advantage */}
      <section className="py-16 md:py-24 bg-muted/30" data-testid="section-cs-advantage">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-advantage-heading">The consulting partner advantage</h2>
            <p className="text-base text-muted-foreground max-w-[680px] leading-relaxed">
              This outcome is a model for what trusted consulting partners can deliver when they combine their organisational expertise with Everperform's data infrastructure. The platform does not replace the consultant — it amplifies them.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {advantageCards.map((card, i) => (
              <motion.div
                key={card.title}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="p-6 h-full border border-border" data-testid={`card-advantage-${i}`}>
                  <div className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center mb-4`}>
                    <card.icon className={`h-5 w-5 ${card.iconColor}`} />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-600 py-16 md:py-24" data-testid="section-cs-cta">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-[700px] mx-auto px-6 text-center">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-testid="text-cta-heading">
              Deliver this for your clients.
            </h2>
            <p className="text-base text-white/70 leading-relaxed mb-8 max-w-[520px] mx-auto">
              Become an Everperform consulting partner and bring individual-level psychosocial safety intelligence to every engagement.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/demo">
                <Button size="lg" className="gap-2 bg-white text-violet-700" data-testid="button-cta-demo">
                  Get a Demo <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/partners">
                <Button size="lg" variant="outline" className="gap-2 text-white border-white/30" data-testid="button-cta-partner">
                  Partner Programme
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Note */}
      <div className="py-6 border-t border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <p className="text-xs text-muted-foreground text-center">
            © 2026 Everperform. All rights reserved. Client identity anonymised.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}