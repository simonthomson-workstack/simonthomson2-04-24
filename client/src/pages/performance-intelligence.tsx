import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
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
} from "lucide-react";

const sectionNavItems = [
  { id: "convergence", label: "Data Convergence" },
  { id: "org-metrics", label: "Organisation Metrics" },
  { id: "quadrant", label: "Performance × Wellbeing" },
  { id: "scatter", label: "Risk Scatter" },
  { id: "profiles", label: "Individual Intelligence" },
  { id: "decisions", label: "Decision Layers" },
];

const objectiveData = [
  { icon: Clock, title: "Time Data", desc: "Productive hours, downtime, client-facing vs internal. Utilisation rates by week, month, quarter." },
  { icon: DollarSign, title: "Billing Data", desc: "Revenue-earning hours, WIP, realization rates. Internal cost centre allocation for non-billing roles." },
  { icon: Target, title: "Targets Data", desc: "Expected output metrics — e.g. 1,300 of 1,700 billable hours/yr for accountants. Progress-to-target ratios." },
  { icon: User, title: "Employee Data", desc: "Availability, FTE status, sick leave consumed, holiday leave taken, hours worked, overtime patterns." },
];

const subjectiveData = [
  { icon: MessageCircle, title: "Transparent Pulse Responses", desc: "Weekly individual sentiment signals across wellbeing, workload, role clarity, team dynamics, and purpose." },
  { icon: FileText, title: "Comments & Notes", desc: "Open-text responses, manager conversation notes, action item narratives. Rich qualitative context." },
  { icon: ClipboardList, title: "Performance Reviews", desc: "Structured performance management reports, goal assessments, development conversations." },
  { icon: Zap, title: "Action Items & Interventions", desc: "Manager actions taken, escalations logged, support provided. Full audit trail of care and response." },
];

const metricCombinations = [
  { formula: "Billed Hours", op: "×", formula2: "EP Score", desc: "Correlate revenue productivity with individual sentiment. Identify who's producing at the cost of their wellbeing.", audience: "Partners / Directors" },
  { formula: "% Target", op: "×", formula2: "Wellbeing", desc: "Map target achievement against wellbeing trends. Surface sustainable vs unsustainable performance.", audience: "Team Leaders" },
  { formula: "Overtime", op: "×", formula2: "Engagement", desc: "Track whether extra hours correlate with passion or pressure. Distinguish voluntary stretch from overload.", audience: "HR / People Team" },
  { formula: "Sick Leave", op: "×", formula2: "Workload Score", desc: "Early-warning system: rising absence + declining workload sentiment = intervention needed now.", audience: "Managers" },
  { formula: "Utilisation", op: "×", formula2: "Role Clarity", desc: "High utilisation + low role clarity = inefficiency risk. People working hard on the wrong things.", audience: "Operations" },
  { formula: "Revenue/FTE", op: "×", formula2: "Team Health", desc: "Board-level view: revenue per head mapped against team health index. Is growth sustainable?", audience: "Board / CxO" },
];

const gauges = [
  { value: "82%", label: "Utilisation", sub: "Target: 78%", color: "text-blue-500", stroke: "#3b82f6", offset: 42.7 },
  { value: "7.2", label: "EP Score", sub: "↓ 0.4 this month", color: "text-teal-500", stroke: "#14b8a6", offset: 64.1 },
  { value: "3", label: "At Risk", sub: "of 24 people", color: "text-amber-500", stroke: "#f59e0b", offset: 160 },
  { value: "85%", label: "Target Progress", sub: "YTD billable hrs", color: "text-green-500", stroke: "#22c55e", offset: 32 },
  { value: "4.2", label: "Avg Sick Days", sub: "Per person / qtr", color: "text-red-500", stroke: "#ef4444", offset: 150 },
];

const quadrantDots = [
  { color: "bg-red-500", top: "18%", left: "72%", size: 18, tip: "Sarah M. — 112% target, WB 8.1 → declining" },
  { color: "bg-red-500", top: "12%", left: "82%", size: 15, tip: "James K. — 118% target, 52hr avg week" },
  { color: "bg-red-500", top: "22%", left: "88%", size: 20, tip: "Priya S. — 125% target, WB dropped 2.1 pts" },
  { color: "bg-red-500", top: "8%", left: "76%", size: 14, tip: "Tom R. — 105% target, 3 sick days this month" },
  { color: "bg-amber-500", top: "15%", left: "18%", size: 15, tip: "Alex D. — 62% target, WB 8.4, low engagement" },
  { color: "bg-amber-500", top: "20%", left: "28%", size: 16, tip: "Lisa T. — 58% target, WB 7.9, role clarity low" },
  { color: "bg-amber-500", top: "10%", left: "14%", size: 14, tip: "Mark W. — 55% target, WB 8.8, overqualified" },
  { color: "bg-orange-500", top: "78%", left: "15%", size: 18, tip: "Chris B. — 45% target, WB 3.2, no actions taken" },
  { color: "bg-orange-500", top: "85%", left: "22%", size: 15, tip: "Emma L. — 52% target, WB 4.1, leave increasing" },
  { color: "bg-orange-500", top: "72%", left: "30%", size: 16, tip: "David H. — 60% target, WB 4.8, flagged twice" },
  { color: "bg-purple-500", top: "75%", left: "78%", size: 16, tip: "Rachel N. — 98% target, WB 4.5, overtime 12hr/wk" },
  { color: "bg-purple-500", top: "82%", left: "85%", size: 19, tip: "Jordan P. — 106% target, WB 3.8, 'struggling' flag" },
  { color: "bg-purple-500", top: "68%", left: "72%", size: 15, tip: "Nina F. — 92% target, WB 5.1, no leave taken" },
  { color: "bg-green-500", top: "42%", left: "48%", size: 15, tip: "Sam R. — 88% target, WB 7.4, stable" },
  { color: "bg-green-500", top: "38%", left: "55%", size: 14, tip: "Kate M. — 92% target, WB 7.8, improving" },
  { color: "bg-green-500", top: "45%", left: "42%", size: 16, tip: "Ben C. — 85% target, WB 7.1, engaged" },
  { color: "bg-green-500", top: "48%", left: "58%", size: 15, tip: "Amy W. — 95% target, WB 7.6, thriving" },
  { color: "bg-green-500", top: "35%", left: "50%", size: 13, tip: "Ryan J. — 82% target, WB 8.0, balanced" },
];

const scatterDots = [
  { color: "bg-red-500", left: "78%", top: "15%", size: 15, tip: "J. Kim — 118%, WB 8.6 ↓" },
  { color: "bg-red-500", left: "82%", top: "22%", size: 16, tip: "S. Martinez — 112%, WB 7.8 ↓↓" },
  { color: "bg-red-500", left: "88%", top: "18%", size: 16, tip: "P. Shah — 125%, WB 8.2 ↓" },
  { color: "bg-red-500", left: "75%", top: "28%", size: 18, tip: "T. Roberts — 108%, WB 7.2 ↓↓↓" },
  { color: "bg-red-500", left: "85%", top: "12%", size: 15, tip: "A. Chen — 130%, WB 8.8 ↓" },
  { color: "bg-red-500", left: "92%", top: "25%", size: 14, tip: "M. O'Brien — 128%, WB 7.5 ↓↓" },
  { color: "bg-purple-500", left: "76%", top: "65%", size: 16, tip: "R. Nguyen — 98%, WB 4.5" },
  { color: "bg-purple-500", left: "82%", top: "72%", size: 15, tip: "J. Park — 106%, WB 3.8" },
  { color: "bg-purple-500", left: "72%", top: "60%", size: 18, tip: "N. Foster — 92%, WB 5.1" },
  { color: "bg-purple-500", left: "86%", top: "68%", size: 14, tip: "L. Thompson — 110%, WB 4.2" },
  { color: "bg-amber-500", left: "18%", top: "15%", size: 15, tip: "A. Davis — 42%, WB 8.4" },
  { color: "bg-amber-500", left: "22%", top: "20%", size: 16, tip: "L. Turner — 48%, WB 7.9" },
  { color: "bg-amber-500", left: "14%", top: "10%", size: 14, tip: "M. Walker — 35%, WB 8.8" },
  { color: "bg-amber-500", left: "26%", top: "25%", size: 15, tip: "B. Lee — 55%, WB 7.6" },
  { color: "bg-orange-500", left: "16%", top: "78%", size: 16, tip: "C. Brown — 38%, WB 3.2" },
  { color: "bg-orange-500", left: "22%", top: "85%", size: 15, tip: "E. Lewis — 45%, WB 2.8" },
  { color: "bg-orange-500", left: "28%", top: "72%", size: 18, tip: "D. Harris — 52%, WB 4.1" },
  { color: "bg-orange-500", left: "12%", top: "82%", size: 14, tip: "F. Young — 30%, WB 2.5" },
  { color: "bg-orange-500", left: "30%", top: "80%", size: 15, tip: "G. King — 48%, WB 3.6" },
  { color: "bg-green-500", left: "48%", top: "32%", size: 14, tip: "K. Morris — 78%, WB 7.4" },
  { color: "bg-green-500", left: "55%", top: "28%", size: 15, tip: "S. Rogers — 85%, WB 7.8" },
  { color: "bg-green-500", left: "42%", top: "35%", size: 14, tip: "B. Cooper — 72%, WB 7.1" },
  { color: "bg-green-500", left: "52%", top: "40%", size: 16, tip: "A. Wilson — 82%, WB 6.8" },
  { color: "bg-green-500", left: "58%", top: "30%", size: 14, tip: "L. Phillips — 90%, WB 7.6" },
  { color: "bg-green-500", left: "45%", top: "26%", size: 15, tip: "R. James — 75%, WB 8.0" },
  { color: "bg-green-500", left: "62%", top: "35%", size: 14, tip: "N. Baker — 92%, WB 7.3" },
  { color: "bg-green-500", left: "50%", top: "38%", size: 15, tip: "T. Green — 80%, WB 6.9" },
  { color: "bg-green-500", left: "40%", top: "30%", size: 13, tip: "J. Adams — 70%, WB 7.5" },
  { color: "bg-green-500", left: "56%", top: "42%", size: 14, tip: "M. Hall — 86%, WB 6.6" },
  { color: "bg-gray-400", left: "35%", top: "50%", size: 12, tip: "W. Robinson — 65%, WB 5.8" },
  { color: "bg-gray-400", left: "65%", top: "52%", size: 12, tip: "V. Taylor — 90%, WB 5.5" },
  { color: "bg-gray-400", left: "38%", top: "55%", size: 12, tip: "U. Clark — 68%, WB 5.2" },
];

const trendCards = [
  {
    title: "Burnout Risk",
    icon: Flame,
    count: "6",
    desc: "High performers with declining wellbeing. Averaging 48+ hrs/week with 2+ pulse score drops in 8 weeks.",
    color: "bg-red-500",
    textColor: "text-red-500",
    bars: [35, 42, 50, 58, 65, 72, 78, 85, 90, 95, 98, 100],
  },
  {
    title: "Boredom Risk",
    icon: Zap,
    count: "4",
    desc: "Wellbeing stable but output significantly below target. Engagement flat or declining. Development gap likely.",
    color: "bg-amber-500",
    textColor: "text-amber-500",
    bars: [60, 58, 55, 52, 50, 48, 46, 44, 42, 40, 38, 36],
  },
  {
    title: "Resignation Risk",
    icon: LogOut,
    count: "5",
    desc: "Both performance and wellbeing below thresholds. Disengagement pattern. Avg time in this zone before exit: 14 weeks.",
    color: "bg-orange-500",
    textColor: "text-orange-500",
    bars: [55, 62, 68, 75, 80, 85, 88, 90, 92, 95, 98, 100],
  },
  {
    title: "Optimal Zone",
    icon: CheckCircle2,
    count: "38%",
    desc: "Sustainable performers. Target 70–100% with wellbeing above 6.5 and stable or improving trends.",
    color: "bg-green-500",
    textColor: "text-green-500",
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

export default function PerformanceIntelligence() {
  usePageMeta({
    title: "Performance Intelligence | Everperform",
    description: "Everperform connects subjective sentiment data with objective performance data to give every level of management the intelligence to act before small signals become big problems.",
    canonical: "https://everperform.com/performance-intelligence",
    ogTitle: "Performance Intelligence — Where Feeling Meets Fact",
  });

  const [activeSection, setActiveSection] = useState("convergence");

  const handleScroll = useCallback(() => {
    const sections = sectionNavItems.map((item) => document.getElementById(item.id));
    let current = "convergence";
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
        <section className="py-20 md:py-28 bg-gradient-to-b from-background via-primary/5 to-card relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-accent/10 blur-3xl pointer-events-none" />
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl flex-1"
              >
                <Badge variant="secondary" data-testid="badge-hero">Performance Intelligence</Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mt-6 mb-6">
                  Where <span className="text-primary">feeling</span> meets <span className="text-primary">fact</span>.
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                  Everperform connects <strong className="text-foreground">subjective sentiment data</strong> — how people feel — with <strong className="text-foreground">objective performance data</strong> — what the numbers say — to give every level of management the intelligence to act before small signals become big problems.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.3 }}
                className="flex-shrink-0 w-[280px] h-[280px] md:w-[380px] md:h-[380px] relative"
                data-testid="icon-feeling-meets-fact"
              >
                {/* Outer orbiting rings */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute inset-[5%] rounded-full border border-primary/10" />
                  <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary/30" />
                  <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary/20" />
                </motion.div>
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute inset-[12%] rounded-full border border-dashed border-primary/8" />
                  <div className="absolute top-[12%] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-400/40" />
                  <div className="absolute right-[12%] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-teal-400/30" />
                </motion.div>

                <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full relative z-10">
                  <defs>
                    <linearGradient id="gearBody" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.35" />
                      <stop offset="50%" stopColor="#64748b" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#475569" stopOpacity="0.2" />
                    </linearGradient>
                    <linearGradient id="gearFace" x1="20%" y1="0%" x2="80%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.04" />
                    </linearGradient>
                    <linearGradient id="heartFill" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fb923c" stopOpacity="0.28" />
                      <stop offset="40%" stopColor="#f97316" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#ea580c" stopOpacity="0.15" />
                    </linearGradient>
                    <linearGradient id="heartSheen" x1="30%" y1="0%" x2="70%" y2="60%">
                      <stop offset="0%" stopColor="#fff" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="convergenceGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                      <stop offset="40%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#f97316" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                    </radialGradient>
                    <filter id="softGlow">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* === GEAR (Performance / Data) — left === */}
                  <motion.g
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "135px 195px" }}
                  >
                    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                      <rect
                        key={angle}
                        x="127"
                        y="105"
                        width="16"
                        height="20"
                        rx="3"
                        fill="url(#gearBody)"
                        stroke="#64748b"
                        strokeWidth="0.5"
                        strokeOpacity="0.3"
                        transform={`rotate(${angle} 135 195)`}
                      />
                    ))}
                    <circle cx="135" cy="195" r="72" fill="url(#gearBody)" stroke="#64748b" strokeWidth="1.2" strokeOpacity="0.2" />
                    <circle cx="135" cy="195" r="62" fill="url(#gearFace)" stroke="hsl(var(--primary))" strokeWidth="0.8" strokeOpacity="0.25" />
                  </motion.g>

                  {/* Circuit board pattern (stationary over gear) */}
                  <g opacity="0.5">
                    <line x1="100" y1="175" x2="125" y2="175" stroke="hsl(var(--primary))" strokeWidth="1.2" />
                    <line x1="125" y1="175" x2="125" y2="190" stroke="hsl(var(--primary))" strokeWidth="1.2" />
                    <line x1="125" y1="190" x2="150" y2="190" stroke="hsl(var(--primary))" strokeWidth="1.2" />
                    <line x1="150" y1="190" x2="150" y2="210" stroke="hsl(var(--primary))" strokeWidth="1.2" />
                    <line x1="110" y1="200" x2="135" y2="200" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.7" />
                    <line x1="135" y1="200" x2="135" y2="220" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.7" />
                    <line x1="108" y1="185" x2="120" y2="185" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.6" />
                    <line x1="120" y1="185" x2="120" y2="205" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.6" />
                    <line x1="140" y1="170" x2="160" y2="170" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.5" />
                    <line x1="160" y1="170" x2="160" y2="185" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.5" />
                    {/* Nodes */}
                    <circle cx="100" cy="175" r="2.5" fill="hsl(var(--primary))" opacity="0.6" />
                    <circle cx="150" cy="210" r="2.5" fill="hsl(var(--primary))" opacity="0.6" />
                    <circle cx="135" cy="220" r="2" fill="hsl(var(--primary))" opacity="0.5" />
                    <circle cx="110" cy="200" r="2" fill="hsl(var(--primary))" opacity="0.5" />
                    <circle cx="108" cy="185" r="2" fill="hsl(var(--primary))" opacity="0.4" />
                    <circle cx="160" cy="185" r="2" fill="hsl(var(--primary))" opacity="0.5" />
                    <circle cx="140" cy="170" r="2" fill="hsl(var(--primary))" opacity="0.4" />
                  </g>

                  {/* Bar chart inside gear */}
                  <g>
                    <rect x="115" y="180" width="40" height="30" rx="3" fill="hsl(var(--primary))" opacity="0.08" stroke="hsl(var(--primary))" strokeWidth="0.8" strokeOpacity="0.2" />
                    <rect x="120" y="198" width="5" height="9" rx="1" fill="hsl(var(--primary))" opacity="0.45" />
                    <rect x="127" y="192" width="5" height="15" rx="1" fill="hsl(var(--primary))" opacity="0.55" />
                    <rect x="134" y="195" width="5" height="12" rx="1" fill="hsl(var(--primary))" opacity="0.45" />
                    <rect x="141" y="187" width="5" height="20" rx="1" fill="hsl(var(--primary))" opacity="0.65" />
                    <polyline points="122,199 130,193 137,196 144,188" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" strokeOpacity="0.8" strokeLinecap="round" strokeLinejoin="round" />
                  </g>

                  {/* === HEART (Wellbeing / People) — right === */}
                  <g transform="translate(275, 195)">
                    <path
                      d="M0,58 C0,58 -72,-12 -72,-42 C-72,-65 -50,-78 -34,-78 C-17,-78 -6,-66 0,-52 C6,-66 17,-78 34,-78 C50,-78 72,-65 72,-42 C72,-12 0,58 0,58Z"
                      fill="url(#heartFill)"
                      stroke="#f97316"
                      strokeWidth="1.2"
                      strokeOpacity="0.3"
                    />
                    <path
                      d="M0,58 C0,58 -72,-12 -72,-42 C-72,-65 -50,-78 -34,-78 C-17,-78 -6,-66 0,-52 C6,-66 17,-78 34,-78 C50,-78 72,-65 72,-42 C72,-12 0,58 0,58Z"
                      fill="url(#heartSheen)"
                    />

                    {/* Flowing wave lines */}
                    <motion.g
                      animate={{ y: [0, -3, 0, 3, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <path d="M-38,-8 C-28,-18 -14,-2 0,-14 C14,-2 28,-18 38,-8" stroke="#fdba74" strokeWidth="1.5" fill="none" opacity="0.4" strokeLinecap="round" />
                      <path d="M-32,4 C-22,-6 -8,8 6,-4 C18,8 30,-6 36,4" stroke="#fdba74" strokeWidth="1.5" fill="none" opacity="0.35" strokeLinecap="round" />
                      <path d="M-26,16 C-16,6 -2,20 12,10 C24,20 30,6 34,16" stroke="#fdba74" strokeWidth="1.2" fill="none" opacity="0.25" strokeLinecap="round" />
                    </motion.g>

                    {/* People silhouettes */}
                    <g opacity="0.5">
                      <circle cx="0" cy="-44" r="8" stroke="#ea580c" strokeWidth="1.5" fill="none" />
                      <path d="M-12,-30 Q0,-36 12,-30" stroke="#ea580c" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                      <circle cx="-18" cy="-42" r="5.5" stroke="#ea580c" strokeWidth="1.2" fill="none" opacity="0.7" />
                      <circle cx="18" cy="-42" r="5.5" stroke="#ea580c" strokeWidth="1.2" fill="none" opacity="0.7" />
                      <path d="M-26,-32 Q-18,-36 -10,-33" stroke="#ea580c" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.6" />
                      <path d="M10,-33 Q18,-36 26,-32" stroke="#ea580c" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.6" />
                    </g>

                    {/* Inner warm glow */}
                    <circle cx="0" cy="8" r="18" fill="url(#warmGlow)" />
                    <motion.circle
                      cx="0" cy="8" r="8"
                      fill="#f97316"
                      opacity="0.2"
                      animate={{ r: [7, 10, 7], opacity: [0.15, 0.25, 0.15] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </g>

                  {/* === CONVERGENCE ZONE — center overlap === */}
                  {/* Energy streams from gear to heart */}
                  <motion.g
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <line x1="175" y1="185" x2="200" y2="190" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeDasharray="3 4" />
                    <line x1="178" y1="195" x2="200" y2="195" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeDasharray="3 4" />
                    <line x1="175" y1="205" x2="200" y2="200" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeDasharray="3 4" />
                  </motion.g>
                  <motion.g
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                  >
                    <line x1="210" y1="190" x2="235" y2="185" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 4" />
                    <line x1="210" y1="195" x2="232" y2="195" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 4" />
                    <line x1="210" y1="200" x2="235" y2="205" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 4" />
                  </motion.g>

                  {/* Central convergence glow */}
                  <motion.circle
                    cx="205"
                    cy="195"
                    r="24"
                    fill="url(#convergenceGlow)"
                    animate={{ r: [18, 28, 18], opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <circle cx="205" cy="195" r="7" fill="hsl(var(--primary))" opacity="0.6" filter="url(#softGlow)" />
                  <circle cx="205" cy="195" r="3" fill="white" opacity="0.8" />

                  {/* Floating data particles */}
                  {[
                    { cx: 90, cy: 155, r: 1.5, delay: 0 },
                    { cx: 170, cy: 140, r: 1, delay: 0.8 },
                    { cx: 160, cy: 230, r: 1.5, delay: 1.5 },
                    { cx: 240, cy: 140, r: 1, delay: 0.4 },
                    { cx: 310, cy: 150, r: 1.5, delay: 1 },
                    { cx: 320, cy: 240, r: 1, delay: 2 },
                  ].map((p, i) => (
                    <motion.circle
                      key={`particle-${i}`}
                      cx={p.cx}
                      cy={p.cy}
                      r={p.r}
                      fill="hsl(var(--primary))"
                      animate={{ opacity: [0, 0.6, 0], y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
                    />
                  ))}

                  {/* Labels */}
                  <text x="135" y="250" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontWeight="600" letterSpacing="0.05em" opacity="0.6">PERFORMANCE</text>
                  <text x="275" y="270" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="10" fontWeight="600" letterSpacing="0.05em" opacity="0.6">WELLBEING</text>
                </svg>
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

        {/* Section 1: Data Convergence */}
        <section id="convergence" className="scroll-mt-32 py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="secondary" data-testid="badge-convergence">How It Works</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-3">
                Two data streams. <span className="text-primary">One intelligence engine.</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                Traditional platforms look at performance or wellbeing in isolation. Everperform combines both at the individual level — creating a complete picture that enables genuinely proactive management.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-0 mt-10">
              {/* Objective Data */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-4 bg-blue-50/50 dark:bg-blue-950/20 border h-full">
                  <h3 className="text-sm font-bold mb-0.5">Objective Data</h3>
                  <p className="text-xs text-muted-foreground italic mb-2">Factual, measurable, system-generated</p>
                  <div className="space-y-0">
                    {objectiveData.map((item) => (
                      <div key={item.title} className="flex items-start gap-2 py-2 border-b border-border/50 last:border-b-0">
                        <div className="w-6 h-6 rounded-md bg-blue-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <item.icon className="w-3 h-3 text-blue-500" />
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold leading-tight">{item.title}</h4>
                          <p className="text-[10px] text-muted-foreground leading-snug">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Center - Convergence */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-row lg:flex-col items-center justify-center px-4 py-6 lg:py-0"
              >
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowRight className="w-10 h-10 text-primary" />
                </motion.div>
                <Card className="bg-foreground text-background rounded-md p-5 text-center w-[170px] mx-4 lg:mx-0 lg:my-4">
                  <BrainCircuit className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-[10px] uppercase tracking-wider text-primary font-semibold">Powered by</p>
                  <p className="text-base font-bold mt-1 leading-tight">Everperform Intelligence</p>
                  <p className="text-[10px] opacity-50 mt-1.5">AI correlation engine</p>
                </Card>
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="rotate-180 lg:rotate-0"
                >
                  <ArrowRight className="w-10 h-10 text-primary rotate-180" />
                </motion.div>
              </motion.div>

              {/* Subjective Data */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="p-4 bg-teal-50/50 dark:bg-teal-950/20 border h-full">
                  <h3 className="text-sm font-bold mb-0.5">Subjective Data</h3>
                  <p className="text-xs text-muted-foreground italic mb-2">Sentiment, feeling, human-reported</p>
                  <div className="space-y-0">
                    {subjectiveData.map((item) => (
                      <div key={item.title} className="flex items-start gap-2 py-2 border-b border-border/50 last:border-b-0">
                        <div className="w-6 h-6 rounded-md bg-teal-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <item.icon className="w-3 h-3 text-teal-500" />
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold leading-tight">{item.title}</h4>
                          <p className="text-[10px] text-muted-foreground leading-snug">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Insight Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-6 mt-8 bg-teal-50/50 dark:bg-teal-950/20 border-teal-200/50 dark:border-teal-800/30">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  <h4 className="text-sm font-bold text-primary">The Convergence Insight</h4>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Neither data stream tells the full story alone. An employee hitting 110% of their billing target looks like a star performer — until you see their wellbeing score has dropped 30% over 8 weeks, their sick leave is climbing, and they've flagged "workload" as a concern twice. That's not performance. That's a burnout trajectory. Everperform sees both.
                </p>
              </Card>
            </motion.div>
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

            <Card className="p-6 md:p-8 mt-10">
              <h3 className="text-xl font-bold mb-2">Example Metric Combinations</h3>
              <p className="text-sm text-muted-foreground mb-6">Configure any pairing of objective and subjective data to create the views your leaders need.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {metricCombinations.map((metric, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <Card className="p-4 hover-elevate h-full" data-testid={`card-metric-${i}`}>
                      <p className="text-sm font-semibold mb-2">
                        {metric.formula} <span className="text-primary font-bold">{metric.op}</span> {metric.formula2}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{metric.desc}</p>
                      <Badge variant="secondary">{metric.audience}</Badge>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </Card>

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

        {/* Section 3: Quadrant */}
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

                {/* Top-left: Boredom */}
                <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-amber-500/10 dark:bg-amber-500/8 border-b-[3px] border-r-[3px] border-border/40 flex flex-col items-center justify-center p-6 z-[2]">
                  <Zap className="w-10 h-10 text-amber-500 mb-2" />
                  <span className="text-base font-bold text-amber-600 dark:text-amber-400">Boredom Risk</span>
                  <span className="text-sm text-muted-foreground text-center mt-1 leading-tight">High wellbeing, low output. Underutilised or coasting.</span>
                </div>
                {/* Top-right: Burnout */}
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-red-500/10 dark:bg-red-500/8 border-b-[3px] border-border/40 flex flex-col items-center justify-center p-6 z-[2]">
                  <Flame className="w-10 h-10 text-red-500 mb-2" />
                  <span className="text-base font-bold text-red-600 dark:text-red-400">Burnout Risk</span>
                  <span className="text-sm text-muted-foreground text-center mt-1 leading-tight">High wellbeing + high output — but for how long?</span>
                </div>
                {/* Bottom-left: Resignation */}
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-orange-500/10 dark:bg-orange-500/8 border-r-[3px] border-border/40 flex flex-col items-center justify-center p-6 z-[2]">
                  <LogOut className="w-10 h-10 text-orange-500 mb-2" />
                  <span className="text-base font-bold text-orange-600 dark:text-orange-400">Resignation Risk</span>
                  <span className="text-sm text-muted-foreground text-center mt-1 leading-tight">Low wellbeing, low output. Disengaged.</span>
                </div>
                {/* Bottom-right: Role Risk */}
                <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-purple-500/10 dark:bg-purple-500/8 flex flex-col items-center justify-center p-6 z-[2]">
                  <UserX className="w-10 h-10 text-purple-500 mb-2" />
                  <span className="text-base font-bold text-purple-600 dark:text-purple-400">Role Risk</span>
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
                { color: "bg-red-500", label: "Burnout Risk" },
                { color: "bg-amber-500", label: "Boredom Risk" },
                { color: "bg-orange-500", label: "Resignation Risk" },
                { color: "bg-purple-500", label: "Role Risk" },
                { color: "bg-green-500", label: "Optimal" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                  {item.label}
                </div>
              ))}
            </div>

            {/* Quadrant Insight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-6 mt-8 bg-teal-50/50 dark:bg-teal-950/20 border-teal-200/50 dark:border-teal-800/30">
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
                  { label: "Billing data only", width: "78%", value: "78%", gradient: "from-blue-500 to-blue-400", text: "78% rated \"on track\"" },
                  { label: "Wellbeing only", width: "65%", value: "65%", gradient: "from-teal-500 to-teal-400", text: "65% rated \"healthy\"" },
                  { label: "Combined view", width: "38%", value: "38%", gradient: "from-green-500 to-green-400", text: "38% sustainably performing" },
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
                <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-amber-500/8 dark:bg-amber-500/5 rounded-tl-md z-[1]" />
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-red-500/8 dark:bg-red-500/5 rounded-tr-md z-[1]" />
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-orange-500/8 dark:bg-orange-500/5 rounded-bl-md z-[1]" />
                <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-purple-500/8 dark:bg-purple-500/5 rounded-br-md z-[1]" />

                {/* Quadrant divider lines */}
                <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-border/60 z-[2]" />
                <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-border/60 z-[2]" />

                {/* Quadrant labels */}
                <span className="absolute top-3 left-4 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wide z-[3]">Boredom Risk</span>
                <span className="absolute top-3 right-4 text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wide z-[3]">Burnout Risk</span>
                <span className="absolute bottom-10 left-4 text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wide z-[3]">Resignation Risk</span>
                <span className="absolute bottom-10 right-4 text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wide z-[3]">Role Risk</span>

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
                  avatarBg: "bg-red-500",
                  badgeText: "Burnout Risk",
                  badgeIcon: Flame,
                  badgeBg: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
                  accentColor: "text-red-500",
                  borderColor: "border-t-red-500",
                  stats: [
                    { label: "Target", value: "125%", color: "text-red-500" },
                    { label: "EP Score", value: "6.1 ↓", color: "text-red-500" },
                    { label: "Avg Week", value: "54 hrs", color: "" },
                    { label: "Sick Leave", value: "6 days", color: "text-amber-500" },
                  ],
                  insight: "Wellbeing down 2.1 pts in 8 weeks. Workload flagged twice, sick leave doubling. 60% probability of medical leave within 12 weeks.",
                },
                {
                  id: "jordan",
                  initials: "JP",
                  name: "Jordan Park",
                  role: "Manager — Advisory",
                  avatarBg: "bg-purple-500",
                  badgeText: "Role Risk",
                  badgeIcon: UserX,
                  badgeBg: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
                  accentColor: "text-purple-500",
                  borderColor: "border-t-purple-500",
                  stats: [
                    { label: "Target", value: "106%", color: "" },
                    { label: "EP Score", value: "3.8 ↓", color: "text-purple-500" },
                    { label: "Leave", value: "0 days", color: "text-red-500" },
                    { label: "Role Clarity", value: "2.4", color: "text-red-500" },
                  ],
                  insight: "Critically low wellbeing for 3 months. Zero leave taken, role clarity lowest in team. Resignation event likely without urgent intervention.",
                },
                {
                  id: "chris",
                  initials: "CB",
                  name: "Chris Barnes",
                  role: "Graduate — Tax",
                  avatarBg: "bg-orange-500",
                  badgeText: "Resignation Risk",
                  badgeIcon: LogOut,
                  badgeBg: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
                  accentColor: "text-orange-500",
                  borderColor: "border-t-orange-500",
                  stats: [
                    { label: "Target", value: "45%", color: "text-orange-500" },
                    { label: "EP Score", value: "3.2 ↓", color: "text-red-500" },
                    { label: "Engagement", value: "Low", color: "text-orange-500" },
                    { label: "Actions", value: "0", color: "text-red-500" },
                  ],
                  insight: "Both performance and wellbeing critically low. No manager actions recorded in 10 weeks. High flight risk — disengagement pattern typical of pre-resignation.",
                },
                {
                  id: "sam",
                  initials: "SR",
                  name: "Sam Reynolds",
                  role: "Senior Analyst",
                  avatarBg: "bg-green-500",
                  badgeText: "Optimal",
                  badgeIcon: CheckCircle2,
                  badgeBg: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
                  accentColor: "text-green-500",
                  borderColor: "border-t-green-500",
                  stats: [
                    { label: "Target", value: "88%", color: "text-green-500" },
                    { label: "EP Score", value: "7.4", color: "text-green-500" },
                    { label: "Trend", value: "Stable", color: "text-green-500" },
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
                  <Card className="bg-foreground text-background p-4 flex items-center gap-3 rounded-md">
                    <layer.icon className="w-6 h-6 flex-shrink-0" />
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
        <section className="py-20 md:py-28 bg-gradient-to-br from-foreground to-foreground/90 text-background">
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
              <p className="text-background/70 mb-8 leading-relaxed">
                Book a demo to experience how Everperform reveals what performance data alone can't.
              </p>
              <Link href="/demo">
                <Button size="lg" data-testid="button-cta-demo">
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
