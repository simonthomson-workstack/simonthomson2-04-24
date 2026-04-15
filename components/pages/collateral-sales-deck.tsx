"use client";

import { useState, useRef, useEffect } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CollateralToolbar } from "@/components/collateral-toolbar";
import { SlidePlayer } from "@/components/slide-player";
import { salesDeckSlides } from "@/data/slides-sales-deck";
import { DashboardHeroGraphic } from "@/components/dashboard-hero-graphic";
import {
  Activity,
  Shield,
  Heart,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Zap,
  TrendingUp,
  Brain,
  ShieldCheck,
  Building2,
  Users,
  User,
  Gauge,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
const logoIcon = "/assets/image_1770743595788.png";
const macbookFrame = "/assets/Macbook_Pro_Max_14_with_transparent_background_1773610459899.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function useContainerScale(nativeWidth: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const sync = () => {
      const s = container.offsetWidth / nativeWidth;
      inner.style.transform = `scale(${s})`;
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(container);
    return () => observer.disconnect();
  }, [nativeWidth]);

  return { containerRef, innerRef };
}

function VennDiagram() {
  const [active, setActive] = useState<string | null>(null);
  const pillars = [
    { id: "performance", label: "Performance", sub: "Measurable Outcomes", cx: 250, cy: 150, color: "#6C47FF", metric: "+23%", metricLabel: "productivity gain" },
    { id: "wellbeing", label: "Wellbeing", sub: "Human Sustainability", cx: 150, cy: 310, color: "#1DB4A2", metric: "-28%", metricLabel: "risk indicators" },
    { id: "compliance", label: "Compliance", sub: "Organisational Trust", cx: 350, cy: 310, color: "#E8734A", metric: "100%", metricLabel: "audit-ready" },
  ];

  return (
    <div className="relative">
      <svg viewBox="0 0 500 470" className="w-full h-full">
        <defs>
          {pillars.map((p) => (
            <radialGradient key={p.id} id={`sdGrad-${p.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={p.color} stopOpacity={active === p.id ? "0.5" : "0.3"} />
              <stop offset="100%" stopColor={p.color} stopOpacity={active === p.id ? "0.2" : "0.08"} />
            </radialGradient>
          ))}
        </defs>
        {pillars.map((p) => (
          <g key={p.id} onMouseEnter={() => setActive(p.id)} onMouseLeave={() => setActive(null)} className="cursor-pointer">
            <circle
              cx={p.cx} cy={p.cy} r={135}
              fill={`url(#sdGrad-${p.id})`}
              stroke={p.color}
              strokeWidth={active === p.id ? 2 : 0.5}
              strokeOpacity={active === p.id ? 0.8 : 0.3}
              style={{ transition: "all 0.3s ease" }}
              data-testid={`circle-sd-${p.id}`}
            />
            <text x={p.cx} y={p.cy - 20} textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "20px" }} data-testid={`text-sd-circle-${p.id}`}>
              {p.label}
            </text>
            <text x={p.cx} y={p.cy + 6} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.6)" style={{ fontSize: "12px" }}>
              {p.sub}
            </text>
            {active === p.id && (
              <>
                <text x={p.cx} y={p.cy + 30} textAnchor="middle" dominantBaseline="middle" fill={p.color} fontWeight="bold" style={{ fontSize: "18px" }}>
                  {p.metric}
                </text>
                <text x={p.cx} y={p.cy + 48} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.5)" style={{ fontSize: "10px" }}>
                  {p.metricLabel}
                </text>
              </>
            )}
          </g>
        ))}
        <circle cx="250" cy="257" r="28" fill="none" stroke="white" strokeWidth="2.5" strokeOpacity="0.6" data-testid="circle-sd-center-ring" />
        <circle cx="250" cy="257" r="18" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <text x="250" y="257" textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "14px" }}>EP</text>
      </svg>
    </div>
  );
}

function MacBookDashboard() {
  const { containerRef, innerRef } = useContainerScale(1080);

  return (
    <div className="relative mx-auto max-w-[700px]">
      <div className="relative">
        <img
          src={macbookFrame}
          alt="MacBook Pro"
          className="relative z-0 w-full h-auto pointer-events-none select-none"
          draggable={false}
        />
        <div
          ref={containerRef}
          className="absolute z-10 overflow-hidden"
          style={{
            top: "4.87%",
            left: "15.58%",
            width: "68.84%",
            height: "80.44%",
            borderRadius: "2% / 3.1%",
            background: "#ffffff",
          }}
        >
          <div ref={innerRef} style={{ width: 1080, height: 756, transformOrigin: "top left" }}>
            <DashboardHeroGraphic />
          </div>
        </div>
      </div>
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-violet-500/8 rounded-full blur-[40px]" />
    </div>
  );
}

function EPScoreHierarchy() {
  const teams = [
    { name: "Engineering", score: 84, trend: "+3", color: "#6C47FF" },
    { name: "Sales", score: 79, trend: "+5", color: "#1DB4A2" },
    { name: "Operations", score: 91, trend: "+2", color: "#E8734A" },
  ];

  return (
    <div className="space-y-3">
      <div className="bg-card border border-border rounded-xl p-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "linear-gradient(90deg, #6C47FF, #1DB4A2, #E8734A)" }} />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(108,71,255,0.1)" }}>
              <Building2 className="h-4 w-4" style={{ color: "#6C47FF" }} />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Organisation EP Score</p>
              <p className="text-[10px] text-muted-foreground">Aggregate across all teams</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-extrabold" style={{ color: "#6C47FF" }} data-testid="text-org-ep-score">87</p>
            <p className="text-[10px] text-emerald-500 font-semibold">+3.2 this quarter</p>
          </div>
        </div>
        <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
          <div className="h-full rounded-full" style={{ width: "87%", background: "linear-gradient(90deg, #6C47FF, #1DB4A2)" }} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {teams.map((team) => (
          <div key={team.name} className="bg-card border border-border rounded-lg p-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: team.color }} />
            <div className="flex items-center gap-1.5 mb-1.5">
              <Users className="h-3 w-3 text-muted-foreground" />
              <p className="text-[10px] font-semibold text-foreground">{team.name}</p>
            </div>
            <p className="text-lg font-extrabold" style={{ color: team.color }}>{team.score}</p>
            <p className="text-[9px] text-emerald-500 font-semibold">{team.trend} pts</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-1 py-1">
        <div className="flex -space-x-1.5">
          {[0,1,2,3].map((i) => (
            <div key={i} className="w-5 h-5 rounded-full bg-muted border-2 border-background flex items-center justify-center">
              <User className="h-2.5 w-2.5 text-muted-foreground" />
            </div>
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground ml-1.5">Individual scores roll up to teams, then to the organisation</p>
      </div>
    </div>
  );
}

export default function CollateralSalesDeck() {
  const [presenting, setPresenting] = useState(false);
  return (
    <div className="min-h-screen bg-background dark:bg-slate-950">
      <div className="no-print">
        <Navigation />
      </div>
      <CollateralToolbar title="2-Page Sales Overview" onPresent={() => setPresenting(true)} />
      <SlidePlayer slides={salesDeckSlides} deckTitle="2-Page Sales Overview" isOpen={presenting} onClose={() => setPresenting(false)} />

      <div id="collateral-content" className="collateral-print-area">
        {/* PAGE 1 */}
        <div className="collateral-page">
          <div className="max-w-[900px] mx-auto px-6 py-10 md:px-10 md:py-14">
            <div className="flex items-center justify-between mb-8 print-header">
              <div className="flex items-center gap-2">
                <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
                <span className="text-xs font-normal tracking-[0.2em] text-foreground uppercase">Everperform</span>
              </div>
              <Badge variant="outline" className="text-xs tracking-wide uppercase">
                Confidential
              </Badge>
            </div>

            <motion.div variants={fadeIn} initial="hidden" animate="visible" className="mb-10 rounded-xl overflow-hidden" style={{ background: "linear-gradient(135deg, #0a0e17 0%, #1a1040 40%, #0d2a3a 70%, #0a0e17 100%)" }}>
              <div className="relative px-8 py-10 md:px-10 md:py-12">
                <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 70% 30%, #6C47FF 0%, transparent 50%), radial-gradient(circle at 30% 80%, #1DB4A2 0%, transparent 50%)" }} />
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-1">
                    <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#1DB4A2" }}>
                      AI-Driven Workforce Intelligence
                    </p>
                    <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4" data-testid="text-sales-deck-hero">
                      Elevate wellbeing.<br />
                      Drive sustainable performance.
                    </h1>
                    <p className="text-base text-slate-300 max-w-[500px] leading-relaxed">
                      Everperform unites performance, wellbeing, and compliance data into one AI-driven platform — so leaders can see risk early, act consistently, and prove improvement over time.
                    </p>
                  </div>
                  <div className="shrink-0 w-[220px] h-[200px]" data-testid="diagram-venn-sales-deck">
                    <VennDiagram />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {[
                {
                  icon: Activity,
                  title: "Performance",
                  color: "#6C47FF",
                  metric: "+23%",
                  metricLabel: "productivity gain",
                  desc: "Link subjective sentiment with objective data — billing, utilisation, targets — to drive clarity and accountability.",
                },
                {
                  icon: Heart,
                  title: "Wellbeing",
                  color: "#1DB4A2",
                  metric: "-28%",
                  metricLabel: "risk indicators",
                  desc: "Continuous pulse surveys and AI-driven signals detect burnout, disengagement, and psychosocial risk before they escalate.",
                },
                {
                  icon: Shield,
                  title: "Compliance",
                  color: "#E8734A",
                  metric: "100%",
                  metricLabel: "audit-ready",
                  desc: "Automated evidence trail, risk registers, and board-ready reporting for WHS psychosocial safety obligations.",
                },
              ].map((pillar) => (
                <motion.div
                  key={pillar.title}
                  variants={fadeIn}
                  className="rounded-xl p-5 bg-card border border-border relative overflow-hidden group hover:shadow-md transition-shadow"
                  data-testid={`card-pillar-sales-${pillar.title.toLowerCase()}`}
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: pillar.color }} />
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${pillar.color}15` }}>
                      <pillar.icon className="h-4 w-4" style={{ color: pillar.color }} />
                    </div>
                    <h3 className="font-bold text-foreground text-sm" data-testid={`text-pillar-sales-${pillar.title.toLowerCase()}`}>{pillar.title}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3" data-testid={`text-pillar-desc-sales-${pillar.title.toLowerCase()}`}>{pillar.desc}</p>
                  <div className="flex items-baseline gap-1.5 pt-2 border-t border-border">
                    <span className="text-lg font-extrabold" style={{ color: pillar.color }}>{pillar.metric}</span>
                    <span className="text-[10px] text-muted-foreground">{pillar.metricLabel}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="h-px mb-10" style={{ background: "linear-gradient(90deg, transparent 0%, #6C47FF 30%, #1DB4A2 70%, transparent 100%)" }} />

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10" data-testid="section-dashboard-preview">
              <MacBookDashboard />
              <p className="text-center text-xs text-muted-foreground mt-4 italic">The Everperform platform — unified performance, wellbeing, and compliance intelligence</p>
            </motion.div>

            <div className="h-px mb-10" style={{ background: "linear-gradient(90deg, transparent 0%, #1DB4A2 30%, #6C47FF 70%, transparent 100%)" }} />

            <div className="text-center mb-10 py-5 rounded-xl" style={{ background: "linear-gradient(135deg, rgba(108,71,255,0.04) 0%, rgba(29,180,162,0.04) 100%)" }}>
              <p className="text-lg md:text-xl font-semibold text-foreground italic">
                "Performance drives growth. Wellbeing sustains it. Compliance protects it."
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <h2 className="text-xl font-bold text-foreground" data-testid="text-gap-heading">The Performance-Wellbeing Gap</h2>
                </div>
                <ul className="space-y-2.5">
                  {[
                    "$17B lost annually to absenteeism and presenteeism",
                    "1 in 5 directors unaware of psychosocial liability",
                    "74% of firms manage people risk reactively",
                    "Data fragmented across HR, finance and WHS systems",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground mt-3 italic">
                  Sources: PwC, Safe Work Australia, AICD, Gartner, 2023-24
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Gauge className="h-5 w-5" style={{ color: "#6C47FF" }} />
                  <h2 className="text-xl font-bold text-foreground" data-testid="text-ep-score-heading">The EP Score</h2>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  A single metric that links performance, wellbeing and compliance across every level of your organisation. The EP Score gives leaders one number to understand, one system to act on, and one source of truth for the board.
                </p>
                <EPScoreHierarchy />
              </div>
            </div>

            <p className="text-center text-xs text-muted-foreground mt-4">
              Page 1 of 2 &nbsp;|&nbsp; everperform.com &nbsp;|&nbsp; sales@everperform.com
            </p>
          </div>
        </div>

        {/* PAGE 2 */}
        <div className="collateral-page">
          <div className="max-w-[900px] mx-auto px-6 py-10 md:px-10 md:py-14">
            <div className="flex items-center justify-between mb-8 print-header">
              <div className="flex items-center gap-2">
                <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
                <span className="text-xs font-normal tracking-[0.2em] text-foreground uppercase">Everperform</span>
              </div>
              <Badge variant="outline" className="text-xs tracking-wide uppercase">
                Confidential
              </Badge>
            </div>

            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-proof-heading">Proof of Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Card className="p-0 border border-border overflow-hidden rounded-xl">
                  <div className="h-1.5" style={{ background: "linear-gradient(90deg, #1DB4A2, #6C47FF)" }} />
                  <div className="p-6">
                    <Badge className="mb-3 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 no-default-active-elevate">
                      Safety & Wellbeing
                    </Badge>
                    <p className="text-sm text-muted-foreground mb-1">National firm, 150+ employees</p>
                    <div className="space-y-2 mt-3">
                      {[
                        { text: "21 employees identified with risk signals", stat: "21" },
                        { text: "28% reduction in risk indicators", stat: "28%" },
                        { text: "Estimated cost saving: $681,750+", stat: "$681K+" },
                      ].map((r) => (
                        <div key={r.text} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "#1DB4A2" }} />
                          <span className="text-sm text-foreground">{r.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
                <Card className="p-0 border border-border overflow-hidden rounded-xl">
                  <div className="h-1.5" style={{ background: "linear-gradient(90deg, #6C47FF, #1DB4A2)" }} />
                  <div className="p-6">
                    <Badge className="mb-3 bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300 no-default-active-elevate">
                      Performance & Productivity
                    </Badge>
                    <p className="text-sm text-muted-foreground mb-1">Sydney-based firm, 275 employees</p>
                    <div className="space-y-2 mt-3">
                      {[
                        { text: "Revenue uplift: $3.05M", stat: "$3.05M" },
                        { text: "High performers up: +14.06%", stat: "+14%" },
                        { text: "Underperformance down: -28.33%", stat: "-28%" },
                        { text: "ROI: 16.46x", stat: "16.46x" },
                      ].map((r) => (
                        <div key={r.text} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "#6C47FF" }} />
                          <span className="text-sm text-foreground">{r.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { value: "+9%", label: "Revenue Growth", color: "#1DB4A2" },
                { value: "-28%", label: "Risk Incidents", color: "#6C47FF" },
                { value: "19x", label: "Return on Investment", color: "#E8734A" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-5 rounded-xl bg-card border border-border relative overflow-hidden" data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: stat.color }} />
                  <p className="text-3xl md:text-4xl font-extrabold mt-1" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="h-px mb-8" style={{ background: "linear-gradient(90deg, transparent 0%, #6C47FF 30%, #1DB4A2 70%, transparent 100%)" }} />

            <div className="rounded-xl p-6 mb-8 relative overflow-hidden bg-card border border-border" data-testid="text-testimonial-mannix">
              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: "linear-gradient(180deg, #6C47FF, #1DB4A2)" }} />
              <p className="text-base text-foreground italic leading-relaxed mb-3 pl-4">
                "Everperform has helped AFS bridge the gap between wellbeing and performance, enabling the firm to build on a healthy culture to raise expectations, focusing on increased performance while improving the wellbeing experience for team members, managers and partners."
              </p>
              <p className="text-sm font-semibold text-foreground pl-4">— Kate Mannix, CEO, AFS & Associates</p>
            </div>

            <div className="mb-8 rounded-xl overflow-hidden" style={{ background: "linear-gradient(135deg, #0a0e17 0%, #1a1040 50%, #0d2a3a 100%)" }}>
              <div className="px-6 py-8 md:px-8">
                <h2 className="text-xl font-bold text-white mb-6" data-testid="text-how-it-works-heading">How It Works</h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {[
                    { step: "1", label: "Capture", desc: "Continuous signals from people and systems", color: "#1DB4A2" },
                    { step: "2", label: "Analyse", desc: "AI detects patterns and emerging risks", color: "#6C47FF" },
                    { step: "3", label: "Act", desc: "Insight-driven recommendations for teams", color: "#8b5cf6" },
                    { step: "4", label: "Assure", desc: "Compliance monitored and evidenced", color: "#E8734A" },
                    { step: "5", label: "Learn", desc: "Outcomes refine models continuously", color: "#1DB4A2" },
                  ].map((s) => (
                    <div key={s.step} className="text-center p-3 rounded-lg relative" style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${s.color}30` }}>
                      <div className="w-8 h-8 rounded-full text-white text-xs font-bold flex items-center justify-center mx-auto mb-2" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}80)`, boxShadow: `0 0 12px ${s.color}40` }}>
                        {s.step}
                      </div>
                      <p className="text-sm font-semibold text-white">{s.label}</p>
                      <p className="text-[11px] text-slate-400 mt-1 leading-tight">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4" data-testid="text-pricing-heading">Pricing</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { plan: "Standard", price: "$20", focus: "Performance & Wellbeing Analytics", color: "#1DB4A2" },
                  { plan: "Pro", price: "$30", focus: "+ Billing & Target Tracking", color: "#6C47FF" },
                  { plan: "Pro+", price: "$35", focus: "+ AI Insights & Compliance", color: "#8b5cf6" },
                  { plan: "Enterprise", price: "Custom", focus: "Full Custom Deployment", color: "#E8734A" },
                ].map((p) => (
                  <Card key={p.plan} className="p-0 text-center border border-border overflow-hidden rounded-xl">
                    <div className="h-[3px]" style={{ background: p.color }} />
                    <div className="p-4">
                      <p className="text-sm font-bold text-foreground">{p.plan}</p>
                      <p className="text-xl font-bold mt-1" style={{ color: p.color }}>{p.price}</p>
                      <p className="text-[11px] text-muted-foreground mt-1">{p.focus}</p>
                      <p className="text-[10px] text-muted-foreground/60 mt-0.5">per seat / month</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div className="text-center py-6 rounded-xl bg-card border border-border relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "linear-gradient(90deg, #6C47FF, #1DB4A2, #E8734A)" }} />
              <h3 className="text-lg font-bold text-foreground mb-2">Ready to see your EP Score baseline?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Baseline in weeks. Early actions in month one. Board-ready evidence by quarter two.
              </p>
              <div className="flex items-center justify-center gap-3 no-print">
                <Link href="/demo">
                  <Button data-testid="button-book-demo-sales-deck" className="gap-2" style={{ background: "#6C47FF" }}>
                    Book a Demo <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button data-testid="button-view-pricing-sales-deck" variant="outline">
                    View Pricing
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                everperform.com &nbsp;|&nbsp; sales@everperform.com
              </p>
            </div>

            <p className="text-center text-xs text-muted-foreground mt-4">
              Page 2 of 2 &nbsp;|&nbsp; © Everperform Pty Ltd 2026. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}
