"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CollateralToolbar } from "@/components/collateral-toolbar";
import { SlidePlayer } from "@/components/slide-player";
import { capabilityStatementSlides } from "@/data/slides-capability-statement";
import {
  Activity,
  Shield,
  Heart,
  CheckCircle2,
  ArrowRight,
  Zap,
  Eye,
  Brain,
  MessageSquare,
  FileCheck,
  RefreshCw,
  Target,
  BarChart3,
  Users,
  TrendingUp,
  Briefcase,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
const logoIcon = "/assets/image_1770743595788.png";
const dashboardScreenshot = "/assets/Screenshot_2026-03-03_at_1.06.11_pm_1772503573131.png";
const eliDashboard = "/assets/screenshot-1772501270173.png";
const brainCircuit = "/assets/Screenshot_2026-03-03_at_4.23.56_pm_1772515455284.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function CollateralCapabilityStatement() {
  const [presenting, setPresenting] = useState(false);
  return (
    <div className="min-h-screen bg-background dark:bg-slate-950">
      <div className="no-print">
        <Navigation />
      </div>
      <CollateralToolbar title="Capability Statement" onPresent={() => setPresenting(true)} />
      <SlidePlayer slides={capabilityStatementSlides} deckTitle="Capability Statement" isOpen={presenting} onClose={() => setPresenting(false)} />

      <div id="collateral-content" className="collateral-print-area">

        {/* SECTION 1: Hero / Cover */}
        <section className="collateral-page relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0a0e17 0%, #1A1030 40%, #2D1A55 70%, #0a0e17 100%)" }}>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-[-40%] right-[-20%] w-[500px] h-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(56,49,250,0.15) 0%, transparent 70%)" }} />
            <div className="absolute bottom-[-30%] left-[-10%] w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(62,168,174,0.12) 0%, transparent 70%)" }} />
          </div>
          <div className="max-w-[800px] mx-auto px-6 py-16 md:px-10 md:py-20 relative z-10">
            <div className="flex items-center justify-between gap-2 mb-8 print-header">
              <div className="flex items-center gap-2">
                <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
                <span className="text-xs font-normal tracking-[0.2em] text-white/80 uppercase">Everperform</span>
              </div>
              <Badge variant="outline" className="text-xs tracking-wide uppercase border-white/20 text-white/60">Confidential</Badge>
            </div>

            <motion.div variants={fadeIn} initial="hidden" animate="visible" className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-4" style={{ color: "#3EA8AE" }} data-testid="text-cap-overline">
                AI-Driven Workforce Intelligence
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5" data-testid="text-cap-hero">
                Elevate wellbeing.<br />
                Drive sustainable performance.
              </h1>
              <p className="text-lg text-white/60 max-w-[640px] mx-auto leading-relaxed mb-10" data-testid="text-cap-hero-sub">
                Everperform unites performance, wellbeing, and compliance data into one AI-driven platform — so leaders can see risk early, act consistently, and prove improvement over time.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[500px] mx-auto">
                {[
                  { icon: Activity, label: "Performance", sub: "Measurable Outcomes", gradient: "from-emerald-500/20 to-emerald-600/5", color: "text-emerald-400", borderColor: "border-emerald-500/30" },
                  { icon: Heart, label: "Wellbeing", sub: "Human Sustainability", gradient: "from-violet-500/20 to-violet-600/5", color: "text-violet-400", borderColor: "border-violet-500/30" },
                  { icon: Shield, label: "Compliance", sub: "Organisational Trust", gradient: "from-amber-500/20 to-amber-600/5", color: "text-amber-400", borderColor: "border-amber-500/30" },
                ].map((p) => (
                  <div key={p.label} className={`bg-gradient-to-b ${p.gradient} border ${p.borderColor} rounded-xl p-4 text-center backdrop-blur-sm`} data-testid={`card-cap-pillar-${p.label.toLowerCase()}`}>
                    <p.icon className={`h-7 w-7 ${p.color} mx-auto mb-2`} />
                    <p className="text-sm font-bold text-white">{p.label}</p>
                    <p className="text-[11px] text-white/50">{p.sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: About Everperform */}
        <section className="collateral-page">
          <div className="max-w-[800px] mx-auto px-6 py-14 md:px-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "#3831FA" }}>About Everperform</p>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight mb-4" data-testid="text-cap-about-heading">
                    We exist because organisations deserve better than guesswork.
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Most organisations manage people reactively — responding to burnout, incidents, and turnover only after the damage is done. Compliance sits in silos. Wellbeing is measured annually. Performance is tracked in spreadsheets. Everperform changes that.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "$17B", label: "Lost productivity cost to Australia each year", gradient: "from-[#3831FA]/10 to-[#3EA8AE]/5" },
                    { value: "70%", label: "Of engagement variance driven by manager quality", gradient: "from-[#3EA8AE]/10 to-[#3831FA]/5" },
                    { value: "WHS 2024", label: "Psychosocial safety now a board-level legal obligation", gradient: "from-[#3831FA]/10 to-[#3EA8AE]/5" },
                    { value: "3–4×", label: "Cost of replacing an employee lost to burnout", gradient: "from-[#3EA8AE]/10 to-[#3831FA]/5" },
                  ].map((stat) => (
                    <div key={stat.value} className={`bg-gradient-to-br ${stat.gradient} rounded-xl p-4 text-center border border-[#3831FA]/10`} data-testid={`text-cap-stat-${stat.value.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>
                      <p className="text-xl font-bold mb-1" style={{ color: "#3831FA" }}>{stat.value}</p>
                      <p className="text-[11px] text-muted-foreground leading-tight">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3: Three Pillars */}
        <section className="collateral-page bg-slate-50/50 dark:bg-slate-900/30">
          <div className="max-w-[800px] mx-auto px-6 py-14 md:px-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "#3831FA" }}>The Three Pillars</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2" data-testid="text-cap-pillars-heading">
                A New Category of Workforce Intelligence
              </h2>
              <p className="text-base text-muted-foreground italic mb-8">
                "Performance drives growth. Wellbeing sustains it. Compliance protects it."
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    icon: Activity,
                    label: "Performance",
                    heading: "Measurable Outcomes",
                    color: "text-emerald-600 dark:text-emerald-400",
                    bg: "bg-emerald-50 dark:bg-emerald-950/40",
                    borderColor: "border-emerald-200 dark:border-emerald-800/40",
                    topGradient: "from-emerald-400 to-emerald-600",
                    features: [
                      "Performance scorecards & target tracking",
                      "Billable hours & productivity analytics",
                      "9-box talent calibration mapping",
                      "Real-time risk signal dashboards",
                    ],
                  },
                  {
                    icon: Heart,
                    label: "Wellbeing",
                    heading: "Human Sustainability",
                    color: "text-violet-600 dark:text-violet-400",
                    bg: "bg-violet-50 dark:bg-violet-950/40",
                    borderColor: "border-violet-200 dark:border-violet-800/40",
                    topGradient: "from-violet-400 to-violet-600",
                    features: [
                      "Continuous pulse & engagement surveys",
                      "Heatmap visualisation by team & theme",
                      "Manager conversation intelligence",
                      "Burnout & resignation risk detection",
                    ],
                  },
                  {
                    icon: Shield,
                    label: "Compliance",
                    heading: "Organisational Trust",
                    color: "text-amber-600 dark:text-amber-400",
                    bg: "bg-amber-50 dark:bg-amber-950/40",
                    borderColor: "border-amber-200 dark:border-amber-800/40",
                    topGradient: "from-amber-400 to-amber-600",
                    features: [
                      "Psychosocial hazard risk register",
                      "Automated compliance evidence trail",
                      "Board & director reporting dashboards",
                      "WHS 2024 regulatory alignment",
                    ],
                  },
                ].map((pillar) => (
                  <Card key={pillar.label} className={`p-0 ${pillar.bg} border ${pillar.borderColor} overflow-visible`} data-testid={`card-cap-pillar-detail-${pillar.label.toLowerCase()}`}>
                    <div className={`h-1 bg-gradient-to-r ${pillar.topGradient} rounded-t-md`} />
                    <div className="p-5">
                      <pillar.icon className={`h-6 w-6 ${pillar.color} mb-3`} />
                      <Badge className={`mb-2 text-[10px] uppercase tracking-wider ${pillar.bg} ${pillar.color} border ${pillar.borderColor} no-default-active-elevate`}>
                        {pillar.label}
                      </Badge>
                      <h3 className="text-base font-bold text-foreground mb-3">{pillar.heading}</h3>
                      <ul className="space-y-2">
                        {pillar.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className={`h-3.5 w-3.5 ${pillar.color} mt-0.5 shrink-0`} />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 4: The AI Engine (Dark Section) */}
        <section className="collateral-page relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0a0e17 0%, #2D1A55 50%, #1A1030 100%)" }}>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-[-20%] left-[50%] w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(56,49,250,0.1) 0%, transparent 70%)" }} />
          </div>
          <div className="max-w-[800px] mx-auto px-6 py-14 md:px-10 relative z-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "#3EA8AE" }}>How It Works</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2" data-testid="text-cap-engine-heading">
                The Everperform AI Engine™
              </h2>
              <p className="text-base text-white/60 mb-8">
                AI-native from the ground up — every interaction makes it smarter
              </p>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
                {[
                  { step: "1", icon: Eye, label: "Capture", desc: "Continuous signals from people, teams, and systems — wellbeing, performance, and compliance data.", highlight: false },
                  { step: "2", icon: Brain, label: "Analyse", desc: "AI detects behavioural and operational patterns, identifying emerging risks and disengagement early.", highlight: false },
                  { step: "3", icon: MessageSquare, label: "Act", desc: "Insight-driven recommendations guide managers and teams to take proactive, targeted action.", highlight: true },
                  { step: "4", icon: FileCheck, label: "Assure", desc: "Compliance and psychosocial obligations monitored and evidenced automatically — board-ready.", highlight: false },
                  { step: "5", icon: RefreshCw, label: "Learn", desc: "Outcomes feed back into the AI engine, continuously refining models and improving prediction accuracy.", highlight: false },
                ].map((s) => (
                  <div key={s.step} className={`text-center p-3 rounded-xl border ${s.highlight ? 'bg-[#E85B4A]/90 border-[#E85B4A]/50' : 'bg-white/[0.06] border-white/[0.08]'}`} style={!s.highlight ? { background: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(56,49,250,0.06) 100%)" } : undefined} data-testid={`card-cap-step-${s.step}`}>
                    <div className={`w-8 h-8 rounded-full ${s.highlight ? 'bg-white text-[#E85B4A]' : 'text-white/80'} text-sm font-bold flex items-center justify-center mx-auto mb-2`} style={!s.highlight ? { background: "linear-gradient(135deg, #3831FA40, #3EA8AE40)" } : undefined}>
                      {s.step}
                    </div>
                    <s.icon className={`h-4 w-4 ${s.highlight ? 'text-white' : 'text-violet-300'} mx-auto mb-1`} />
                    <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${s.highlight ? 'text-white' : 'text-white/80'}`}>{s.label}</p>
                    <p className={`text-[10px] leading-tight ${s.highlight ? 'text-white/80' : 'text-white/50'}`}>{s.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl overflow-hidden border border-white/10 mb-6" style={{ background: "linear-gradient(135deg, rgba(56,49,250,0.08), rgba(62,168,174,0.08))" }}>
                <div className="bg-white/[0.04] rounded-t-xl px-3 py-1.5 flex items-center gap-1.5 border-b border-white/10">
                  <div className="w-2 h-2 rounded-full bg-red-400/60" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                  <div className="w-2 h-2 rounded-full bg-green-400/60" />
                  <span className="text-[9px] text-white/30 ml-2">Everperform AI Engine</span>
                </div>
                <img src={brainCircuit} alt="AI Engine visualisation" className="w-full object-cover" style={{ maxHeight: "200px" }} />
              </div>

              <div className="rounded-xl px-5 py-3 text-center border border-white/10" style={{ background: "linear-gradient(135deg, rgba(56,49,250,0.06), rgba(62,168,174,0.06))" }}>
                <p className="text-xs text-white/50 italic">
                  "The more Everperform is used, the smarter it becomes — creating a compounding data and intelligence moat."
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 5: Core Capabilities */}
        <section className="collateral-page">
          <div className="max-w-[800px] mx-auto px-6 py-14 md:px-10">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div variants={fadeIn}>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "#3831FA" }}>Core Capabilities</p>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid="text-cap-capabilities-heading">
                  Platform Features by Pillar
                </h2>
              </motion.div>

              <motion.div variants={fadeIn} className="mb-8">
                <div className="rounded-xl overflow-hidden border border-border mb-6">
                  <div className="bg-muted/30 rounded-t-xl px-3 py-1.5 flex items-center gap-1.5 border-b border-border">
                    <div className="w-2 h-2 rounded-full bg-red-400/60" />
                    <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                    <div className="w-2 h-2 rounded-full bg-green-400/60" />
                    <span className="text-[9px] text-muted-foreground ml-2">Everperform Platform</span>
                  </div>
                  <img src={dashboardScreenshot} alt="Everperform platform dashboard" className="w-full object-cover" style={{ maxHeight: "220px" }} />
                </div>
              </motion.div>

              <motion.div variants={fadeIn} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(16,185,129,0.05))" }}>
                    <Activity className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <Badge className="text-[10px] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40 no-default-active-elevate">Performance</Badge>
                    <p className="text-xs text-muted-foreground mt-0.5">16.46× ROI demonstrated</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { title: "Performance Scorecards", desc: "Track individual and team performance against targets with real-time dashboards and trend analysis." },
                    { title: "Performance Risk Signals", desc: "AI-driven early warning when performance indicators suggest emerging issues or opportunities." },
                    { title: "9-Box Talent Calibration", desc: "Map your workforce across performance and potential dimensions for succession and development planning." },
                    { title: "Productivity & Utilisation Analytics", desc: "Billable hours, utilisation rates, and productivity metrics paired with engagement signals." },
                  ].map((f) => (
                    <Card key={f.title} className="p-0 border border-emerald-200/50 dark:border-emerald-800/30 overflow-visible">
                      <div className="h-0.5 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-t-md" />
                      <div className="p-4 bg-emerald-50/30 dark:bg-emerald-950/20">
                        <p className="text-sm font-bold text-foreground mb-1">{f.title}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeIn} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.05))" }}>
                    <Heart className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                  </div>
                  <div>
                    <Badge className="text-[10px] bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-800/40 no-default-active-elevate">Wellbeing</Badge>
                    <p className="text-xs text-muted-foreground mt-0.5">Pulse themes: Psychosocial Safety · Performance & Recognition · Wellbeing & Engagement · Organisational Change · Compliance & Safety</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { title: "Continuous Pulse Surveys", desc: "Rolling check-ins that capture real-time sentiment across teams, locations, and demographics." },
                    { title: "Heatmap Visualisation", desc: "Visual representation of team health across themes, divisions, and time periods." },
                    { title: "AI Conversation Support", desc: "AI-powered prompts help managers have the right conversations at the right time." },
                    { title: "Burnout & Risk Detection", desc: "Predictive signals detect disengagement, burnout risk, and resignation intent early." },
                  ].map((f) => (
                    <Card key={f.title} className="p-0 border border-violet-200/50 dark:border-violet-800/30 overflow-visible">
                      <div className="h-0.5 bg-gradient-to-r from-violet-400 to-violet-600 rounded-t-md" />
                      <div className="p-4 bg-violet-50/30 dark:bg-violet-950/20">
                        <p className="text-sm font-bold text-foreground mb-1">{f.title}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeIn}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))" }}>
                    <Shield className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <Badge className="text-[10px] bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40 no-default-active-elevate">Compliance</Badge>
                    <p className="text-xs text-muted-foreground mt-0.5">WHS 2024 psychosocial safety obligations</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { title: "Risk Register", desc: "Comprehensive psychosocial hazard risk register with control tracking and status management." },
                    { title: "Audit Trail", desc: "Automated compliance evidence collection — every action documented, timestamped, and retrievable." },
                    { title: "Board Dashboards", desc: "Board-ready governance dashboards providing real-time risk oversight for directors." },
                    { title: "WEGA Reporting", desc: "Structured reporting aligned with Workplace Exposure and Governance Assessment frameworks." },
                  ].map((f) => (
                    <Card key={f.title} className="p-0 border border-amber-200/50 dark:border-amber-800/30 overflow-visible">
                      <div className="h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 rounded-t-md" />
                      <div className="p-4 bg-amber-50/30 dark:bg-amber-950/20">
                        <p className="text-sm font-bold text-foreground mb-1">{f.title}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 6: Assessment Toolkit */}
        <section className="collateral-page relative overflow-hidden" style={{ background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)" }}>
          <div className="dark:hidden absolute inset-0" style={{ background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)" }} />
          <div className="hidden dark:block absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(15,23,42,0.3) 0%, rgba(15,23,42,0.5) 100%)" }} />
          <div className="max-w-[800px] mx-auto px-6 py-14 md:px-10 relative z-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "#3831FA" }}>Structured Approach</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8" data-testid="text-cap-toolkit-heading">
                The Everperform Assessment Toolkit
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { step: "1", title: "Awareness", tag: "Mandatory", tagColor: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300", desc: "Recognise WHS psychosocial obligations now in effect Australia-wide.", gradient: "from-red-500 to-rose-600" },
                  { step: "2", title: "Assessment", tag: "Mandatory", tagColor: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300", desc: "Conduct anonymous survey or baseline measurement.", gradient: "from-red-500 to-rose-600" },
                  { step: "3", title: "Analysis", tag: "Mandatory", tagColor: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300", desc: "Create risk register with deep analysis of psychosocial hazards.", gradient: "from-red-500 to-rose-600" },
                  { step: "4", title: "Implement", tag: "Mandatory", tagColor: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300", desc: "Deploy ongoing measurement structure combining safety and engagement signals.", gradient: "from-red-500 to-rose-600" },
                  { step: "5", title: "Support", tag: "Recommended", tagColor: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300", desc: "Workshops, bullying prevention, leadership development, manager capability building.", gradient: "from-violet-500 to-purple-600" },
                  { step: "6", title: "Govern", tag: "Best Practice", tagColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300", desc: "Board governance: risk oversight, audit trail, compliance dashboard, regulatory reporting.", gradient: "from-emerald-500 to-teal-600" },
                ].map((s) => (
                  <Card key={s.step} className="p-0 border border-border overflow-visible" data-testid={`card-cap-toolkit-${s.step}`}>
                    <div className={`h-1 bg-gradient-to-r ${s.gradient} rounded-t-md`} />
                    <div className="p-4">
                      <div className={`w-8 h-8 rounded-full text-white text-xs font-bold flex items-center justify-center mb-3 bg-gradient-to-br ${s.gradient}`}>
                        {s.step}
                      </div>
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <p className="text-sm font-bold text-foreground">{s.title}</p>
                        <Badge className={`text-[9px] ${s.tagColor} no-default-active-elevate`}>{s.tag}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 7: Proof of Impact */}
        <section className="collateral-page">
          <div className="max-w-[800px] mx-auto px-6 py-14 md:px-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "#3831FA" }}>Real Results</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6" data-testid="text-cap-proof-heading">
                Proof of Impact
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                <Card className="p-0 border border-border overflow-visible">
                  <div className="h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-t-md" />
                  <div className="p-5">
                    <Badge className="mb-3 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 no-default-active-elevate">
                      Safety & Wellbeing
                    </Badge>
                    <p className="text-sm text-muted-foreground mb-3">National firm, 150+ employees</p>
                    <div className="space-y-2">
                      {[
                        "21 employees identified with risk signals",
                        "28% reduction in risk indicators",
                        "Estimated cost saving: $681,750+",
                      ].map((r) => (
                        <div key={r} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                          <span className="text-sm text-foreground">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
                <Card className="p-0 border border-border overflow-visible">
                  <div className="h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-t-md" />
                  <div className="p-5">
                    <Badge className="mb-3 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 no-default-active-elevate">
                      Performance & Productivity
                    </Badge>
                    <p className="text-sm text-muted-foreground mb-3">Sydney-based firm, 275 employees</p>
                    <div className="space-y-2">
                      {[
                        "Revenue uplift: $3.05M",
                        "High performers up: +14.06%",
                        "Underperformance down: −28.33%",
                        "ROI: 16.46×",
                      ].map((r) => (
                        <div key={r} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                          <span className="text-sm text-foreground">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { value: "19×", label: "ROI (Future Advisory)", gradient: "from-[#3831FA]/15 to-[#3EA8AE]/5" },
                  { value: "$3.05M", label: "Revenue uplift", gradient: "from-[#3EA8AE]/15 to-[#3831FA]/5" },
                  { value: "28%", label: "Risk reduction", gradient: "from-[#3831FA]/15 to-[#3EA8AE]/5" },
                  { value: "$681K+", label: "Cost savings", gradient: "from-[#3EA8AE]/15 to-[#3831FA]/5" },
                ].map((stat) => (
                  <div key={stat.label} className={`text-center p-4 rounded-xl bg-gradient-to-br ${stat.gradient} border border-[#3831FA]/10`} data-testid={`text-cap-proof-stat-${stat.value.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>
                    <p className="text-3xl font-bold" style={{ color: "#3831FA" }}>{stat.value}</p>
                    <p className="text-[11px] text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 8: Plans & Pricing */}
        <section className="collateral-page bg-slate-50/50 dark:bg-slate-900/30">
          <div className="max-w-[800px] mx-auto px-6 py-14 md:px-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "#3831FA" }}>Plans & Pricing</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8" data-testid="text-cap-pricing-heading">
                Simple, Transparent Pricing
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  {
                    plan: "Standard", price: "$20", unit: "/seat/mo",
                    desc: "Performance & Wellbeing Analytics",
                    featured: false,
                    features: ["Performance scorecards", "Wellbeing pulse surveys", "Team heatmaps", "Manager dashboards", "Basic reporting"],
                  },
                  {
                    plan: "Pro", price: "$30", unit: "/seat/mo",
                    desc: "Standard + Billing & Target Tracking",
                    featured: false,
                    features: ["Everything in Standard", "Billing & utilisation tracking", "Target & revenue analytics", "Performance risk signals", "Priority support"],
                  },
                  {
                    plan: "Pro+", price: "$35", unit: "/seat/mo",
                    desc: "Pro + AI Insights & Compliance Reporting",
                    featured: true,
                    features: ["Everything in Pro", "AI-driven insights engine", "Compliance risk register", "Audit trail & evidence logs", "Board reporting dashboards"],
                  },
                  {
                    plan: "Enterprise", price: "Custom", unit: " pricing",
                    desc: "Full Custom Deployment",
                    featured: false,
                    features: ["Full platform access", "Custom integrations", "Managed AI services", "White-label analytics", "Dedicated implementation"],
                  },
                ].map((p) => (
                  <Card key={p.plan} className={`p-0 border relative overflow-visible ${p.featured ? 'ring-2 ring-[#3831FA]/20' : 'border-border'}`} style={p.featured ? { borderColor: "#3831FA" } : undefined} data-testid={`card-cap-plan-${p.plan.toLowerCase().replace('+', 'plus')}`}>
                    {p.featured && (
                      <div className="h-1 rounded-t-md" style={{ background: "linear-gradient(90deg, #3831FA, #3EA8AE)" }} />
                    )}
                    {p.featured && (
                      <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[9px] text-white no-default-active-elevate" style={{ background: "linear-gradient(135deg, #3831FA, #3EA8AE)" }}>Most Popular</Badge>
                    )}
                    <div className="p-4">
                      <p className="text-sm font-bold text-foreground">{p.plan}</p>
                      <p className="text-2xl font-bold mt-1" style={{ color: "#3831FA" }}>
                        {p.price}<span className="text-xs font-normal text-muted-foreground">{p.unit}</span>
                      </p>
                      <p className="text-[11px] italic mt-1 mb-3" style={{ color: "#3EA8AE" }}>{p.desc}</p>
                      <div className="border-t border-border pt-3 space-y-1.5">
                        {p.features.map((f) => (
                          <div key={f} className="flex items-start gap-1.5">
                            <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0`} style={{ background: p.featured ? "#3831FA" : "rgba(56,49,250,0.4)" }} />
                            <span className="text-xs text-muted-foreground">{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 9: For Every Stakeholder */}
        <section className="collateral-page">
          <div className="max-w-[800px] mx-auto px-6 py-14 md:px-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "#3831FA" }}>For Every Stakeholder</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid="text-cap-stakeholders-heading">
                Value for Every Role
              </h2>

              <div className="rounded-xl overflow-hidden border border-border mb-8">
                <div className="bg-muted/30 rounded-t-xl px-3 py-1.5 flex items-center gap-1.5 border-b border-border">
                  <div className="w-2 h-2 rounded-full bg-red-400/60" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                  <div className="w-2 h-2 rounded-full bg-green-400/60" />
                  <span className="text-[9px] text-muted-foreground ml-2">Eli AI Dashboard</span>
                </div>
                <img src={eliDashboard} alt="Eli AI dashboard" className="w-full object-cover" style={{ maxHeight: "200px" }} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    role: "CEO / Executive",
                    value: "Strategic people intelligence",
                    icon: Briefcase,
                    gradient: "from-[#3831FA] to-[#3EA8AE]",
                    iconBg: "from-[#3831FA]/15 to-[#3831FA]/5",
                    items: ["Unified view of organisation health", "Revenue & performance correlation", "Board-ready risk dashboards", "ROI visibility across people investment"],
                  },
                  {
                    role: "HR Leader",
                    value: "Proactive workforce management",
                    icon: Users,
                    gradient: "from-[#E85B4A] to-[#f97316]",
                    iconBg: "from-[#E85B4A]/15 to-[#E85B4A]/5",
                    items: ["Real employee voice, continuously", "Actionable insights across all teams", "Psychosocial compliance management", "Evidence of culture investment"],
                  },
                  {
                    role: "People Manager",
                    value: "Right conversations at the right time",
                    icon: MessageSquare,
                    gradient: "from-violet-500 to-purple-600",
                    iconBg: "from-violet-500/15 to-violet-500/5",
                    items: ["Team performance at a glance", "AI-guided conversation prompts", "Early warning signals for at-risk staff", "Documented support trail"],
                  },
                  {
                    role: "Board / Director",
                    value: "Governance confidence",
                    icon: Shield,
                    gradient: "from-[#2D1A55] to-[#3831FA]",
                    iconBg: "from-[#2D1A55]/15 to-[#2D1A55]/5",
                    items: ["WHS 2024 compliance assurance", "Audit-ready evidence trail", "Real-time risk oversight", "Director duty of care satisfied"],
                  },
                ].map((s) => (
                  <Card key={s.role} className="p-0 border border-border overflow-visible" data-testid={`card-cap-stakeholder-${s.role.toLowerCase().replace(/[^a-z]/g, '-')}`}>
                    <div className={`h-1 bg-gradient-to-r ${s.gradient} rounded-t-md`} />
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${s.iconBg} flex items-center justify-center`}>
                          <s.icon className="h-4 w-4 text-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-foreground">{s.role}</p>
                          <p className="text-xs italic" style={{ color: "#3EA8AE" }}>{s.value}</p>
                        </div>
                      </div>
                      <ul className="space-y-1.5">
                        {s.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="h-3 w-3 mt-0.5 shrink-0" style={{ color: "#3831FA" }} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 10: CTA / Next Steps (Dark Section) */}
        <section className="collateral-page relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0a0e17 0%, #2D1A55 50%, #1A1030 100%)" }}>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute bottom-[-30%] right-[-10%] w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(62,168,174,0.12) 0%, transparent 70%)" }} />
            <div className="absolute top-[-20%] left-[-10%] w-[300px] h-[300px] rounded-full" style={{ background: "radial-gradient(circle, rgba(56,49,250,0.1) 0%, transparent 70%)" }} />
          </div>
          <div className="max-w-[800px] mx-auto px-6 py-14 md:px-10 relative z-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "#3EA8AE" }}>Next Steps</p>
                  <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-6" data-testid="text-cap-cta-heading">
                    Ready to transform how your people perform?
                  </h2>
                  <div className="no-print">
                    <Link href="/demo">
                      <Button size="lg" className="gap-2" style={{ background: "linear-gradient(135deg, #3831FA, #3EA8AE)" }} data-testid="button-cap-demo">
                        Get a Demo <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { step: "01", title: "Book a Discovery Call", desc: "30-minute call to understand your current state and compliance obligations." },
                    { step: "02", title: "Assessment Workshop", desc: "Guided session to baseline workforce data and identify priority risks." },
                    { step: "03", title: "Platform Activation", desc: "Go live with your first pulse within 2–3 weeks. Real insights from day one." },
                  ].map((s) => (
                    <div key={s.step} className="rounded-xl p-4 flex items-start gap-3 border border-white/10" style={{ background: "linear-gradient(135deg, rgba(56,49,250,0.08), rgba(62,168,174,0.08))" }} data-testid={`card-cap-cta-step-${s.step}`}>
                      <span className="text-xs font-bold shrink-0 mt-0.5" style={{ color: "#3EA8AE" }}>{s.step}</span>
                      <div>
                        <p className="text-sm font-bold text-white mb-0.5">{s.title}</p>
                        <p className="text-xs text-white/50 leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 text-center">
                <p className="text-xs text-white/40">
                  everperform.com &nbsp;|&nbsp; sales@everperform.com &nbsp;|&nbsp; © Everperform Pty Ltd 2026
                </p>
              </div>
            </motion.div>
          </div>
        </section>

      </div>

      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}
