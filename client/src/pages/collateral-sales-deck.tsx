import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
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
import { Link } from "wouter";
import logoIcon from "@assets/image_1770743595788.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function CollateralSalesDeck() {
  const [presenting, setPresenting] = useState(false);

  usePageMeta({
    title: "Sales Overview | Everperform",
    description: "Everperform 2-page sales overview — AI-driven performance, wellbeing, and compliance intelligence.",
    noIndex: true,
  });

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

            {/* Hero Promise */}
            <motion.div variants={fadeIn} initial="hidden" animate="visible" className="mb-10">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
                AI-Driven Workforce Intelligence
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4" data-testid="text-sales-deck-hero">
                Elevate wellbeing.<br />
                Drive sustainable performance.
              </h1>
              <p className="text-lg text-muted-foreground max-w-[700px] leading-relaxed">
                Everperform unites performance, wellbeing, and compliance data into one AI-driven platform — so leaders can see risk early, act consistently, and prove improvement over time.
              </p>
            </motion.div>

            {/* Three Pillars — Venn Diagram */}
            <div className="flex flex-col md:flex-row items-center gap-6 mb-10">
              <div className="shrink-0 w-[260px] h-[240px] mx-auto md:mx-0" data-testid="diagram-venn-sales-deck">
                <svg viewBox="0 0 500 470" className="w-full h-full">
                  <defs>
                    <filter id="sdGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <circle cx="250" cy="150" r="135" fill="hsl(var(--primary))" fillOpacity="0.7" data-testid="circle-sd-performance" />
                  <text x="250" y="108" textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "22px" }} data-testid="text-sd-circle-performance">Performance</text>
                  <text x="250" y="134" textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.8)" style={{ fontSize: "13px" }}>Measurable Outcomes</text>

                  <circle cx="150" cy="310" r="135" fill="hsl(var(--primary))" fillOpacity="0.7" data-testid="circle-sd-wellbeing" />
                  <text x="150" y="345" textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "22px" }} data-testid="text-sd-circle-wellbeing">Wellbeing</text>
                  <text x="150" y="371" textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.8)" style={{ fontSize: "13px" }}>Human Sustainability</text>

                  <circle cx="350" cy="310" r="135" fill="hsl(var(--primary))" fillOpacity="0.7" data-testid="circle-sd-compliance" />
                  <text x="350" y="345" textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "22px" }} data-testid="text-sd-circle-compliance">Compliance</text>
                  <text x="350" y="371" textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.8)" style={{ fontSize: "13px" }}>Organisational Trust</text>

                  <circle cx="250" cy="257" r="22" fill="none" stroke="white" strokeWidth="8" filter="url(#sdGlow)" data-testid="circle-sd-center-ring" />
                </svg>
              </div>

              <div className="flex-1 grid grid-cols-1 gap-4">
                {[
                  {
                    icon: Activity,
                    title: "Performance",
                    color: "text-emerald-600 dark:text-emerald-400",
                    bg: "bg-emerald-50 dark:bg-emerald-950/40",
                    desc: "Link subjective sentiment with objective data — billing, utilisation, targets — to drive clarity and accountability.",
                  },
                  {
                    icon: Heart,
                    title: "Wellbeing",
                    color: "text-violet-600 dark:text-violet-400",
                    bg: "bg-violet-50 dark:bg-violet-950/40",
                    desc: "Continuous pulse surveys and AI-driven signals detect burnout, disengagement, and psychosocial risk before they escalate.",
                  },
                  {
                    icon: Shield,
                    title: "Compliance",
                    color: "text-amber-600 dark:text-amber-400",
                    bg: "bg-amber-50 dark:bg-amber-950/40",
                    desc: "Automated evidence trail, risk registers, and board-ready reporting for WHS psychosocial safety obligations.",
                  },
                ].map((pillar) => (
                  <div key={pillar.title} className={`flex items-start gap-3 rounded-lg p-3 ${pillar.bg}`} data-testid={`card-pillar-sales-${pillar.title.toLowerCase()}`}>
                    <pillar.icon className={`h-5 w-5 ${pillar.color} mt-0.5 shrink-0`} />
                    <div>
                      <h3 className="font-bold text-foreground text-sm" data-testid={`text-pillar-sales-${pillar.title.toLowerCase()}`}>{pillar.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed" data-testid={`text-pillar-desc-sales-${pillar.title.toLowerCase()}`}>{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tagline */}
            <div className="text-center mb-10 py-5 border-y border-border">
              <p className="text-lg md:text-xl font-semibold text-foreground italic">
                "Performance drives growth. Wellbeing sustains it. Compliance protects it."
              </p>
            </div>

            {/* The Problem */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <h2 className="text-xl font-bold text-foreground" data-testid="text-gap-heading">The Performance–Wellbeing Gap</h2>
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
                  Sources: PwC, Safe Work Australia, AICD, Gartner, 2023–24
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-bold text-foreground" data-testid="text-ep-score-heading">The EP Score™</h2>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  A single metric that links performance, wellbeing and compliance across every level of your organisation. The EP Score gives leaders one number to understand, one system to act on, and one source of truth for the board.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { label: "Performance", value: "Growth", color: "border-emerald-400" },
                    { label: "Wellbeing", value: "Sustainability", color: "border-violet-400" },
                    { label: "Compliance", value: "Trust", color: "border-amber-400" },
                  ].map((item) => (
                    <div key={item.label} className={`text-center p-3 rounded-lg border-t-2 ${item.color} bg-card`}>
                      <p className="text-xs font-semibold text-foreground">{item.label}</p>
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
                <Card className="p-6 border border-border">
                  <Badge className="mb-3 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 no-default-active-elevate">
                    Safety & Wellbeing
                  </Badge>
                  <p className="text-sm text-muted-foreground mb-1">National firm, 150+ employees</p>
                  <div className="space-y-2 mt-3">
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
                </Card>
                <Card className="p-6 border border-border">
                  <Badge className="mb-3 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 no-default-active-elevate">
                    Performance & Productivity
                  </Badge>
                  <p className="text-sm text-muted-foreground mb-1">Sydney-based firm, 275 employees</p>
                  <div className="space-y-2 mt-3">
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
            </motion.div>

            {/* Key Stats Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { value: "+9%", label: "Revenue Growth" },
                { value: "–28%", label: "Risk Incidents" },
                { value: "19×", label: "Return on Investment" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-primary/5 dark:bg-primary/10" data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Testimonial */}
            <div className="bg-card border border-border rounded-xl p-6 mb-8" data-testid="text-testimonial-mannix">
              <p className="text-base text-foreground italic leading-relaxed mb-3">
                "Everperform has helped AFS bridge the gap between wellbeing and performance, enabling the firm to build on a healthy culture to raise expectations, focusing on increased performance while improving the wellbeing experience for team members, managers and partners."
              </p>
              <p className="text-sm font-semibold text-foreground">— Kate Mannix, CEO, AFS & Associates</p>
            </div>

            {/* How It Works - compact */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4" data-testid="text-how-it-works-heading">How It Works</h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {[
                  { step: "1", label: "Capture", desc: "Continuous signals from people and systems" },
                  { step: "2", label: "Analyse", desc: "AI detects patterns and emerging risks" },
                  { step: "3", label: "Act", desc: "Insight-driven recommendations for teams" },
                  { step: "4", label: "Assure", desc: "Compliance monitored and evidenced" },
                  { step: "5", label: "Learn", desc: "Outcomes refine models continuously" },
                ].map((s) => (
                  <div key={s.step} className="text-center p-3 rounded-lg bg-card border border-border">
                    <div className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">
                      {s.step}
                    </div>
                    <p className="text-sm font-semibold text-foreground">{s.label}</p>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-tight">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Overview */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4" data-testid="text-pricing-heading">Pricing</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { plan: "Standard", price: "$20", focus: "Performance & Wellbeing Analytics" },
                  { plan: "Pro", price: "$30", focus: "+ Billing & Target Tracking" },
                  { plan: "Pro+", price: "$35", focus: "+ AI Insights & Compliance" },
                  { plan: "Enterprise", price: "Custom", focus: "Full Custom Deployment" },
                ].map((p) => (
                  <Card key={p.plan} className="p-4 text-center border border-border">
                    <p className="text-sm font-bold text-foreground">{p.plan}</p>
                    <p className="text-xl font-bold text-primary mt-1">{p.price}</p>
                    <p className="text-[11px] text-muted-foreground mt-1">{p.focus}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-0.5">per seat / month</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center py-6 border-t border-border">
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