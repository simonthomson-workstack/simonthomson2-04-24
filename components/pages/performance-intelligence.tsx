"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  DollarSign,
  Target,
  User,
  MessageCircle,
  FileText,
  ClipboardList,
  Zap,
  Lightbulb,
  Flame,
  LogOut,
  UserX,
  Users,
  Building2,
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Activity,
  BrainCircuit,
  Gauge,
  ChartBar,
  ChevronDown,
} from "lucide-react";

const sectionNavItems = [
  { id: "quadrant", label: "Performance × Wellbeing" },
  { id: "convergence", label: "Data Convergence" },
  { id: "org-metrics", label: "Organisation Metrics" },
  { id: "scatter", label: "Risk Scatter" },
  { id: "profiles", label: "Individual Intelligence" },
  { id: "decisions", label: "Decision Layers" },
];

const objectiveData = [
  { icon: Clock, title: "Time Data", desc: "Productive hours, downtime, client-facing vs internal. Utilisation rates by week, month, quarter.", shortLabel: "Time" },
  { icon: DollarSign, title: "Billing Data", desc: "Revenue-earning hours, WIP, realization rates. Internal cost centre allocation for non-billing roles.", shortLabel: "Billing" },
  { icon: Target, title: "Targets Data", desc: "Expected output metrics — e.g. 1,300 of 1,700 billable hours/yr for accountants. Progress-to-target ratios.", shortLabel: "Targets" },
  { icon: User, title: "Employee Data", desc: "Availability, FTE status, sick leave consumed, holiday leave taken, hours worked, overtime patterns.", shortLabel: "Employee" },
];

const subjectiveData = [
  { icon: MessageCircle, title: "Pulse Responses", desc: "Weekly individual sentiment signals across wellbeing, workload, role clarity, team dynamics, and purpose.", shortLabel: "Pulse" },
  { icon: FileText, title: "Comments & Notes", desc: "Open-text responses, manager conversation notes, action item narratives. Rich qualitative context.", shortLabel: "Comments" },
  { icon: ClipboardList, title: "Performance Reviews", desc: "Structured performance management reports, goal assessments, development conversations.", shortLabel: "Reviews" },
  { icon: Zap, title: "Action Items & Interventions", desc: "Manager actions taken, escalations logged, support provided. Full audit trail of care and response.", shortLabel: "Actions" },
];

const convergenceInsights: Record<string, { title: string; finding: string; action: string }> = {
  "0-0": { title: "Utilisation vs Sentiment", finding: "Sarah logs 48hr weeks but her pulse shows declining energy and rising workload concern.", action: "Flag for workload review — high output masking unsustainable pace." },
  "0-1": { title: "Hours vs Narrative", finding: "Comments reveal 'staying late to fix others' work' — overtime isn't ambition, it's dysfunction.", action: "Investigate team dynamics and redistribute workload." },
  "0-2": { title: "Time vs Reviews", finding: "Performance reviews say 'exceeds expectations' but time data shows 52hr average weeks.", action: "Reframe 'exceeding expectations' as potential burnout indicator." },
  "0-3": { title: "Hours vs Interventions", finding: "No manager actions recorded despite 3 consecutive weeks of overtime spikes.", action: "Alert manager — intervention gap detected." },
  "1-0": { title: "Revenue vs Wellbeing", finding: "Top 3 billers all show declining wellbeing. Revenue is strong but the people creating it aren't.", action: "Leadership briefing: revenue sustainability at risk." },
  "1-1": { title: "Billing vs Commentary", finding: "High-billing team member comments: 'I can't keep this up.' Revenue target at risk.", action: "Proactive wellbeing check and workload rebalancing." },
  "1-2": { title: "Revenue vs Reviews", finding: "Review says 'strong contributor' but billing data shows 30% drop in last quarter.", action: "Investigate — are they shifting to non-billable work or disengaging?" },
  "1-3": { title: "Billing vs Actions", finding: "3 support actions logged for a team member whose billing is 140% of target.", action: "Good management — proactive care even for top performers." },
  "2-0": { title: "Target vs Pulse", finding: "62% to target with pulse score of 8.4. Happy but underperforming.", action: "Not a wellbeing issue — explore role clarity and motivation." },
  "2-1": { title: "Targets vs Notes", finding: "Manager notes show 'waiting for direction' — target gap is a leadership gap.", action: "Address clarity of expectations and goal-setting cadence." },
  "2-2": { title: "Target vs Review", finding: "Performance review rates 'on track' despite being 38% below target.", action: "Calibration issue — reviews don't match objective data." },
  "2-3": { title: "Target vs Actions", finding: "Zero interventions for someone 40% below target for 8 weeks.", action: "Critical gap — underperformance unaddressed. Escalate to manager." },
  "3-0": { title: "Leave vs Sentiment", finding: "Sick leave doubled in 8 weeks. Pulse shows workload score dropping from 7.2 to 4.1.", action: "Psychosocial risk flag — WHS obligation to intervene." },
  "3-1": { title: "Employee vs Notes", finding: "Manager notes: 'seems fine in meetings.' But leave patterns tell a different story.", action: "Surface the disconnect — qualitative perception vs quantitative reality." },
  "3-2": { title: "Leave vs Reviews", finding: "Review says 'reliable team member' — but 12 sick days in the last quarter.", action: "Look beyond performance reviews. Attendance data reveals wellbeing risk." },
  "3-3": { title: "Employee vs Interventions", finding: "4 interventions logged, sick leave still climbing. Current approach isn't working.", action: "Escalate — different support pathway needed. Consider EAP referral." },
};

const metricCombinations = [
  { formula: "Billed Hours", op: "×", formula2: "EP Score", desc: "Correlate revenue productivity with individual sentiment. Identify who's producing at the cost of their wellbeing.", audience: "Partners / Directors", icon: Clock, color: "text-blue-500", bgColor: "bg-blue-500", insight: "Team averaging 42 billable hrs/wk with EP Score 6.8. Three individuals above 50 hrs showing score decline.", sparkline: [65, 72, 68, 74, 80, 78, 85, 82, 76, 71, 68, 62] },
  { formula: "% Target", op: "×", formula2: "Wellbeing", desc: "Map target achievement against wellbeing trends. Surface sustainable vs unsustainable performance.", audience: "Team Leaders", icon: Target, color: "text-emerald-500", bgColor: "bg-emerald-500", insight: "78% hitting target, but only 38% sustainably. 4 team members above 110% with declining wellbeing scores.", sparkline: [55, 58, 62, 60, 65, 70, 72, 68, 64, 60, 58, 55] },
  { formula: "Overtime", op: "×", formula2: "Engagement", desc: "Track whether extra hours correlate with passion or pressure. Distinguish voluntary stretch from overload.", audience: "HR / People Team", icon: TrendingUp, color: "text-amber-500", bgColor: "bg-amber-500", insight: "Overtime up 18% this quarter. Engagement stable for 60%, but dropping sharply for the top 15% of overtime workers.", sparkline: [40, 42, 45, 48, 52, 55, 58, 62, 65, 68, 72, 75] },
  { formula: "Sick Leave", op: "×", formula2: "Workload Score", desc: "Early-warning system: rising absence + declining workload sentiment = intervention needed now.", audience: "Managers", icon: AlertTriangle, color: "text-rose-500", bgColor: "bg-rose-500", insight: "3 individuals showing correlation: sick days doubled in 8 weeks while workload sentiment dropped below 4.0.", sparkline: [20, 22, 25, 28, 35, 40, 48, 55, 60, 65, 72, 78] },
  { formula: "Utilisation", op: "×", formula2: "Role Clarity", desc: "High utilisation + low role clarity = inefficiency risk. People working hard on the wrong things.", audience: "Operations", icon: Gauge, color: "text-violet-500", bgColor: "bg-violet-500", insight: "82% average utilisation, but role clarity sits at 5.2/10 for junior staff. Effort without alignment wastes capacity.", sparkline: [70, 72, 75, 78, 80, 82, 80, 78, 76, 74, 72, 70] },
  { formula: "Revenue/FTE", op: "×", formula2: "Team Health", desc: "Board-level view: revenue per head mapped against team health index. Is growth sustainable?", audience: "Board / CxO", icon: ChartBar, color: "text-cyan-500", bgColor: "bg-cyan-500", insight: "Revenue/FTE up 12% YoY, but team health index down 1.4 points. Growth is real but may not be repeatable.", sparkline: [60, 62, 65, 68, 70, 72, 75, 73, 70, 68, 65, 63] },
];

const gauges = [
  { value: "82%", label: "Utilisation", sub: "Target: 78%", color: "text-primary", stroke: "hsl(var(--chart-1))", offset: 42.7 },
  { value: "7.2", label: "EP Score", sub: "↓ 0.4 this month", color: "text-accent", stroke: "hsl(var(--chart-2))", offset: 64.1 },
  { value: "3", label: "At Risk", sub: "of 24 people", color: "text-primary/70", stroke: "hsl(var(--chart-4))", offset: 160 },
  { value: "85%", label: "Target Progress", sub: "YTD billable hrs", color: "text-accent", stroke: "hsl(var(--chart-3))", offset: 32 },
  { value: "4.2", label: "Avg Sick Days", sub: "Per person / qtr", color: "text-destructive", stroke: "hsl(var(--chart-5))", offset: 150 },
];

const quadrantDots = [
  { color: "bg-destructive", top: "18%", left: "72%", size: 18, tip: "Sarah M. — 112% target, WB 8.1 → declining" },
  { color: "bg-destructive", top: "12%", left: "82%", size: 15, tip: "James K. — 118% target, 52hr avg week" },
  { color: "bg-destructive", top: "22%", left: "88%", size: 20, tip: "Priya S. — 125% target, WB dropped 2.1 pts" },
  { color: "bg-destructive", top: "8%", left: "76%", size: 14, tip: "Tom R. — 105% target, 3 sick days this month" },
  { color: "bg-primary/60", top: "15%", left: "18%", size: 15, tip: "Alex D. — 62% target, WB 8.4, low engagement" },
  { color: "bg-primary/60", top: "20%", left: "28%", size: 16, tip: "Lisa T. — 58% target, WB 7.9, role clarity low" },
  { color: "bg-primary/60", top: "10%", left: "14%", size: 14, tip: "Mark W. — 55% target, WB 8.8, overqualified" },
  { color: "bg-destructive/70", top: "78%", left: "15%", size: 18, tip: "Chris B. — 45% target, WB 3.2, no actions taken" },
  { color: "bg-destructive/70", top: "85%", left: "22%", size: 15, tip: "Emma L. — 52% target, WB 4.1, leave increasing" },
  { color: "bg-destructive/70", top: "72%", left: "30%", size: 16, tip: "David H. — 60% target, WB 4.8, flagged twice" },
  { color: "bg-primary", top: "75%", left: "78%", size: 16, tip: "Rachel N. — 98% target, WB 4.5, overtime 12hr/wk" },
  { color: "bg-primary", top: "82%", left: "85%", size: 19, tip: "Jordan P. — 106% target, WB 3.8, 'struggling' flag" },
  { color: "bg-primary", top: "68%", left: "72%", size: 15, tip: "Nina F. — 92% target, WB 5.1, no leave taken" },
  { color: "bg-accent", top: "42%", left: "48%", size: 15, tip: "Sam R. — 88% target, WB 7.4, stable" },
  { color: "bg-accent", top: "38%", left: "55%", size: 14, tip: "Kate M. — 92% target, WB 7.8, improving" },
  { color: "bg-accent", top: "45%", left: "42%", size: 16, tip: "Ben C. — 85% target, WB 7.1, engaged" },
  { color: "bg-accent", top: "48%", left: "58%", size: 15, tip: "Amy W. — 95% target, WB 7.6, thriving" },
  { color: "bg-accent", top: "35%", left: "50%", size: 13, tip: "Ryan J. — 82% target, WB 8.0, balanced" },
];

const scatterDots = [
  { color: "bg-destructive", left: "78%", top: "15%", size: 15, tip: "J. Kim — 118%, WB 8.6 ↓" },
  { color: "bg-destructive", left: "82%", top: "22%", size: 16, tip: "S. Martinez — 112%, WB 7.8 ↓↓" },
  { color: "bg-destructive", left: "88%", top: "18%", size: 16, tip: "P. Shah — 125%, WB 8.2 ↓" },
  { color: "bg-destructive", left: "75%", top: "28%", size: 18, tip: "T. Roberts — 108%, WB 7.2 ↓↓↓" },
  { color: "bg-destructive", left: "85%", top: "12%", size: 15, tip: "A. Chen — 130%, WB 8.8 ↓" },
  { color: "bg-destructive", left: "92%", top: "25%", size: 14, tip: "M. O'Brien — 128%, WB 7.5 ↓↓" },
  { color: "bg-primary", left: "76%", top: "65%", size: 16, tip: "R. Nguyen — 98%, WB 4.5" },
  { color: "bg-primary", left: "82%", top: "72%", size: 15, tip: "J. Park — 106%, WB 3.8" },
  { color: "bg-primary", left: "72%", top: "60%", size: 18, tip: "N. Foster — 92%, WB 5.1" },
  { color: "bg-primary", left: "86%", top: "68%", size: 14, tip: "L. Thompson — 110%, WB 4.2" },
  { color: "bg-primary/60", left: "18%", top: "15%", size: 15, tip: "A. Davis — 42%, WB 8.4" },
  { color: "bg-primary/60", left: "22%", top: "20%", size: 16, tip: "L. Turner — 48%, WB 7.9" },
  { color: "bg-primary/60", left: "14%", top: "10%", size: 14, tip: "M. Walker — 35%, WB 8.8" },
  { color: "bg-primary/60", left: "26%", top: "25%", size: 15, tip: "B. Lee — 55%, WB 7.6" },
  { color: "bg-destructive/70", left: "16%", top: "78%", size: 16, tip: "C. Brown — 38%, WB 3.2" },
  { color: "bg-destructive/70", left: "22%", top: "85%", size: 15, tip: "E. Lewis — 45%, WB 2.8" },
  { color: "bg-destructive/70", left: "28%", top: "72%", size: 18, tip: "D. Harris — 52%, WB 4.1" },
  { color: "bg-destructive/70", left: "12%", top: "82%", size: 14, tip: "F. Young — 30%, WB 2.5" },
  { color: "bg-destructive/70", left: "30%", top: "80%", size: 15, tip: "G. King — 48%, WB 3.6" },
  { color: "bg-accent", left: "48%", top: "32%", size: 14, tip: "K. Morris — 78%, WB 7.4" },
  { color: "bg-accent", left: "55%", top: "28%", size: 15, tip: "S. Rogers — 85%, WB 7.8" },
  { color: "bg-accent", left: "42%", top: "35%", size: 14, tip: "B. Cooper — 72%, WB 7.1" },
  { color: "bg-accent", left: "52%", top: "40%", size: 16, tip: "A. Wilson — 82%, WB 6.8" },
  { color: "bg-accent", left: "58%", top: "30%", size: 14, tip: "L. Phillips — 90%, WB 7.6" },
  { color: "bg-accent", left: "45%", top: "26%", size: 15, tip: "R. James — 75%, WB 8.0" },
  { color: "bg-accent", left: "62%", top: "35%", size: 14, tip: "N. Baker — 92%, WB 7.3" },
  { color: "bg-accent", left: "50%", top: "38%", size: 15, tip: "T. Green — 80%, WB 6.9" },
  { color: "bg-accent", left: "40%", top: "30%", size: 13, tip: "J. Adams — 70%, WB 7.5" },
  { color: "bg-accent", left: "56%", top: "42%", size: 14, tip: "M. Hall — 86%, WB 6.6" },
  { color: "bg-muted-foreground", left: "35%", top: "50%", size: 12, tip: "W. Robinson — 65%, WB 5.8" },
  { color: "bg-muted-foreground", left: "65%", top: "52%", size: 12, tip: "V. Taylor — 90%, WB 5.5" },
  { color: "bg-muted-foreground", left: "38%", top: "55%", size: 12, tip: "U. Clark — 68%, WB 5.2" },
];

const trendCards = [
  {
    title: "Burnout Risk",
    icon: Flame,
    count: "6",
    desc: "High performers with declining wellbeing. Averaging 48+ hrs/week with 2+ pulse score drops in 8 weeks.",
    color: "bg-destructive",
    textColor: "text-destructive",
    bars: [35, 42, 50, 58, 65, 72, 78, 85, 90, 95, 98, 100],
  },
  {
    title: "Performance Uplift",
    icon: Zap,
    count: "4",
    desc: "Wellbeing stable but output significantly below target. Engagement flat or declining. Development gap likely.",
    color: "bg-primary/60",
    textColor: "text-primary",
    bars: [60, 58, 55, 52, 50, 48, 46, 44, 42, 40, 38, 36],
  },
  {
    title: "Resignation Risk",
    icon: LogOut,
    count: "5",
    desc: "Both performance and wellbeing below thresholds. Disengagement pattern. Avg time in this zone before exit: 14 weeks.",
    color: "bg-destructive/70",
    textColor: "text-destructive",
    bars: [55, 62, 68, 75, 80, 85, 88, 90, 92, 95, 98, 100],
  },
  {
    title: "Optimal Zone",
    icon: CheckCircle2,
    count: "38%",
    desc: "Sustainable performers. Target 70–100% with wellbeing above 6.5 and stable or improving trends.",
    color: "bg-accent",
    textColor: "text-accent",
    bars: [65, 68, 72, 75, 78, 80, 82, 84, 86, 88, 90, 92],
  },
];

const decisionLayers = [
  {
    persona: "Team Leader",
    icon: Users,
    actions: [
      { title: "Redistribute Priya's workload", desc: "Move 2 clients to under-utilised team members" },
      { title: "1:1 with Jordan", desc: "EP-guided talking points for wellbeing conversation" },
      { title: "Career stretch for Alex", desc: "Assign challenging project to address boredom risk" },
    ],
  },
  {
    persona: "HR Director",
    icon: Building2,
    actions: [
      { title: "Burnout risk report", desc: "6 people flagged, 3 require immediate intervention" },
      { title: "Policy review trigger", desc: "Overtime patterns exceed policy threshold in 2 teams" },
      { title: "Retention risk alert", desc: "5 resignation-risk individuals, avg tenure 2.4 years" },
    ],
  },
  {
    persona: "Board / Risk Committee",
    icon: Shield,
    actions: [
      { title: "Psychosocial risk summary", desc: "WHS compliance: 78% of identified risks have documented responses" },
      { title: "Cost-of-inaction model", desc: "Projected replacement cost of at-risk population: $847K" },
      { title: "EP Score trend", desc: "Organisation EP Score: 6.8, down 0.4 from last quarter" },
    ],
  },
];

function ScatterDot({ color, top, left, size, tip }: { color: string; top: string; left: string; size: number; tip: string }) {
  const hitSize = Math.max(size + 12, 28);
  return (
    <div
      className="group absolute z-[4] cursor-pointer flex items-center justify-center"
      style={{ top, left, width: hitSize, height: hitSize, marginLeft: -hitSize / 2, marginTop: -hitSize / 2 }}
    >
      <div
        className={`${color} rounded-full border-2 border-white dark:border-gray-800 shadow-md`}
        style={{ width: size, height: size }}
        title={tip}
      />
      <div className="invisible group-hover:visible absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-foreground text-background px-3 py-2 rounded-md text-sm whitespace-nowrap z-20 pointer-events-none shadow-lg">
        {tip}
      </div>
    </div>
  );
}

function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let time = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      time += 0.01;

      ctx.clearRect(0, 0, w, h);

      const gradient = ctx.createRadialGradient(w / 2, h / 2, 100, w / 2, h / 2, w / 1.2);
      gradient.addColorStop(0, "#1b073c");
      gradient.addColorStop(1, "#0b0f1a");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(40,102,214,0.55)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x + Math.sin(time + x * 0.01) * 10, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(129,68,236,0.50)";
      for (let y = 0; y < h; y += 60) {
        ctx.beginPath();
        for (let x = 0; x < w; x += 2) {
          const wave = Math.sin(x * 0.01 + time + y * 0.02) * 20;
          ctx.lineTo(x, y + wave);
        }
        ctx.stroke();
      }

      const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, 250);
      glow.addColorStop(0, "rgba(255,255,255,0.08)");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 250, 0, Math.PI * 2);
      ctx.fill();

      animId = requestAnimationFrame(draw);
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      draw();
    } else {
      time = 0;
      draw();
      cancelAnimationFrame(animId!);
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

export default function PerformanceIntelligence() {
  const [activeSection, setActiveSection] = useState("quadrant");
  const [activeMetric, setActiveMetric] = useState<number | null>(null);
  const [selectedObjective, setSelectedObjective] = useState<number | null>(null);
  const [selectedSubjective, setSelectedSubjective] = useState<number | null>(null);
  const convergenceKey = selectedObjective !== null && selectedSubjective !== null ? `${selectedObjective}-${selectedSubjective}` : null;
  const convergenceResult = convergenceKey ? convergenceInsights[convergenceKey] : null;

  const handleScroll = useCallback(() => {
    const sections = sectionNavItems.map((item) => document.getElementById(item.id));
    let current = "quadrant";
    sections.forEach((section) => {
      if (section) {
        const top = section.offsetTop - 140;
        if (window.scrollY >= top) current = section.id;
      }
    });
    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#0b0f1a]">
          <HeroCanvas />
          <div className="relative z-10 py-24 md:py-36">
            <div className="container mx-auto px-4 md:px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl"
              >
                <Badge variant="secondary" data-testid="badge-hero">Performance Intelligence</Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mt-6 mb-6 text-white">
                  Where <span className="text-primary">feeling</span> meets <span className="text-primary">fact</span>.
                </h1>
                <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
                  Everperform connects <strong className="text-white">subjective sentiment data</strong> — how people feel — with <strong className="text-white">objective performance data</strong> — what the numbers say — to give every level of management the intelligence to act before small signals become big problems.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Sticky Section Nav */}
        <nav className="sticky top-16 z-40 bg-background/95 backdrop-blur-md border-b border-border" data-testid="nav-section">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-wrap gap-0 overflow-x-auto">
              {sectionNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  data-testid={`nav-section-${item.id}`}
                  className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 ${
                    activeSection === item.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Section 1: Quadrant */}
        <section id="quadrant" className="scroll-mt-32 py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="secondary" data-testid="badge-quadrant">Performance × Wellbeing Matrix</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-3">
                Four quadrants. <span className="text-primary">Four conversations.</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                By plotting individual performance data against wellbeing sentiment, Everperform reveals four distinct population groups — each requiring a fundamentally different management approach.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-[960px] mx-auto mt-8"
            >
              <div className="relative w-full aspect-[16/10] bg-muted/30 rounded-md border overflow-visible">
                {/* Center circle - background layer */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] md:w-[190px] md:h-[190px] bg-primary/8 dark:bg-primary/10 border-2 border-dashed border-primary/20 rounded-full flex flex-col items-center justify-center z-[1]">
                  <span className="text-[10px] uppercase tracking-wider text-primary/50">Optimal</span>
                  <span className="text-xs font-semibold text-center leading-tight text-primary/40">Performance Culture Zone</span>
                  <span className="text-xl font-bold mt-1 text-primary/50">38%</span>
                </div>

                {/* Top-left: Performance Uplift */}
                <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-primary/10 dark:bg-primary/[0.08] border-b-[3px] border-r-[3px] border-border/40 flex flex-col items-center justify-center p-6 z-[2]">
                  <Zap className="w-10 h-10 text-primary mb-2" />
                  <span className="text-base font-bold text-primary">Performance Uplift</span>
                  <span className="text-sm text-muted-foreground text-center mt-1 leading-tight">High wellbeing, low output. Underutilised or coasting.</span>
                </div>
                {/* Top-right: Burnout */}
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[hsl(var(--chart-5))]/10 dark:bg-[hsl(var(--chart-5))]/[0.08] border-b-[3px] border-border/40 flex flex-col items-center justify-center p-6 z-[2]">
                  <Flame className="w-10 h-10 text-[hsl(var(--chart-5))] mb-2" />
                  <span className="text-base font-bold text-[hsl(var(--chart-5))]">Burnout Risk</span>
                  <span className="text-sm text-muted-foreground text-center mt-1 leading-tight">High wellbeing + high output — but for how long?</span>
                </div>
                {/* Bottom-left: Resignation */}
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-destructive/10 dark:bg-destructive/[0.08] border-r-[3px] border-border/40 flex flex-col items-center justify-center p-6 z-[2]">
                  <LogOut className="w-10 h-10 text-destructive mb-2" />
                  <span className="text-base font-bold text-destructive">Resignation Risk</span>
                  <span className="text-sm text-muted-foreground text-center mt-1 leading-tight">Low wellbeing, low output. Disengaged.</span>
                </div>
                {/* Bottom-right: Role Risk */}
                <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-primary/10 dark:bg-primary/[0.08] flex flex-col items-center justify-center p-6 z-[2]">
                  <UserX className="w-10 h-10 text-primary mb-2" />
                  <span className="text-base font-bold text-primary">Role Risk</span>
                  <span className="text-sm text-muted-foreground text-center mt-1 leading-tight">Low wellbeing, high output. Unsustainable.</span>
                </div>

                {/* Axis labels */}
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-semibold text-muted-foreground uppercase tracking-wide z-[3]">Performance Output →</span>
                <span className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-semibold text-muted-foreground uppercase tracking-wide z-[3] origin-center">Wellbeing Score →</span>

                {/* Dots */}
                {quadrantDots.map((dot, i) => (
                  <ScatterDot key={`q-${i}`} {...dot} />
                ))}
              </div>
            </motion.div>

            {/* Legend */}
            <div className="flex flex-wrap gap-5 justify-center mt-6">
              {[
                { color: "bg-[hsl(var(--chart-5))]", label: "Burnout Risk" },
                { color: "bg-primary/60", label: "Performance Uplift" },
                { color: "bg-destructive/70", label: "Resignation Risk" },
                { color: "bg-primary", label: "Role Risk" },
                { color: "bg-accent", label: "Optimal" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                  {item.label}
                </div>
              ))}
            </div>

            {/* Four Conversations Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <Card className="p-6 h-full border-t-[3px] border-t-primary/60" data-testid="card-conversation-uplift">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold">Performance Uplift</h3>
                      <p className="text-xs text-muted-foreground">High wellbeing, low output</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold mb-2">The conversation: "You're thriving — let's unlock more."</p>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span>Role alignment — are they in the right seat?</li>
                    <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span>Skill stretch opportunities and development goals</li>
                    <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span>Clarity on expectations and performance benchmarks</li>
                    <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span>Motivation drivers — what would make work more fulfilling?</li>
                  </ul>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <Card className="p-6 h-full border-t-[3px] border-t-[hsl(var(--chart-5))]" data-testid="card-conversation-burnout">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[hsl(var(--chart-5))]/10 flex items-center justify-center">
                      <Flame className="w-5 h-5 text-[hsl(var(--chart-5))]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold">Burnout Risk</h3>
                      <p className="text-xs text-muted-foreground">High output, declining wellbeing</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold mb-2">The conversation: "You're delivering — but at what cost?"</p>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><span className="text-[hsl(var(--chart-5))] mt-0.5">•</span>Workload sustainability and overtime patterns</li>
                    <li className="flex items-start gap-2"><span className="text-[hsl(var(--chart-5))] mt-0.5">•</span>Recovery time, leave usage, and boundary setting</li>
                    <li className="flex items-start gap-2"><span className="text-[hsl(var(--chart-5))] mt-0.5">•</span>Delegation support and resource redistribution</li>
                    <li className="flex items-start gap-2"><span className="text-[hsl(var(--chart-5))] mt-0.5">•</span>Early warning signs — sleep, energy, and engagement trends</li>
                  </ul>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <Card className="p-6 h-full border-t-[3px] border-t-destructive" data-testid="card-conversation-resignation">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                      <LogOut className="w-5 h-5 text-destructive" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold">Resignation Risk</h3>
                      <p className="text-xs text-muted-foreground">Low wellbeing, low output</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold mb-2">The conversation: "What's changed — and how can we help?"</p>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><span className="text-destructive mt-0.5">•</span>Root cause exploration — personal, professional, or cultural?</li>
                    <li className="flex items-start gap-2"><span className="text-destructive mt-0.5">•</span>Psychological safety and trust in the team</li>
                    <li className="flex items-start gap-2"><span className="text-destructive mt-0.5">•</span>Support pathways — EAP, flexible arrangements, role change</li>
                    <li className="flex items-start gap-2"><span className="text-destructive mt-0.5">•</span>Re-engagement plan with clear milestones and check-ins</li>
                  </ul>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <Card className="p-6 h-full border-t-[3px] border-t-primary" data-testid="card-conversation-role-risk">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <UserX className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold">Role Risk</h3>
                      <p className="text-xs text-muted-foreground">Low wellbeing, high output</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold mb-2">The conversation: "The numbers look good — but you don't."</p>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span>Disconnect between results and personal experience</li>
                    <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span>Hidden stressors — toxic dynamics, unclear growth path</li>
                    <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span>Retention risk assessment and career conversation</li>
                    <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span>Proactive intervention before performance follows wellbeing down</li>
                  </ul>
                </Card>
              </motion.div>
            </div>

            {/* Quadrant Insight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-6 mt-8 bg-accent/5 border-accent/20">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  <h4 className="text-sm font-bold text-primary">The Quadrant Insight</h4>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The top-right quadrant is the most dangerous — and the most commonly missed. These are your highest performers who also report high wellbeing <em>right now</em>. But the trend data tells a different story: declining wellbeing scores week-on-week, increasing overtime, rising sick leave. Without Everperform's convergence of objective and subjective data, these individuals look like your best people. In reality, they're 8–12 weeks from burnout.
                </p>
              </Card>
            </motion.div>

            {/* Comparison Bar Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-6 mt-8" data-testid="card-bar-chart">
                <h3 className="text-base font-bold mb-6">What performance data alone tells you vs. what Everperform reveals</h3>
                {[
                  { label: "Billing data only", width: "78%", value: "78%", gradient: "from-primary to-primary/80", text: "78% rated \"on track\"" },
                  { label: "Wellbeing only", width: "65%", value: "65%", gradient: "from-accent to-accent/80", text: "65% rated \"healthy\"" },
                  { label: "Combined view", width: "38%", value: "38%", gradient: "from-[hsl(var(--chart-3))] to-[hsl(var(--chart-3))]/80", text: "38% sustainably performing" },
                ].map((bar, i) => (
                  <div key={i} className="grid grid-cols-[100px_1fr_50px] items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-muted-foreground text-right">{bar.label}</span>
                    <div className="h-7 bg-muted/50 rounded-md overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: bar.width }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.2 }}
                        className={`h-full bg-gradient-to-r ${bar.gradient} rounded-md flex items-center pl-2`}
                      >
                        <span className="text-[11px] text-white font-semibold whitespace-nowrap">{bar.text}</span>
                      </motion.div>
                    </div>
                    <span className="text-sm font-bold">{bar.value}</span>
                  </div>
                ))}
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Section 2: Data Convergence */}
        <section id="convergence" className="scroll-mt-32 py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <Badge variant="secondary" data-testid="badge-convergence" className="mb-4">How It Works</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Two data streams. <span className="text-primary">One intelligence engine.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Traditional platforms look at performance or wellbeing in isolation. Everperform combines both at the individual level — select any pairing below to see what emerges.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-0 items-stretch">
              {/* Objective Data */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-5 md:p-6 bg-primary/5 border-primary/20 h-full">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
                      <Activity className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold">Objective Data</h3>
                      <p className="text-xs text-muted-foreground">Factual, measurable, system-generated</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4 italic">Select one →</p>
                  <div className="space-y-2">
                    {objectiveData.map((item, i) => {
                      const isSelected = selectedObjective === i;
                      return (
                        <motion.div
                          key={item.title}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => setSelectedObjective(isSelected ? null : i)}
                          className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 border ${isSelected ? "bg-primary/10 border-primary/40 shadow-sm" : "bg-background/50 border-transparent hover:bg-primary/5 hover:border-primary/20"}`}
                          data-testid={`objective-${i}`}
                        >
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${isSelected ? "bg-primary text-white" : "bg-primary/10"}`}>
                            <item.icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-primary"}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold leading-tight">{item.title}</h4>
                            <p className="text-xs text-muted-foreground leading-snug mt-0.5">{item.desc}</p>
                          </div>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5"
                            >
                              <CheckCircle2 className="w-3 h-3 text-white" />
                            </motion.div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </Card>
              </motion.div>

              {/* Center - Convergence Engine */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-row lg:flex-col items-center justify-center px-6 py-8 lg:py-0"
              >
                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3], x: ["-4px", "0px", "-4px"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden lg:block"
                >
                  <ArrowRight className={`w-8 h-8 transition-colors ${convergenceResult ? "text-primary" : "text-muted-foreground/40"}`} />
                </motion.div>

                <Card className={`rounded-xl p-6 text-center w-[200px] mx-4 lg:mx-0 lg:my-5 shadow-xl transition-all duration-500 border-2 ${convergenceResult ? "bg-gradient-to-br from-primary to-primary/80 text-white border-primary" : "bg-card border-border"}`}>
                  <motion.div
                    animate={convergenceResult ? { rotate: [0, 360] } : {}}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  >
                    <BrainCircuit className={`w-10 h-10 mx-auto mb-3 ${convergenceResult ? "text-white" : "text-muted-foreground/40"}`} />
                  </motion.div>
                  {convergenceResult ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <p className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">Intelligence Found</p>
                      <p className="text-sm font-bold mt-1 leading-tight">{convergenceResult.title}</p>
                    </motion.div>
                  ) : (
                    <>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground/60 font-semibold">Everperform AI</p>
                      <p className="text-sm font-bold mt-1 leading-tight text-muted-foreground/60">Select data from both sides</p>
                    </>
                  )}
                </Card>

                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3], x: ["4px", "0px", "4px"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.75 }}
                  className="hidden lg:block"
                >
                  <ArrowRight className={`w-8 h-8 rotate-180 transition-colors ${convergenceResult ? "text-accent" : "text-muted-foreground/40"}`} />
                </motion.div>
              </motion.div>

              {/* Subjective Data */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="p-5 md:p-6 bg-accent/5 border-accent/20 h-full">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold">Subjective Data</h3>
                      <p className="text-xs text-muted-foreground">Sentiment, feeling, human-reported</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4 italic">← Select one</p>
                  <div className="space-y-2">
                    {subjectiveData.map((item, i) => {
                      const isSelected = selectedSubjective === i;
                      return (
                        <motion.div
                          key={item.title}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => setSelectedSubjective(isSelected ? null : i)}
                          className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 border ${isSelected ? "bg-accent/10 border-accent/40 shadow-sm" : "bg-background/50 border-transparent hover:bg-accent/5 hover:border-accent/20"}`}
                          data-testid={`subjective-${i}`}
                        >
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${isSelected ? "bg-accent text-white" : "bg-accent/10"}`}>
                            <item.icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-accent"}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold leading-tight">{item.title}</h4>
                            <p className="text-xs text-muted-foreground leading-snug mt-0.5">{item.desc}</p>
                          </div>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-5 h-5 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5"
                            >
                              <CheckCircle2 className="w-3 h-3 text-white" />
                            </motion.div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Convergence Result */}
            <motion.div
              initial={false}
              animate={{
                height: convergenceResult ? "auto" : 0,
                opacity: convergenceResult ? 1 : 0,
                marginTop: convergenceResult ? 32 : 0,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="overflow-hidden"
            >
              {convergenceResult && (
                <Card className="p-6 md:p-8 bg-gradient-to-r from-primary/5 via-background to-accent/5 border-primary/20 shadow-lg" data-testid="convergence-result">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Lightbulb className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-primary font-semibold">Convergence Intelligence</p>
                      <h4 className="text-lg font-bold">{convergenceResult.title}</h4>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-background/80 border">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">What the data reveals</span>
                      </div>
                      <p className="text-sm leading-relaxed">{convergenceResult.finding}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-background/80 border">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Recommended action</span>
                      </div>
                      <p className="text-sm leading-relaxed">{convergenceResult.action}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border/50">
                    <span className="text-xs text-muted-foreground">
                      Pairing: <span className="font-semibold text-foreground">{objectiveData[selectedObjective!].shortLabel}</span>
                      {" × "}
                      <span className="font-semibold text-foreground">{subjectiveData[selectedSubjective!].shortLabel}</span>
                    </span>
                    <span className="text-xs text-muted-foreground ml-auto">Try different combinations →</span>
                  </div>
                </Card>
              )}
            </motion.div>

            {/* Default Insight (shown when no convergence selected) */}
            {!convergenceResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-6 mt-8 bg-accent/5 border-accent/20">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-5 h-5 text-primary" />
                    <h4 className="text-sm font-bold text-primary">Try it: Select one item from each side</h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Neither data stream tells the full story alone. An employee hitting 110% of their billing target looks like a star performer — until you see their wellbeing score has dropped 30% over 8 weeks, their sick leave is climbing, and they've flagged "workload" as a concern twice. That's not performance. That's a burnout trajectory. Everperform sees both. <span className="font-semibold">Click any data source from each column above to see what intelligence emerges.</span>
                  </p>
                </Card>
              </motion.div>
            )}
          </div>
        </section>

        {/* Section 2: Organisation Metrics */}
        <section id="org-metrics" className="scroll-mt-32 py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="secondary" data-testid="badge-org-metrics">Configurable Intelligence</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-3">
                Your metrics, <span className="text-primary">your way.</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                Every organisation has unique ways they want to see the intersection of performance and wellbeing. Everperform's Organisation Metrics Table lets you define the combinations that matter most.
              </p>
            </motion.div>

            <div className="mt-10">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-bold">Metric Builder</h3>
                <Badge variant="secondary" className="text-xs">Interactive</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-6">Click any combination to see how Everperform surfaces intelligence from paired data streams.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {metricCombinations.map((metric, i) => {
                  const isActive = activeMetric === i;
                  const MetricIcon = metric.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      layout
                    >
                      <Card
                        className={`cursor-pointer transition-all duration-300 overflow-hidden ${isActive ? "ring-2 ring-primary shadow-lg" : "hover-elevate"}`}
                        onClick={() => setActiveMetric(isActive ? null : i)}
                        data-testid={`card-metric-${i}`}
                      >
                        <div className="p-4">
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <div className="flex items-center gap-2.5">
                              <div className={`w-9 h-9 rounded-lg ${metric.bgColor}/10 flex items-center justify-center flex-shrink-0`}>
                                <MetricIcon className={`w-4.5 h-4.5 ${metric.color}`} />
                              </div>
                              <div>
                                <p className="text-sm font-semibold leading-tight">
                                  {metric.formula} <span className={`font-bold ${metric.color}`}>{metric.op}</span> {metric.formula2}
                                </p>
                                <Badge variant="secondary" className="text-[10px] mt-1">{metric.audience}</Badge>
                              </div>
                            </div>
                            <motion.div
                              animate={{ rotate: isActive ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
                            </motion.div>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">{metric.desc}</p>
                        </div>

                        <motion.div
                          initial={false}
                          animate={{
                            height: isActive ? "auto" : 0,
                            opacity: isActive ? 1 : 0,
                          }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-1 border-t border-border/50">
                            <div className="flex items-center gap-2 mb-2 mt-2">
                              <div className={`w-1.5 h-1.5 rounded-full ${metric.bgColor} animate-pulse`} />
                              <span className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">Live Intelligence</span>
                            </div>
                            <p className="text-xs leading-relaxed mb-3">{metric.insight}</p>

                            <div className="bg-muted/30 rounded-lg p-3">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] text-muted-foreground font-medium">12-week trend</span>
                                <span className={`text-[10px] font-semibold ${metric.color}`}>
                                  {metric.sparkline[metric.sparkline.length - 1] > metric.sparkline[0] ? "↑" : "↓"} {Math.abs(metric.sparkline[metric.sparkline.length - 1] - metric.sparkline[0])}%
                                </span>
                              </div>
                              <svg viewBox="0 0 220 50" className="w-full h-12" preserveAspectRatio="none">
                                <defs>
                                  <linearGradient id={`grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                                  </linearGradient>
                                </defs>
                                {isActive && (
                                  <>
                                    <motion.path
                                      d={(() => {
                                        const max = Math.max(...metric.sparkline);
                                        const min = Math.min(...metric.sparkline);
                                        const range = max - min || 1;
                                        const points = metric.sparkline.map((v, idx) => {
                                          const x = (idx / (metric.sparkline.length - 1)) * 220;
                                          const y = 48 - ((v - min) / range) * 44;
                                          return `${x},${y}`;
                                        });
                                        return `M${points.join(" L")}`;
                                      })()}
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      className={metric.color}
                                      initial={{ pathLength: 0 }}
                                      animate={{ pathLength: 1 }}
                                      transition={{ duration: 1, ease: "easeOut" }}
                                    />
                                    <motion.path
                                      d={(() => {
                                        const max = Math.max(...metric.sparkline);
                                        const min = Math.min(...metric.sparkline);
                                        const range = max - min || 1;
                                        const points = metric.sparkline.map((v, idx) => {
                                          const x = (idx / (metric.sparkline.length - 1)) * 220;
                                          const y = 48 - ((v - min) / range) * 44;
                                          return `${x},${y}`;
                                        });
                                        return `M0,50 L${points.join(" L")} L220,50 Z`;
                                      })()}
                                      fill={`url(#grad-${i})`}
                                      className={metric.color}
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      transition={{ duration: 0.8, delay: 0.5 }}
                                    />
                                  </>
                                )}
                              </svg>
                              <div className="flex justify-between mt-1">
                                <span className="text-[9px] text-muted-foreground/60">12 wks ago</span>
                                <span className="text-[9px] text-muted-foreground/60">Today</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Gauge Row */}
            <div className="mt-10">
              <p className="text-sm text-muted-foreground font-medium mb-4">Example: Audit & Assurance Team — Live Metrics</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {gauges.map((gauge, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                  >
                    <Card className="p-4 text-center" data-testid={`gauge-${i}`}>
                      <div className="w-20 h-20 mx-auto mb-2 relative">
                        <svg viewBox="0 0 80 80" className="w-20 h-20" style={{ transform: "rotate(-90deg)" }}>
                          <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeWidth="6" className="text-muted/30" />
                          <circle
                            cx="40" cy="40" r="34" fill="none"
                            stroke={gauge.stroke}
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeDasharray="213.6"
                            strokeDashoffset={gauge.offset}
                          />
                        </svg>
                        <span className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg font-bold ${gauge.color}`}>
                          {gauge.value}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-muted-foreground">{gauge.label}</p>
                      <p className="text-[10px] text-muted-foreground/70">{gauge.sub}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Risk Scatter */}
        <section id="scatter" className="scroll-mt-32 py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="secondary" data-testid="badge-scatter">Population Distribution</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-3">
                Whole-of-organisation <span className="text-primary">risk scatter.</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                This scatter plot maps every individual by their performance-to-target ratio (x-axis) against their EP wellbeing score (y-axis). Colour coding surfaces risk zones instantly.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-[900px] mx-auto mt-8"
            >
              <Card className="relative h-[600px] p-0 overflow-visible">
                {/* Quadrant backgrounds */}
                <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-primary/[0.08] dark:bg-primary/5 rounded-tl-md z-[1]" />
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[hsl(var(--chart-5))]/[0.08] dark:bg-[hsl(var(--chart-5))]/5 rounded-tr-md z-[1]" />
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-destructive/[0.08] dark:bg-destructive/5 rounded-bl-md z-[1]" />
                <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-primary/[0.08] dark:bg-primary/5 rounded-br-md z-[1]" />

                {/* Quadrant divider lines */}
                <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-border/60 z-[2]" />
                <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-border/60 z-[2]" />

                {/* Quadrant labels */}
                <span className="absolute top-3 left-4 text-xs font-bold text-primary uppercase tracking-wide z-[3]">Performance Uplift</span>
                <span className="absolute top-3 right-4 text-xs font-bold text-[hsl(var(--chart-5))] uppercase tracking-wide z-[3]">Burnout Risk</span>
                <span className="absolute bottom-10 left-4 text-xs font-bold text-destructive uppercase tracking-wide z-[3]">Resignation Risk</span>
                <span className="absolute bottom-10 right-4 text-xs font-bold text-primary uppercase tracking-wide z-[3]">Role Risk</span>

                {/* Grid lines */}
                {[20, 40, 60, 80].map((p) => (
                  <div key={`h-${p}`} className="absolute left-[60px] right-4 h-px bg-border/30" style={{ top: `${p}%` }} />
                ))}
                {[25, 50, 75].map((p) => (
                  <div key={`v-${p}`} className="absolute top-4 bottom-10 w-px bg-border/30" style={{ left: `${p}%` }} />
                ))}

                {/* Y axis labels */}
                {[
                  { v: "9.0", t: "18%" },
                  { v: "7.0", t: "38%" },
                  { v: "5.0", t: "58%" },
                  { v: "3.0", t: "78%" },
                ].map((l) => (
                  <span key={l.v} className="absolute left-2 text-xs font-medium text-muted-foreground z-[3]" style={{ top: l.t }}>{l.v}</span>
                ))}
                <span className="absolute left-1 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-semibold text-muted-foreground uppercase tracking-wide z-[3] origin-center">Wellbeing Score</span>

                {/* X axis labels */}
                {[
                  { v: "40%", l: "23%" },
                  { v: "70%", l: "48%" },
                  { v: "100%", l: "73%" },
                ].map((l) => (
                  <span key={l.v} className="absolute bottom-1.5 text-xs font-medium text-muted-foreground z-[3]" style={{ left: l.l }}>{l.v}</span>
                ))}
                <span className="absolute bottom-1.5 right-3 text-xs font-medium text-muted-foreground z-[3]">130%</span>
                <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-muted-foreground z-[3]">% of Target Achieved →</span>

                {/* Performance Culture Zone - background */}
                <div className="absolute flex flex-col items-center justify-center border-2 border-dashed border-primary/20 bg-primary/5 rounded-md z-[2]" style={{ left: "33%", top: "20%", width: "34%", height: "34%" }}>
                  <span className="text-xs font-semibold uppercase tracking-wide text-primary/40">Performance Culture Zone</span>
                  <span className="text-2xl font-bold text-primary/40">38.2%</span>
                </div>

                {/* Dots */}
                {scatterDots.map((dot, i) => (
                  <ScatterDot key={`s-${i}`} {...dot} />
                ))}
              </Card>
            </motion.div>

            {/* Trend Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
              {trendCards.map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Card className="p-5 relative overflow-visible h-full flex flex-col" data-testid={`card-trend-${i}`}>
                    <div className={`absolute top-0 left-0 right-0 h-[3px] ${card.color} rounded-t-md`} />
                    <div className="flex items-start justify-between gap-2 mb-3 flex-wrap">
                      <div className="flex items-center gap-2">
                        <card.icon className={`w-4 h-4 ${card.textColor}`} />
                        <span className="text-sm font-semibold">{card.title}</span>
                      </div>
                      <span className={`text-xl font-bold ${card.textColor}`}>{card.count}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3 flex-1">{card.desc}</p>
                    <div className="h-10 flex items-end gap-[3px]">
                      {card.bars.map((h, j) => (
                        <div
                          key={j}
                          className={`flex-1 rounded-t-sm ${card.color} opacity-70`}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-[9px] text-muted-foreground/70">12 wks ago</span>
                      <span className="text-[9px] text-muted-foreground/70">Today</span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Individual Profiles */}
        <section id="profiles" className="scroll-mt-32 py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="secondary" data-testid="badge-profiles">Individual Intelligence</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-3">
                From scatter dots to <span className="text-primary">real conversations.</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                Every dot on the scatter plot represents a person. Behind the data is a story — and Everperform gives managers the intelligence to understand it and the guidance to act on it.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
              {[
                {
                  id: "priya",
                  initials: "PS",
                  name: "Priya Shah",
                  role: "Senior Accountant",
                  avatarBg: "bg-[hsl(var(--chart-5))]",
                  badgeText: "Burnout Risk",
                  badgeIcon: Flame,
                  badgeBg: "bg-[hsl(var(--chart-5))]/10 text-[hsl(var(--chart-5))]",
                  accentColor: "text-[hsl(var(--chart-5))]",
                  borderColor: "border-t-[hsl(var(--chart-5))]",
                  stats: [
                    { label: "Target", value: "125%", color: "text-[hsl(var(--chart-5))]" },
                    { label: "EP Score", value: "6.1 ↓", color: "text-[hsl(var(--chart-5))]" },
                    { label: "Avg Week", value: "54 hrs", color: "" },
                    { label: "Sick Leave", value: "6 days", color: "text-primary" },
                  ],
                  insight: "Wellbeing down 2.1 pts in 8 weeks. Workload flagged twice, sick leave doubling. 60% probability of medical leave within 12 weeks.",
                },
                {
                  id: "jordan",
                  initials: "JP",
                  name: "Jordan Park",
                  role: "Manager — Advisory",
                  avatarBg: "bg-primary",
                  badgeText: "Role Risk",
                  badgeIcon: UserX,
                  badgeBg: "bg-primary/10 text-primary",
                  accentColor: "text-primary",
                  borderColor: "border-t-primary",
                  stats: [
                    { label: "Target", value: "106%", color: "" },
                    { label: "EP Score", value: "3.8 ↓", color: "text-primary" },
                    { label: "Leave", value: "0 days", color: "text-destructive" },
                    { label: "Role Clarity", value: "2.4", color: "text-destructive" },
                  ],
                  insight: "Critically low wellbeing for 3 months. Zero leave taken, role clarity lowest in team. Resignation event likely without urgent intervention.",
                },
                {
                  id: "chris",
                  initials: "CB",
                  name: "Chris Barnes",
                  role: "Graduate — Tax",
                  avatarBg: "bg-destructive/70",
                  badgeText: "Resignation Risk",
                  badgeIcon: LogOut,
                  badgeBg: "bg-destructive/10 text-destructive",
                  accentColor: "text-destructive",
                  borderColor: "border-t-destructive",
                  stats: [
                    { label: "Target", value: "45%", color: "text-destructive" },
                    { label: "EP Score", value: "3.2 ↓", color: "text-destructive" },
                    { label: "Engagement", value: "Low", color: "text-destructive" },
                    { label: "Actions", value: "0", color: "text-destructive" },
                  ],
                  insight: "Both performance and wellbeing critically low. No manager actions recorded in 10 weeks. High flight risk — disengagement pattern typical of pre-resignation.",
                },
                {
                  id: "sam",
                  initials: "SR",
                  name: "Sam Reynolds",
                  role: "Senior Analyst",
                  avatarBg: "bg-accent",
                  badgeText: "Optimal",
                  badgeIcon: CheckCircle2,
                  badgeBg: "bg-accent/10 text-accent",
                  accentColor: "text-accent",
                  borderColor: "border-t-accent",
                  stats: [
                    { label: "Target", value: "88%", color: "text-accent" },
                    { label: "EP Score", value: "7.4", color: "text-accent" },
                    { label: "Trend", value: "Stable", color: "text-accent" },
                    { label: "Leave", value: "Balanced", color: "" },
                  ],
                  insight: "Sustainable performance with healthy wellbeing. Engaged, balanced workload, and taking regular leave. A model for what good looks like.",
                },
              ].map((profile, i) => (
                <motion.div
                  key={profile.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <Card className={`p-0 overflow-visible border-t-[3px] h-full flex flex-col ${profile.borderColor}`} data-testid={`card-profile-${profile.id}`}>
                    <div className="p-4 pb-3 flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-9 h-9 rounded-full ${profile.avatarBg} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
                          {profile.initials}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-semibold leading-tight truncate">{profile.name}</h4>
                          <p className="text-[10px] text-muted-foreground truncate">{profile.role}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className={`${profile.badgeBg} text-[10px] gap-1 mb-3`}>
                        <profile.badgeIcon className="w-3 h-3" />
                        {profile.badgeText}
                      </Badge>
                      <div className="grid grid-cols-2 gap-2">
                        {profile.stats.map((stat) => (
                          <div key={stat.label} className="p-2 rounded-md bg-muted/50">
                            <p className="text-[9px] uppercase tracking-wide text-muted-foreground">{stat.label}</p>
                            <p className={`text-sm font-bold ${stat.color}`}>{stat.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="px-4 py-3 bg-muted/30 border-t border-border/50 mt-auto">
                      <p className="text-[9px] uppercase tracking-wide text-primary font-semibold mb-1">Intelligence</p>
                      <p className="text-[11px] text-muted-foreground leading-snug">{profile.insight}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: Decision Layers */}
        <section id="decisions" className="scroll-mt-32 py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="secondary" data-testid="badge-decisions">Decision Orchestration</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-3">
                Same data. <span className="text-primary">Different actions.</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                Everperform surfaces the right intelligence to the right person at the right level — so every decision-maker gets the view they need to act decisively.
              </p>
            </motion.div>

            <div className="flex flex-col gap-4 mt-10">
              {decisionLayers.map((layer, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 items-stretch"
                  data-testid={`layer-${i}`}
                >
                  <Card className="bg-gradient-to-br from-primary to-primary/80 text-white p-4 flex items-center gap-3 rounded-md border-primary-border">
                    <layer.icon className="w-6 h-6 flex-shrink-0 text-white/90" />
                    <span className="text-sm font-semibold leading-tight">{layer.persona}</span>
                  </Card>
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {layer.actions.map((action, j) => (
                      <Card key={j} className="flex-shrink-0 min-w-[200px] p-4 hover-elevate" data-testid={`action-${i}-${j}`}>
                        <h5 className="text-sm font-semibold mb-1">{action.title}</h5>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">{action.desc}</p>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                See your organisation's real performance picture
              </h2>
              <p className="text-white/70 mb-8 leading-relaxed">
                Book a demo to experience how Everperform reveals what performance data alone can't.
              </p>
              <Link href="/demo">
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/30 text-white" data-testid="button-cta-demo">
                  Book a Demo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
