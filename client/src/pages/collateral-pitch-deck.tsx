import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import { CollateralToolbar } from "@/components/collateral-toolbar";
import { SlidePlayer } from "@/components/slide-player";
import { pitchDeckSlides } from "@/data/slides-pitch-deck";
import {
  Activity,
  Shield,
  Heart,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Target,
  AlertTriangle,
  Zap,
  Brain,
  Eye,
  MessageSquare,
  FileCheck,
  RefreshCw,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import logoIcon from "@assets/image_1770743595788.png";

import teamWadeImg from "@assets/team-wade.webp";
import teamMattImg from "@assets/team-matt.webp";
import teamNathanImg from "@assets/team-nathan.webp";
import teamAlokImg from "@assets/team-alok.webp";
import teamPetaImg from "@assets/team-peta.webp";
import teamSimonImg from "@assets/team-simon.webp";
import teamDanielImg from "@assets/team-daniel.webp";
import teamTomImg from "@assets/team-tom.webp";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const team = [
  { name: "Wade Keenan", role: "Co-CEO (Product & Tech)", image: teamWadeImg, initials: "WK", bio: "Entrepreneur and product innovator with a background in elite sport, mathematics and technology, specialising in building high-performance teams and systems." },
  { name: "Matt Von der Muhl", role: "Co-CEO (Commercial & Ops)", image: teamMattImg, initials: "MV", bio: "Global commercial leader with $200M+ capital raised and a proven track record in scaling, M&A and exits across international technology ventures." },
  { name: "Nathan Callaghan", role: "Chief People Officer", image: teamNathanImg, initials: "NC", bio: "People & Culture executive known for driving performance through leadership, engagement and culture, designing human-centred systems that deliver measurable results." },
  { name: "Alok Nabi", role: "Chief Technology Officer", image: teamAlokImg, initials: "AN", bio: "Engineering and SaaS leader experienced in building secure, scalable platforms across startups and enterprise." },
  { name: "Peta Sitcheff", role: "Head of Customer Experience", image: teamPetaImg, initials: "PS", bio: "Sales and partnerships executive with 25 years in health and med-tech, recognised for values-led growth and wellbeing advocacy." },
  { name: "Simon Thomson", role: "Head of Commercial", image: teamSimonImg, initials: "ST", bio: "Entrepreneur with 25 years in property and design, helping organisations align performance, culture and systems for sustainable results." },
  { name: "Daniel Spitty", role: "Head of Solution Architecture", image: teamDanielImg, initials: "DS", bio: "Operations specialist and former KPMG consultant with 20 years in performance software." },
  { name: "Tom Boyd", role: "Head of Performance", image: teamTomImg, initials: "TB", bio: "Leads client performance programs and champions workplace wellbeing through partnerships with WorkSafe Victoria and Movember." },
];

function PageHeader({ pageNum, totalPages }: { pageNum: number; totalPages: number }) {
  return (
    <div className="flex items-center justify-between mb-8 print-header">
      <div className="flex items-center gap-2">
        <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
        <span className="text-xs font-normal tracking-[0.2em] text-foreground uppercase">Everperform</span>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant="outline" className="text-xs tracking-wide uppercase">Confidential</Badge>
        <span className="text-xs text-muted-foreground">Page {pageNum}/{totalPages}</span>
      </div>
    </div>
  );
}

function PageFooter() {
  return (
    <p className="text-center text-xs text-muted-foreground mt-8 pt-4 border-t border-border/50">
      everperform.com &nbsp;|&nbsp; sales@everperform.com &nbsp;|&nbsp; © Everperform Pty Ltd 2026
    </p>
  );
}

export default function CollateralPitchDeck() {
  const [presenting, setPresenting] = useState(false);

  usePageMeta({
    title: "Sales Pitch Deck | Everperform",
    description: "Everperform full sales pitch deck — AI-driven performance, wellbeing, and compliance intelligence.",
    noIndex: true,
  });

  const totalPages = 8;

  return (
    <div className="min-h-screen bg-background dark:bg-slate-950">
      <div className="no-print">
        <Navigation />
      </div>
      <CollateralToolbar title="Sales Pitch Deck" onPresent={() => setPresenting(true)} />
      <SlidePlayer slides={pitchDeckSlides} deckTitle="Sales Pitch Deck" isOpen={presenting} onClose={() => setPresenting(false)} />

      <div id="collateral-content" className="collateral-print-area">

        {/* PAGE 1 — Title / Hero Promise */}
        <div className="collateral-page">
          <div className="max-w-[900px] mx-auto px-6 py-10 md:px-10 md:py-14">
            <PageHeader pageNum={1} totalPages={totalPages} />

            <motion.div variants={fadeIn} initial="hidden" animate="visible" className="flex flex-col items-center justify-center min-h-[500px] text-center">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
                AI-Driven Workforce Intelligence
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6 max-w-[700px]" data-testid="text-pitch-hero">
                Elevate wellbeing.<br />
                Drive sustainable performance.
              </h1>
              <p className="text-lg text-muted-foreground max-w-[600px] leading-relaxed mb-8">
                The AI platform uniting Performance, Wellbeing and Compliance — transforming complex human data into adaptive, actionable intelligence.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[500px] w-full mt-4">
                {[
                  { icon: Activity, label: "Performance", sub: "Measurable Outcomes", color: "text-emerald-500" },
                  { icon: Heart, label: "Wellbeing", sub: "Human Sustainability", color: "text-violet-500" },
                  { icon: Shield, label: "Compliance", sub: "Organisational Trust", color: "text-amber-500" },
                ].map((p) => (
                  <div key={p.label} className="text-center">
                    <p.icon className={`h-8 w-8 ${p.color} mx-auto mb-2`} />
                    <p className="text-sm font-bold text-foreground">{p.label}</p>
                    <p className="text-[11px] text-muted-foreground">{p.sub}</p>
                  </div>
                ))}
              </div>

              <p className="text-base font-semibold text-foreground mt-8 italic">
                "Performance drives growth. Wellbeing sustains it. Compliance protects it."
              </p>
            </motion.div>

            <PageFooter />
          </div>
        </div>

        {/* PAGE 2 — Why Now */}
        <div className="collateral-page">
          <div className="max-w-[900px] mx-auto px-6 py-10 md:px-10 md:py-14">
            <PageHeader pageNum={2} totalPages={totalPages} />

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="text-why-now-heading">Why Now</h2>
              <p className="text-muted-foreground mb-8 text-base">
                Psychosocial wellbeing is now a board-level responsibility. Burnout and disengagement drain billions in productivity.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { value: "$17B", label: "Lost annually to absenteeism and presenteeism in Australia" },
                  { value: "1 in 5", label: "Directors unaware of psychosocial liability" },
                  { value: "74%", label: "Of firms manage people risk reactively" },
                  { value: "70%", label: "Of engagement variance attributable to the manager" },
                ].map((s) => (
                  <div key={s.label} className="p-4 rounded-xl bg-red-50 dark:bg-red-950/20 text-center">
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">{s.value}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-tight">{s.label}</p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted-foreground italic mb-8">
                Sources: PwC, Safe Work Australia, AICD, Gartner, Gallup, 2023–24 (Australian data)
              </p>

              <h3 className="text-xl font-bold text-foreground mb-4">The Cost of Inaction</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Card className="p-5 border border-red-200 dark:border-red-900/40 bg-red-50/50 dark:bg-red-950/10">
                  <h4 className="font-bold text-foreground flex items-center gap-2 mb-3">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    Reactive Organisations
                  </h4>
                  <ul className="space-y-2">
                    {[
                      "Respond only after burnout, turnover or incidents occur",
                      "Rely on periodic surveys and HR interventions",
                      "Performance, wellbeing and compliance data stored in silos",
                      "Issues detected weeks or months too late",
                      "Directors exposed under new WHS psychosocial laws",
                    ].map((i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                        {i}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs font-semibold text-red-600 dark:text-red-400 mt-3">
                    = Risk, rework and regulation pressure
                  </p>
                </Card>
                <Card className="p-5 border border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/50 dark:bg-emerald-950/10">
                  <h4 className="font-bold text-foreground flex items-center gap-2 mb-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    Predictive Organisations
                  </h4>
                  <ul className="space-y-2">
                    {[
                      "Continuously monitor wellbeing and performance indicators",
                      "AI detects emerging patterns before they escalate",
                      "Managers guided by real-time insights and recommended actions",
                      "Integrated financial, sentiment and compliance data",
                      "Board-level dashboards provide ongoing governance assurance",
                    ].map((i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        {i}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-3">
                    = Prevention, performance and confidence
                  </p>
                </Card>
              </div>
            </motion.div>

            <PageFooter />
          </div>
        </div>

        {/* PAGE 3 — Introducing Everperform */}
        <div className="collateral-page">
          <div className="max-w-[900px] mx-auto px-6 py-10 md:px-10 md:py-14">
            <PageHeader pageNum={3} totalPages={totalPages} />

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="text-introducing-heading">Introducing Everperform</h2>
              <p className="text-lg text-muted-foreground mb-8">
                A new category of workforce intelligence that unites performance data, wellbeing insight and compliance assurance into one adaptive system.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                {[
                  {
                    icon: Activity,
                    title: "Performance",
                    subtitle: "Measurable Outcomes",
                    color: "text-emerald-600 dark:text-emerald-400",
                    bg: "bg-emerald-50 dark:bg-emerald-950/40",
                    items: [
                      "Pair subjective engagement with objective billing and utilisation data",
                      "Scorecard tracking across service lines and teams",
                      "Identify high performers and underperformance early",
                      "Revenue uplift through clarity and accountability",
                    ],
                  },
                  {
                    icon: Heart,
                    title: "Wellbeing",
                    subtitle: "Human Sustainability",
                    color: "text-violet-600 dark:text-violet-400",
                    bg: "bg-violet-50 dark:bg-violet-950/40",
                    items: [
                      "Continuous pulse surveys across the workforce",
                      "AI-driven early warning for burnout and disengagement",
                      "Manager conversation prompts and coaching nudges",
                      "Heatmap visualisation of team health",
                    ],
                  },
                  {
                    icon: Shield,
                    title: "Compliance",
                    subtitle: "Organisational Trust",
                    color: "text-amber-600 dark:text-amber-400",
                    bg: "bg-amber-50 dark:bg-amber-950/40",
                    items: [
                      "Psychosocial hazard risk register with audit trail",
                      "Automated compliance monitoring and evidence collection",
                      "Board-ready governance dashboards",
                      "WHS 2024 psychosocial safety obligations met",
                    ],
                  },
                ].map((pillar) => (
                  <Card key={pillar.title} className={`p-5 ${pillar.bg} border-0`}>
                    <pillar.icon className={`h-7 w-7 ${pillar.color} mb-3`} />
                    <h3 className="font-bold text-foreground text-lg mb-0.5">{pillar.title}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{pillar.subtitle}</p>
                    <ul className="space-y-2">
                      {pillar.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className={`h-3.5 w-3.5 ${pillar.color} mt-0.5 shrink-0`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>

              <div className="text-center py-5 border-y border-border">
                <p className="text-lg font-semibold text-foreground italic">
                  "Performance drives growth. Wellbeing sustains it. Compliance protects it."
                </p>
              </div>
            </motion.div>

            <PageFooter />
          </div>
        </div>

        {/* PAGE 4 — The AI-Native Advantage & EP Score */}
        <div className="collateral-page">
          <div className="max-w-[900px] mx-auto px-6 py-10 md:px-10 md:py-14">
            <PageHeader pageNum={4} totalPages={totalPages} />

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="text-ai-advantage-heading">The AI-Native Advantage</h2>
              <p className="text-muted-foreground mb-6">
                Everperform is built AI-first — every interaction strengthens our intelligence engine. The more it's used, the smarter it becomes.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-10">
                {[
                  { step: "1", icon: Eye, label: "Capture", desc: "Continuous signals from people, teams, and systems" },
                  { step: "2", icon: Brain, label: "Analyse", desc: "AI detects behavioural and operational patterns" },
                  { step: "3", icon: MessageSquare, label: "Act", desc: "Insight-driven recommendations guide teams" },
                  { step: "4", icon: FileCheck, label: "Assure", desc: "Compliance automatically monitored and evidenced" },
                  { step: "5", icon: RefreshCw, label: "Learn", desc: "Outcomes feed back, refining predictive accuracy" },
                ].map((s) => (
                  <div key={s.step} className="text-center p-4 rounded-xl bg-card border border-border relative">
                    <div className="w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center mx-auto mb-2">
                      {s.step}
                    </div>
                    <s.icon className="h-5 w-5 text-primary mx-auto mb-1" />
                    <p className="text-sm font-bold text-foreground">{s.label}</p>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-tight">{s.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-primary/5 dark:bg-primary/10 rounded-2xl p-6 mb-8">
                <h3 className="text-lg font-bold text-foreground mb-3">Defensible AI Moat</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: "AI Core", desc: "The Everperform AI Engine™ powers all analytics — the brain of the platform." },
                    { title: "Continuous Learning", desc: "Every new data point refines prediction accuracy across clients." },
                    { title: "Closed-Loop System", desc: "Results feed directly back into model training for faster improvement." },
                    { title: "Future-Ready", desc: "Architecture supports predictive agents, automated coaching and compliance intelligence." },
                  ].map((m) => (
                    <div key={m.title} className="flex items-start gap-3">
                      <Zap className="h-4 w-4 text-primary mt-1 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">{m.title}</p>
                        <p className="text-xs text-muted-foreground">{m.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-foreground mb-2" data-testid="text-ep-score-pitch">The EP Score™</h3>
                <p className="text-base text-muted-foreground mb-6 max-w-[600px] mx-auto">
                  A single metric that links performance, wellbeing and compliance across every level of an organisation — from individual contributor to board room.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[500px] mx-auto">
                  {[
                    { label: "Performance", value: "Drives Growth", color: "border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20" },
                    { label: "Wellbeing", value: "Sustains It", color: "border-violet-400 bg-violet-50/50 dark:bg-violet-950/20" },
                    { label: "Compliance", value: "Protects It", color: "border-amber-400 bg-amber-50/50 dark:bg-amber-950/20" },
                  ].map((item) => (
                    <div key={item.label} className={`text-center p-4 rounded-xl border-t-2 ${item.color}`}>
                      <p className="text-sm font-bold text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <PageFooter />
          </div>
        </div>

        {/* PAGE 5 — Proof of Impact */}
        <div className="collateral-page">
          <div className="max-w-[900px] mx-auto px-6 py-10 md:px-10 md:py-14">
            <PageHeader pageNum={5} totalPages={totalPages} />

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-proof-heading-pitch">Proof of Impact</h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[
                  { value: "+9%", label: "Revenue Growth" },
                  { value: "–28%", label: "Risk Incidents Reduced" },
                  { value: "19×", label: "Return on Investment" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-5 rounded-xl bg-primary/5 dark:bg-primary/10">
                    <p className="text-3xl md:text-4xl font-bold text-primary" data-testid={`text-stat-pitch-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>{stat.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                <Card className="p-6 border border-border">
                  <Badge className="mb-3 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 no-default-active-elevate">
                    Case Study: Safety & Wellbeing
                  </Badge>
                  <p className="text-sm font-semibold text-foreground">National firm, 150+ employees</p>
                  <p className="text-xs text-muted-foreground mb-3">Challenge: Rising safety risk signals across workforce</p>
                  <div className="space-y-2">
                    {[
                      "21 employees identified with risk signals",
                      "28% reduction in risk indicators within 3 months",
                      "Estimated cost saving: $681,750+",
                      "Improved engagement, productivity, and revenue",
                    ].map((r) => (
                      <div key={r} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span className="text-sm text-foreground">{r}</span>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card className="p-6 border border-border">
                  <Badge className="mb-3 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 no-default-active-elevate">
                    Case Study: Performance & Productivity
                  </Badge>
                  <p className="text-sm font-semibold text-foreground">Sydney-based firm, 275 employees</p>
                  <p className="text-xs text-muted-foreground mb-3">Every service line met performance expectations for the first time</p>
                  <div className="space-y-2">
                    {[
                      "Revenue uplift: $3.05M",
                      "High performers up: +14.06%",
                      "Underperformance down: –28.33%",
                      "ROI: 16.46×",
                    ].map((r) => (
                      <div key={r} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                        <span className="text-sm text-foreground">{r}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <Card className="p-6 border border-border bg-card mb-6">
                <p className="text-base text-foreground italic leading-relaxed mb-3">
                  "Everperform has helped AFS bridge the gap between wellbeing and performance, enabling the firm to build on a healthy culture to raise expectations, focusing on increased performance while improving the wellbeing experience for team members, managers and partners."
                </p>
                <p className="text-sm font-semibold text-foreground">— Kate Mannix, CEO, AFS & Associates</p>
              </Card>

              <Card className="p-6 border border-border bg-card">
                <p className="text-base text-foreground italic leading-relaxed mb-3">
                  "Everperform's insights helped us understand our people and prevent issues before they arose."
                </p>
                <p className="text-sm font-semibold text-foreground">— Jason Robinson, Director</p>
              </Card>
            </motion.div>

            <PageFooter />
          </div>
        </div>

        {/* PAGE 6 — Platform Capabilities & Assessment Process */}
        <div className="collateral-page">
          <div className="max-w-[900px] mx-auto px-6 py-10 md:px-10 md:py-14">
            <PageHeader pageNum={6} totalPages={totalPages} />

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="text-platform-heading">Platform Capabilities</h2>
              <p className="text-muted-foreground mb-6">
                Everperform provides a comprehensive suite of tools to capture, analyse, act on and evidence your workforce intelligence.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {[
                  { icon: BarChart3, title: "Pulse Surveys", desc: "Rolling check-ins on your people continuously wherever they work" },
                  { icon: Target, title: "Heatmap Visualisation", desc: "Quickly identify issues and observe themes across teams" },
                  { icon: MessageSquare, title: "AI Conversation Support", desc: "AI supports HR & managers to ensure the right conversations happen" },
                  { icon: FileCheck, title: "Risk Register", desc: "Compliance tracking, manages risk for directors and the board" },
                  { icon: Activity, title: "Performance Scorecard", desc: "Pairing performance data with engagement pulse insights" },
                  { icon: Brain, title: "AI Insights Engine", desc: "Predictive analytics, automated coaching and intelligence" },
                ].map((cap) => (
                  <Card key={cap.title} className="p-4 border border-border">
                    <cap.icon className="h-6 w-6 text-primary mb-2" />
                    <p className="text-sm font-bold text-foreground">{cap.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{cap.desc}</p>
                  </Card>
                ))}
              </div>

              <h3 className="text-xl font-bold text-foreground mb-4">Assessment Process</h3>
              <p className="text-sm text-muted-foreground mb-4">
                From psychosocial safety compliance to continuous employee wellbeing — a structured approach.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {[
                  { step: "1", title: "Awareness", desc: "Recognise WHS psychosocial obligations and compliance requirements" },
                  { step: "2", title: "Assessment", desc: "Baseline measurement via anonymous survey or existing people data" },
                  { step: "3", title: "Analysis", desc: "Risk register with deep analysis of psychosocial hazards and controls" },
                  { step: "4", title: "Implement", desc: "Deploy ongoing measurement combining safety and engagement signals" },
                ].map((s) => (
                  <div key={s.step} className="p-4 rounded-xl bg-card border border-border">
                    <div className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center mb-2">
                      {s.step}
                    </div>
                    <p className="text-sm font-bold text-foreground">{s.title}</p>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-tight">{s.desc}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-primary/5 dark:bg-primary/10">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Assessment outputs:</span> Risk Register, Insights Report, Action Plan — your data as you've never seen it. Actionable insights. Compliant. Ready to manage proactively.
                </p>
              </div>
            </motion.div>

            <PageFooter />
          </div>
        </div>

        {/* PAGE 7 — Implementation & Pricing */}
        <div className="collateral-page">
          <div className="max-w-[900px] mx-auto px-6 py-10 md:px-10 md:py-14">
            <PageHeader pageNum={7} totalPages={totalPages} />

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="text-implementation-heading">Implementation Journey</h2>
              <p className="text-muted-foreground mb-6">
                The roadmap to organisational trust through transparent performance intelligence.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-10">
                {[
                  { phase: "1", title: "Onboarding", desc: "Data mapping, system integration, user setup", time: "Week 1" },
                  { phase: "2", title: "Pulse Ready", desc: "Baseline pulse designed, employee data upload, schedule final", time: "Week 2" },
                  { phase: "3", title: "Go Live", desc: "First pulse deployed, recipient confirmation, baseline captured", time: "Week 3" },
                  { phase: "4", title: "Review & Report", desc: "Interpretation, guided insights workshop, risk register draft", time: "Week 4–5" },
                  { phase: "5", title: "Action & Control", desc: "Platform implementation, pulse cadence, manager training", time: "Month 2+" },
                ].map((p) => (
                  <div key={p.phase} className="relative p-4 rounded-xl bg-card border border-border text-center">
                    <Badge className="mb-2 bg-primary/10 text-primary hover:bg-primary/10 text-[10px]">{p.time}</Badge>
                    <div className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">
                      {p.phase}
                    </div>
                    <p className="text-sm font-bold text-foreground">{p.title}</p>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-tight">{p.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="text-pricing-heading-pitch">Pricing</h2>
              <p className="text-muted-foreground mb-6">
                Flexible per-seat pricing that scales with your organisation.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                {[
                  { plan: "Standard", price: "$20", focus: "Performance & Wellbeing Analytics", features: ["Pulse surveys", "Heatmap views", "Team dashboards", "Basic reporting"] },
                  { plan: "Pro", price: "$30", focus: "+ Billing & Target Tracking", features: ["Everything in Standard", "Billing integration", "Target tracking", "Performance scorecard"], recommended: true },
                  { plan: "Pro+", price: "$35", focus: "+ AI Insights & Compliance", features: ["Everything in Pro", "AI insights engine", "Risk register", "Compliance reporting"] },
                  { plan: "Enterprise", price: "Custom", focus: "Full Custom Deployment", features: ["Everything in Pro+", "Custom integrations", "Dedicated support", "White-label options"] },
                ].map((p) => (
                  <Card key={p.plan} className={`p-5 border ${p.recommended ? 'border-primary ring-1 ring-primary' : 'border-border'} relative`}>
                    {p.recommended && (
                      <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-primary text-white hover:bg-primary text-[10px]">
                        Recommended
                      </Badge>
                    )}
                    <p className="text-base font-bold text-foreground text-center">{p.plan}</p>
                    <p className="text-2xl font-bold text-primary text-center mt-1">{p.price}</p>
                    <p className="text-[10px] text-muted-foreground text-center">per seat / month</p>
                    <p className="text-xs text-muted-foreground text-center mt-1 mb-3">{p.focus}</p>
                    <ul className="space-y-1.5">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>

              <p className="text-xs text-muted-foreground text-center italic">
                Additional revenue streams: Managed AI insight services, affiliate and channel programs, white-label analytics for consultants.
              </p>
            </motion.div>

            <PageFooter />
          </div>
        </div>

        {/* PAGE 8 — Team & CTA */}
        <div className="collateral-page">
          <div className="max-w-[900px] mx-auto px-6 py-10 md:px-10 md:py-14">
            <PageHeader pageNum={8} totalPages={totalPages} />

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-team-heading">Our Team</h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {team.map((member) => (
                  <div key={member.name} className="text-center">
                    <div className="w-16 h-16 rounded-full mx-auto mb-2 overflow-hidden bg-muted">
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-sm font-bold text-foreground">{member.name}</p>
                    <p className="text-[11px] text-primary font-medium">{member.role}</p>
                    <p className="text-[10px] text-muted-foreground mt-1 leading-tight">{member.bio}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                <Card className="p-5 border border-border bg-card">
                  <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Why We Win
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "AI-native platform continuously learning from performance, wellbeing, and compliance data",
                      "Compounding data advantage — every client strengthens the model",
                      "18–24 month competitive lead in applied, enterprise-ready AI",
                      "Direct access to market influence through WorkSafe Ambassador",
                      "Built in world's strictest compliance market (Australia)",
                    ].map((w) => (
                      <li key={w} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card className="p-5 border border-border bg-card">
                  <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Market Opportunity
                  </h3>
                  <div className="space-y-3">
                    {[
                      { label: "TAM", value: "USD $175B", desc: "HR Tech + People Analytics + Wellness + GRC" },
                      { label: "SAM", value: "USD $128B", desc: "People Analytics + Wellness + GRC Tech" },
                      { label: "SOM", value: "USD $2.4B", desc: "Professional services (AU/NZ focus)" },
                    ].map((m) => (
                      <div key={m.label} className="flex items-center gap-3">
                        <Badge variant="outline" className="text-xs font-bold shrink-0 w-12 justify-center">{m.label}</Badge>
                        <div>
                          <p className="text-sm font-bold text-foreground">{m.value}</p>
                          <p className="text-[10px] text-muted-foreground">{m.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* CTA */}
              <div className="text-center py-8 border-t border-border">
                <h3 className="text-2xl font-bold text-foreground mb-2" data-testid="text-cta-heading-pitch">Ready to see your EP Score baseline?</h3>
                <p className="text-base text-muted-foreground mb-6 max-w-[500px] mx-auto">
                  Baseline in weeks. Early actions in month one. Board-ready evidence by quarter two.
                </p>
                <div className="flex items-center justify-center gap-3 no-print">
                  <Link href="/demo">
                    <Button data-testid="button-book-demo-pitch" size="lg" className="gap-2">
                      Book a Demo <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/pricing">
                    <Button data-testid="button-view-pricing-pitch" variant="outline" size="lg">
                      View Pricing
                    </Button>
                  </Link>
                </div>
                <div className="mt-6 space-y-1">
                  <p className="text-sm text-foreground font-semibold">everperform.com</p>
                  <p className="text-sm text-muted-foreground">sales@everperform.com</p>
                </div>
              </div>
            </motion.div>

            <PageFooter />
          </div>
        </div>

      </div>

      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}