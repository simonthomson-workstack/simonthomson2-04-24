"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CollateralToolbar } from "@/components/collateral-toolbar";
import { SlidePlayer } from "@/components/slide-player";
import { salesDeckSlides } from "@/data/slides-sales-deck";
import {
  Activity,
  Shield,
  Heart,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
const logoIcon = "/assets/image_1770743595788.png";
const dashboardScreenshot = "/assets/Screenshot_2026-03-03_at_1.06.11_pm_1772503573131.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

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
            {/* Header */}
            <div className="flex items-center justify-between mb-8 print-header">
              <div className="flex items-center gap-2">
                <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
                <span className="text-xs font-normal tracking-[0.2em] text-foreground uppercase">Everperform</span>
              </div>
              <Badge variant="outline" className="text-xs tracking-wide uppercase">
                Confidential
              </Badge>
            </div>

            {/* Dark Gradient Hero */}
            <motion.div variants={fadeIn} initial="hidden" animate="visible" className="mb-10 rounded-xl overflow-hidden" style={{ background: "linear-gradient(135deg, #0a0e17 0%, #1a1040 40%, #0d2a3a 70%, #0a0e17 100%)" }}>
              <div className="relative px-8 py-10 md:px-10 md:py-12">
                <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 70% 30%, #3831FA 0%, transparent 50%), radial-gradient(circle at 30% 80%, #3EA8AE 0%, transparent 50%)" }} />
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-1">
                    <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#3EA8AE" }}>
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
                    <svg viewBox="0 0 500 470" className="w-full h-full">
                      <defs>
                        <linearGradient id="sdGradPerf" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3EA8AE" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#3831FA" stopOpacity="0.6" />
                        </linearGradient>
                        <linearGradient id="sdGradWell" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#3831FA" stopOpacity="0.6" />
                        </linearGradient>
                        <linearGradient id="sdGradComp" x1="100%" y1="100%" x2="0%" y2="0%">
                          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.7" />
                          <stop offset="100%" stopColor="#3831FA" stopOpacity="0.5" />
                        </linearGradient>
                        <filter id="sdGlow" x="-30%" y="-30%" width="160%" height="160%">
                          <feGaussianBlur stdDeviation="6" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                        <filter id="sdCircleGlow" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="12" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
                      <circle cx="250" cy="150" r="135" fill="url(#sdGradPerf)" filter="url(#sdCircleGlow)" data-testid="circle-sd-performance" />
                      <text x="250" y="108" textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "22px" }} data-testid="text-sd-circle-performance">Performance</text>
                      <text x="250" y="134" textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.7)" style={{ fontSize: "13px" }}>Measurable Outcomes</text>

                      <circle cx="150" cy="310" r="135" fill="url(#sdGradWell)" filter="url(#sdCircleGlow)" data-testid="circle-sd-wellbeing" />
                      <text x="150" y="345" textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "22px" }} data-testid="text-sd-circle-wellbeing">Wellbeing</text>
                      <text x="150" y="371" textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.7)" style={{ fontSize: "13px" }}>Human Sustainability</text>

                      <circle cx="350" cy="310" r="135" fill="url(#sdGradComp)" filter="url(#sdCircleGlow)" data-testid="circle-sd-compliance" />
                      <text x="350" y="345" textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "22px" }} data-testid="text-sd-circle-compliance">Compliance</text>
                      <text x="350" y="371" textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.7)" style={{ fontSize: "13px" }}>Organisational Trust</text>

                      <circle cx="250" cy="257" r="28" fill="none" stroke="white" strokeWidth="3" filter="url(#sdGlow)" data-testid="circle-sd-center-ring" />
                      <circle cx="250" cy="257" r="18" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
                      <text x="250" y="257" textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "14px" }}>EP</text>
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Three Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {[
                {
                  icon: Activity,
                  title: "Performance",
                  color: "text-emerald-600 dark:text-emerald-400",
                  bg: "bg-emerald-50 dark:bg-emerald-950/40",
                  borderColor: "#10b981",
                  desc: "Link subjective sentiment with objective data — billing, utilisation, targets — to drive clarity and accountability.",
                },
                {
                  icon: Heart,
                  title: "Wellbeing",
                  color: "text-violet-600 dark:text-violet-400",
                  bg: "bg-violet-50 dark:bg-violet-950/40",
                  borderColor: "#8b5cf6",
                  desc: "Continuous pulse surveys and AI-driven signals detect burnout, disengagement, and psychosocial risk before they escalate.",
                },
                {
                  icon: Shield,
                  title: "Compliance",
                  color: "text-amber-600 dark:text-amber-400",
                  bg: "bg-amber-50 dark:bg-amber-950/40",
                  borderColor: "#f59e0b",
                  desc: "Automated evidence trail, risk registers, and board-ready reporting for WHS psychosocial safety obligations.",
                },
              ].map((pillar) => (
                <div key={pillar.title} className={`rounded-lg p-4 ${pillar.bg}`} style={{ borderTop: `3px solid ${pillar.borderColor}` }} data-testid={`card-pillar-sales-${pillar.title.toLowerCase()}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <pillar.icon className={`h-5 w-5 ${pillar.color} shrink-0`} />
                    <h3 className="font-bold text-foreground text-sm" data-testid={`text-pillar-sales-${pillar.title.toLowerCase()}`}>{pillar.title}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed" data-testid={`text-pillar-desc-sales-${pillar.title.toLowerCase()}`}>{pillar.desc}</p>
                </div>
              ))}
            </div>

            {/* Gradient Divider */}
            <div className="h-px mb-10" style={{ background: "linear-gradient(90deg, transparent 0%, #3831FA 30%, #3EA8AE 70%, transparent 100%)" }} />

            {/* Platform Screenshot in Macbook Frame */}
            <div className="mb-10">
              <div className="mx-auto max-w-[700px]">
                <div className="rounded-t-xl pt-3 pb-2 px-4 flex items-center gap-2" style={{ background: "linear-gradient(180deg, #2a2a2e 0%, #1c1c20 100%)" }}>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 mx-8">
                    <div className="bg-black/30 rounded-md px-3 py-1 text-center">
                      <span className="text-[10px] text-slate-400">app.everperform.com</span>
                    </div>
                  </div>
                </div>
                <div className="rounded-b-xl overflow-hidden border border-slate-700/30" style={{ background: "#1c1c20" }}>
                  <img
                    src={dashboardScreenshot}
                    alt="Everperform Platform Dashboard"
                    className="w-full h-auto"
                    data-testid="img-dashboard-screenshot"
                  />
                </div>
              </div>
              <p className="text-center text-xs text-muted-foreground mt-3 italic">The Everperform platform — unified performance, wellbeing, and compliance intelligence</p>
            </div>

            {/* Gradient Divider */}
            <div className="h-px mb-10" style={{ background: "linear-gradient(90deg, transparent 0%, #3EA8AE 30%, #3831FA 70%, transparent 100%)" }} />

            {/* Tagline */}
            <div className="text-center mb-10 py-5 rounded-lg" style={{ background: "linear-gradient(135deg, rgba(56,49,250,0.05) 0%, rgba(62,168,174,0.05) 100%)" }}>
              <p className="text-lg md:text-xl font-semibold text-foreground italic">
                "Performance drives growth. Wellbeing sustains it. Compliance protects it."
              </p>
            </div>

            {/* The Problem */}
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
                  <Zap className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-bold text-foreground" data-testid="text-ep-score-heading">The EP Score</h2>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  A single metric that links performance, wellbeing and compliance across every level of your organisation. The EP Score gives leaders one number to understand, one system to act on, and one source of truth for the board.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { label: "Performance", value: "Growth", gradient: "linear-gradient(135deg, #10b981, #3EA8AE)" },
                    { label: "Wellbeing", value: "Sustainability", gradient: "linear-gradient(135deg, #8b5cf6, #3831FA)" },
                    { label: "Compliance", value: "Trust", gradient: "linear-gradient(135deg, #f59e0b, #ef4444)" },
                  ].map((item) => (
                    <div key={item.label} className="text-center p-3 rounded-lg bg-card relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: item.gradient }} />
                      <p className="text-xs font-semibold text-foreground mt-1">{item.label}</p>
                      <p className="text-[11px] text-muted-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>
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
            {/* Header repeat */}
            <div className="flex items-center justify-between mb-8 print-header">
              <div className="flex items-center gap-2">
                <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
                <span className="text-xs font-normal tracking-[0.2em] text-foreground uppercase">Everperform</span>
              </div>
              <Badge variant="outline" className="text-xs tracking-wide uppercase">
                Confidential
              </Badge>
            </div>

            {/* Proof of Impact */}
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-proof-heading">Proof of Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Card className="p-0 border border-border overflow-hidden">
                  <div className="h-1.5" style={{ background: "linear-gradient(90deg, #10b981, #3EA8AE)" }} />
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
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                          <span className="text-sm text-foreground">{r.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
                <Card className="p-0 border border-border overflow-hidden">
                  <div className="h-1.5" style={{ background: "linear-gradient(90deg, #3831FA, #3EA8AE)" }} />
                  <div className="p-6">
                    <Badge className="mb-3 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 no-default-active-elevate">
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
                          <CheckCircle2 className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                          <span className="text-sm text-foreground">{r.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>

            {/* Key Stats Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { value: "+9%", label: "Revenue Growth", gradient: "linear-gradient(135deg, rgba(16,185,129,0.1), rgba(62,168,174,0.1))" },
                { value: "-28%", label: "Risk Incidents", gradient: "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(56,49,250,0.1))" },
                { value: "19x", label: "Return on Investment", gradient: "linear-gradient(135deg, rgba(245,158,11,0.1), rgba(239,68,68,0.1))" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-5 rounded-xl" style={{ background: stat.gradient }} data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <p className="text-3xl md:text-4xl font-extrabold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Gradient Divider */}
            <div className="h-px mb-8" style={{ background: "linear-gradient(90deg, transparent 0%, #3831FA 30%, #3EA8AE 70%, transparent 100%)" }} />

            {/* Testimonial */}
            <div className="rounded-xl p-6 mb-8 relative overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(56,49,250,0.05) 0%, rgba(62,168,174,0.05) 100%)" }} data-testid="text-testimonial-mannix">
              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: "linear-gradient(180deg, #3831FA, #3EA8AE)" }} />
              <p className="text-base text-foreground italic leading-relaxed mb-3 pl-4">
                "Everperform has helped AFS bridge the gap between wellbeing and performance, enabling the firm to build on a healthy culture to raise expectations, focusing on increased performance while improving the wellbeing experience for team members, managers and partners."
              </p>
              <p className="text-sm font-semibold text-foreground pl-4">— Kate Mannix, CEO, AFS & Associates</p>
            </div>

            {/* How It Works - Dark themed */}
            <div className="mb-8 rounded-xl overflow-hidden" style={{ background: "linear-gradient(135deg, #0a0e17 0%, #1a1040 50%, #0d2a3a 100%)" }}>
              <div className="px-6 py-8 md:px-8">
                <h2 className="text-xl font-bold text-white mb-6" data-testid="text-how-it-works-heading">How It Works</h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {[
                    { step: "1", label: "Capture", desc: "Continuous signals from people and systems", color: "#3EA8AE" },
                    { step: "2", label: "Analyse", desc: "AI detects patterns and emerging risks", color: "#3831FA" },
                    { step: "3", label: "Act", desc: "Insight-driven recommendations for teams", color: "#8b5cf6" },
                    { step: "4", label: "Assure", desc: "Compliance monitored and evidenced", color: "#f59e0b" },
                    { step: "5", label: "Learn", desc: "Outcomes refine models continuously", color: "#10b981" },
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

            {/* Pricing Overview */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4" data-testid="text-pricing-heading">Pricing</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { plan: "Standard", price: "$20", focus: "Performance & Wellbeing Analytics", gradient: "linear-gradient(135deg, #3EA8AE, #10b981)" },
                  { plan: "Pro", price: "$30", focus: "+ Billing & Target Tracking", gradient: "linear-gradient(135deg, #3831FA, #3EA8AE)" },
                  { plan: "Pro+", price: "$35", focus: "+ AI Insights & Compliance", gradient: "linear-gradient(135deg, #8b5cf6, #3831FA)" },
                  { plan: "Enterprise", price: "Custom", focus: "Full Custom Deployment", gradient: "linear-gradient(135deg, #f59e0b, #ef4444)" },
                ].map((p) => (
                  <Card key={p.plan} className="p-0 text-center border border-border overflow-hidden">
                    <div className="h-1" style={{ background: p.gradient }} />
                    <div className="p-4">
                      <p className="text-sm font-bold text-foreground">{p.plan}</p>
                      <p className="text-xl font-bold text-primary mt-1">{p.price}</p>
                      <p className="text-[11px] text-muted-foreground mt-1">{p.focus}</p>
                      <p className="text-[10px] text-muted-foreground/60 mt-0.5">per seat / month</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center py-6 rounded-xl" style={{ background: "linear-gradient(135deg, rgba(56,49,250,0.05) 0%, rgba(62,168,174,0.05) 100%)" }}>
              <h3 className="text-lg font-bold text-foreground mb-2">Ready to see your EP Score baseline?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Baseline in weeks. Early actions in month one. Board-ready evidence by quarter two.
              </p>
              <div className="flex items-center justify-center gap-3 no-print">
                <Link href="/demo">
                  <Button data-testid="button-book-demo-sales-deck" className="gap-2">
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