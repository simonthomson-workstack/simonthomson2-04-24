"use client";

import { useState, useMemo, useEffect, Fragment } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import {
  Users,
  TrendingUp,
  AlertTriangle,
  Search,
  ArrowUpDown,
  ChevronUp,
  ChevronDown,
  ExternalLink,
  Activity,
  Shield,
  Filter,
  Calendar,
  Brain,
  Heart,
  Zap,
  Target,
  FileText,
  Bell,
  CheckCircle,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  User,
} from "lucide-react";

const whgLogo = "/assets/whg-lockup.png";
const evedaLogo = "/assets/Eveda_Logo_-_Blue_&_Trans_1774342674428.png";
const everperformLogo = "/assets/Everperform_Logo_White_&_Trans_1774342713551.png";

import {
  heatmapData,
  heatmapMetricKeys,
  heatmapMindMetricKeys,
  heatmapMetricLabels,
  riskColors,
  personas,
  type HeatmapEntry,
} from "@/data/whg-eveda-data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

type SortField = "name" | "age" | "compositeScore";
type SortDirection = "asc" | "desc";

const riskBandOrder: Record<string, number> = {
  "Low Risk": 0,
  "Low-Moderate": 1,
  "Moderate": 2,
  "High": 3,
  "Very High": 4,
};

const riskBandColors: Record<string, string> = {
  "Low Risk": "#22c55e",
  "Low-Moderate": "#3b82f6",
  "Moderate": "#eab308",
  "High": "#f97316",
  "Very High": "#ef4444",
};

const cellColors: Record<string, string> = {
  "Optimal": "bg-green-500/25 text-green-300",
  "Normal": "bg-blue-500/25 text-blue-300",
  "Borderline": "bg-yellow-500/25 text-yellow-300",
  "Elevated": "bg-orange-500/25 text-orange-300",
  "High Risk": "bg-red-500/25 text-red-300",
};

function getRiskBandColors(band: string): string {
  if (band === "Low Risk") return "bg-green-500/20 text-green-400 border-green-500/30";
  if (band === "Low-Moderate") return "bg-blue-500/20 text-blue-400 border-blue-500/30";
  if (band === "Moderate") return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
  if (band === "High") return "bg-orange-500/20 text-orange-400 border-orange-500/30";
  if (band === "Very High") return "bg-red-500/20 text-red-400 border-red-500/30";
  return "bg-white/10 text-white/60";
}

const monthLabels = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];

const trendData = monthLabels.map((month, i) => {
  const base = 72 + i * 2.8;
  return {
    month,
    avgScore: +(base + Math.sin(i * 0.8) * 2).toFixed(1),
    lowRisk: Math.round(22 + i * 2.5),
    moderate: Math.round(15 - i * 1.2),
    high: Math.round(8 - i * 0.8),
    engagement: +(68 + i * 3.2 + Math.cos(i) * 1.5).toFixed(1),
    wellbeing: +(65 + i * 2.5 + Math.sin(i * 1.2) * 2).toFixed(1),
  };
});

const redFlagAlerts = [
  { id: "RF001", personId: "P009", name: "Andrew Chen", severity: "critical" as const, metric: "Depression (DASS)", detail: "Severe depression score detected — significant decline from previous Normal baseline", daysAgo: 3, category: "mind" as const, anonymized: false },
  { id: "RF002", personId: "P039", name: "Aisha Mansour", severity: "critical" as const, metric: "Depression (DASS)", detail: "Extremely severe depression score — requires immediate wellbeing intervention", daysAgo: 1, category: "mind" as const, anonymized: false },
  { id: "RF003", personId: "P006", name: "Olivia Bennett", severity: "high" as const, metric: "Blood Pressure", detail: "SBP 141 mmHg — Stage 1 hypertension with elevated BMI (31.3)", daysAgo: 5, category: "body" as const, anonymized: false },
  { id: "RF004", personId: null, name: "Participant 12", severity: "high" as const, metric: "Depression (DASS)", detail: "Severe depression score with declining engagement — recommend coaching session", daysAgo: 7, category: "mind" as const, anonymized: true },
  { id: "RF005", personId: null, name: "Participant 28", severity: "moderate" as const, metric: "Multiple Biomarkers", detail: "Elevated cholesterol ratio, borderline liver enzymes, rising blood sugar", daysAgo: 12, category: "body" as const, anonymized: true },
  { id: "RF006", personId: "P045", name: "Sophie Kingston", severity: "moderate" as const, metric: "Wellbeing Score", detail: "Wellbeing score dropped 15% over past 30 days — work-life balance concern", daysAgo: 8, category: "mind" as const, anonymized: false },
  { id: "RF007", personId: null, name: "Participant 37", severity: "moderate" as const, metric: "Anxiety (DASS)", detail: "Moderate anxiety score — participant has not consented to name sharing", daysAgo: 10, category: "mind" as const, anonymized: true },
];

const plannedActivities = [
  { id: "ACT001", title: "HubX Diagnostic Scan Day — Round 2", date: "Apr 7–8, 2026", location: "WHG Melbourne Office, L14", type: "diagnostic" as const, participants: 50, status: "confirmed" as const },
  { id: "ACT002", title: "High Performance Retreat", date: "Apr 25–26, 2026", location: "Golden Door, Elysia", type: "retreat" as const, participants: 50, status: "planning" as const },
  { id: "ACT003", title: "Guest Speaker: Dr Stacey Sims", date: "May 12, 2026", location: "WHG Melbourne Office", type: "speaker" as const, participants: 50, status: "confirmed" as const },
  { id: "ACT004", title: "1:1 Coaching Sessions — April Block", date: "Apr 14–18, 2026", location: "Virtual / In-person", type: "coaching" as const, participants: 20, status: "scheduling" as const },
  { id: "ACT005", title: "Nutritionist Workshop", date: "May 5, 2026", location: "WHG Melbourne Office", type: "workshop" as const, participants: 50, status: "planning" as const },
];

const interventions = [
  { id: "INT001", personId: "P039", name: "Aisha Mansour", type: "Wellbeing Check-in", status: "active" as const, assignedTo: "Dr. Sarah Wellbeing Coach", startDate: "Mar 22, 2026", notes: "Referred to external psychologist. Weekly check-ins scheduled." },
  { id: "INT002", personId: "P009", name: "Andrew Chen", type: "Mental Health Support", status: "active" as const, assignedTo: "Internal EAP + Coach", startDate: "Mar 20, 2026", notes: "EAP referral made. Coaching session booked for Apr 2." },
  { id: "INT003", personId: "P006", name: "Olivia Bennett", type: "Health Management Plan", status: "active" as const, assignedTo: "GP via UpDoc", startDate: "Mar 18, 2026", notes: "BP monitoring plan. Dietitian referral for weight management." },
  { id: "INT004", personId: "P013", name: "Patrick O'Sullivan", type: "Coaching Engagement", status: "monitoring" as const, assignedTo: "Performance Coach", startDate: "Mar 10, 2026", notes: "Bi-weekly coaching. Engagement improving slightly." },
  { id: "INT005", personId: "P017", name: "Nathan Beaumont", type: "Lifestyle Modification", status: "monitoring" as const, assignedTo: "Dietitian + Fitness Coach", startDate: "Mar 5, 2026", notes: "Diet plan initiated. Walking program started. Next blood test in 6 weeks." },
];

const aiRecommendations = [
  { id: "AI001", priority: "high" as const, title: "Schedule urgent wellbeing check-ins", detail: "2 participants showing critical depression scores. Recommend immediate 1:1 sessions with qualified psychologist and follow-up within 48 hours.", affectedCount: 2, category: "Wellbeing" },
  { id: "AI002", priority: "high" as const, title: "Cardiovascular risk mitigation", detail: "3 participants with elevated blood pressure combined with high BMI. Recommend GP referral and structured exercise program through fitness coach.", affectedCount: 3, category: "Health" },
  { id: "AI003", priority: "medium" as const, title: "Cholesterol management cohort", detail: "8 participants with borderline-to-elevated LDL-C levels. Consider group nutrition workshop and individual dietitian consultations.", affectedCount: 8, category: "Health" },
  { id: "AI004", priority: "medium" as const, title: "Stress management programme", detail: "12 participants reporting moderate+ stress on DASS. Recommend mindfulness workshop at upcoming retreat and ongoing resilience coaching.", affectedCount: 12, category: "Wellbeing" },
  { id: "AI005", priority: "low" as const, title: "Engagement boost for remote team", detail: "Perth-based team members showing 8% lower engagement than Melbourne cohort. Consider dedicated virtual social events and peer mentoring pairs.", affectedCount: 6, category: "Engagement" },
];

const CHART_COLORS = {
  cyan: "#22d3ee",
  violet: "#8b5cf6",
  emerald: "#10b981",
  orange: "#f97316",
  red: "#ef4444",
  blue: "#3b82f6",
  pink: "#ec4899",
};

const activityTypeColors: Record<string, string> = {
  diagnostic: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  retreat: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  speaker: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  coaching: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  workshop: "bg-pink-500/20 text-pink-400 border-pink-500/30",
};

const activityStatusColors: Record<string, string> = {
  confirmed: "bg-green-500/20 text-green-400",
  planning: "bg-yellow-500/20 text-yellow-400",
  scheduling: "bg-blue-500/20 text-blue-400",
};

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl ${className}`}>
      {children}
    </div>
  );
}

export default function PartnersWhgEvedaCoach() {

  const [searchQuery, setSearchQuery] = useState("");
  const [genderFilter, setGenderFilter] = useState<"All" | "M" | "F">("All");
  const [riskFilter, setRiskFilter] = useState<string>("All");
  const [sortField, setSortField] = useState<SortField>("compositeScore");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [activeTab, setActiveTab] = useState<"overview" | "alerts" | "activities" | "report">("overview");
  const [expandedParticipant, setExpandedParticipant] = useState<string | null>(null);
  const [expandedHeatmapRow, setExpandedHeatmapRow] = useState<string | null>(null);
  const [showAllBodyMetrics, setShowAllBodyMetrics] = useState(false);
  const [cardPage, setCardPage] = useState(0);
  const CARDS_PER_PAGE = 12;

  const majorBodyKeys = ["bmi", "bodyFat", "sbp", "spo2", "hemoglobin", "ldlC", "tg", "egfr"] as const;
  const minorBodyKeys = ["hdlC", "alt", "rbs", "fev1Fvc"] as const;
  const visibleBodyKeys = showAllBodyMetrics ? heatmapMetricKeys : majorBodyKeys;

  useEffect(() => { setCardPage(0); }, [searchQuery, genderFilter, riskFilter, sortField, sortDirection]);

  const filteredData = useMemo(() => {
    let data = [...heatmapData];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (genderFilter !== "All") {
      data = data.filter((p) => p.gender === genderFilter);
    }
    if (riskFilter !== "All") {
      data = data.filter((p) => p.riskBand === riskFilter);
    }
    data.sort((a, b) => {
      let cmp = 0;
      if (sortField === "name") cmp = a.name.localeCompare(b.name);
      else if (sortField === "age") cmp = a.age - b.age;
      else cmp = a.compositeScore - b.compositeScore;
      return sortDirection === "asc" ? cmp : -cmp;
    });
    return data;
  }, [searchQuery, genderFilter, riskFilter, sortField, sortDirection]);

  const stats = useMemo(() => {
    const total = heatmapData.length;
    const avgScore = heatmapData.reduce((s, p) => s + p.compositeScore, 0) / total;
    const riskDist: Record<string, number> = {};
    heatmapData.forEach((p) => {
      riskDist[p.riskBand] = (riskDist[p.riskBand] || 0) + 1;
    });
    const atRisk = heatmapData.filter(
      (p) => p.riskBand === "Moderate" || p.riskBand === "High" || p.riskBand === "Very High"
    ).length;
    const criticalAlerts = redFlagAlerts.filter((a) => a.severity === "critical").length;
    const avgBodyScore = heatmapData.reduce((s, p) => s + p.compositeScore, 0) / total;
    const avgMindScore = heatmapData.reduce((s, p) => s + p.mindScore, 0) / total;
    const combinedHPP = (avgBodyScore + avgMindScore) / 2;
    const activeInterventions = interventions.filter((i) => i.status === "active").length;
    const upcomingEvents = plannedActivities.length;
    return { total, avgScore, riskDist, atRisk, criticalAlerts, avgBodyScore, avgMindScore, combinedHPP, activeInterventions, upcomingEvents };
  }, []);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection(field === "name" ? "asc" : "desc");
    }
  };

  const uniqueRiskBands = useMemo(() => {
    const bands = new Set(heatmapData.map((p) => p.riskBand));
    return Array.from(bands).sort((a, b) => (riskBandOrder[a] ?? 99) - (riskBandOrder[b] ?? 99));
  }, []);

  const piData = useMemo(() => {
    return uniqueRiskBands.map((band) => ({
      name: band,
      value: stats.riskDist[band] || 0,
      color: riskBandColors[band] || "#3b82f6",
    }));
  }, [uniqueRiskBands, stats.riskDist]);

  const tabs = [
    { key: "overview" as const, label: "Overview", icon: Activity },
    { key: "alerts" as const, label: `Alerts (${redFlagAlerts.length})`, icon: Bell },
    { key: "activities" as const, label: "Activities", icon: Calendar },
    { key: "report" as const, label: "Executive Report", icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <header className="sticky top-0 z-50 bg-[#0a0e17]/80 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <img src={whgLogo} alt="Wilson Hammond Group" className="h-8 w-auto" data-testid="img-whg-logo" />
            <span className="text-white/20 text-lg">|</span>
            <img src={evedaLogo} alt="Eveda" className="h-8 w-auto opacity-70" data-testid="img-eveda-logo" />
            <span className="text-white/20 text-lg">|</span>
            <img src={everperformLogo} alt="Everperform" className="h-5 w-auto opacity-70" data-testid="img-everperform-logo" />
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1 mr-2">
              <Link href="/partners/whg/eveda-X-everperform/">
                <span className="text-xs text-white/40 hover:text-white/70 cursor-pointer transition-colors px-2 py-1" data-testid="nav-back-hpp">← Overview</span>
              </Link>
              <Link href="/partners/whg/eveda-X-everperform/performer/">
                <span className="text-xs text-white/50 hover:text-cyan-300 hover:bg-cyan-500/10 px-3 py-1.5 rounded-lg cursor-pointer transition-colors" data-testid="nav-performer">Performer</span>
              </Link>
              <Link href="/partners/whg/eveda-X-everperform/coach/">
                <span className="text-xs font-medium text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 px-3 py-1.5 rounded-lg cursor-pointer" data-testid="nav-coach">Coach</span>
              </Link>
              <Link href="/partners/whg/eveda-X-everperform/events/">
                <span className="text-xs text-white/50 hover:text-cyan-300 hover:bg-cyan-500/10 px-3 py-1.5 rounded-lg cursor-pointer transition-colors" data-testid="nav-events">Events</span>
              </Link>
            </div>
            {stats.criticalAlerts > 0 && (
              <span className="text-[10px] font-bold tracking-wider uppercase bg-red-500/20 text-red-400 px-2 py-1 rounded border border-red-500/30 animate-pulse" data-testid="badge-critical-count">
                {stats.criticalAlerts} Critical
              </span>
            )}
            <span className="text-[10px] font-bold tracking-wider uppercase bg-violet-500/20 text-violet-300 px-2 py-1 rounded border border-violet-500/30">
              Dashboard
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center gap-1 border-b border-white/[0.06] mb-6 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.key
                  ? "border-cyan-400 text-cyan-400"
                  : "border-transparent text-white/40 hover:text-white/70"
              }`}
              data-testid={`tab-${tab.key}`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-[1600px] mx-auto px-4 md:px-8 pb-8 space-y-8">
        {activeTab === "overview" && (
          <>
            <motion.section initial="hidden" animate="visible" variants={stagger}>
              <motion.div variants={fadeUp} className="mb-6">
                <p className="text-xs font-bold tracking-[0.15em] uppercase text-cyan-400 mb-2" data-testid="text-coach-label">
                  High Performance Professionals
                </p>
                <h1 className="text-3xl md:text-4xl font-bold" data-testid="text-coach-heading">
                  Coach Dashboard
                </h1>
                <p className="text-white/50 mt-2 max-w-xl">
                  Monitor participant health metrics, identify risk patterns, and track cohort wellbeing across all diagnostic categories.
                </p>
              </motion.div>

              <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <GlassCard className="p-5">
                  <div className="flex items-center gap-3 mb-3" data-testid="stat-total-participants">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center">
                      <Users className="h-5 w-5 text-cyan-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold" data-testid="text-total-participants">{stats.total}</p>
                  <p className="text-xs text-white/40 mt-1">Total Participants</p>
                </GlassCard>
                <GlassCard className="p-5">
                  <div className="flex items-center gap-3 mb-3" data-testid="stat-hpp-score">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center">
                      <Zap className="h-5 w-5 text-violet-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold" data-testid="text-hpp-score">{stats.combinedHPP.toFixed(1)}</p>
                  <p className="text-xs text-white/40 mt-1">Combined HPP Score</p>
                  <div className="flex items-center gap-3 mt-2 text-[10px]">
                    <span className="text-cyan-400">Body {stats.avgBodyScore.toFixed(0)}</span>
                    <span className="text-violet-400">Mind {stats.avgMindScore.toFixed(0)}</span>
                    <span className="text-emerald-400">Comp {stats.avgScore.toFixed(0)}</span>
                  </div>
                </GlassCard>
                <GlassCard className="p-5">
                  <div className="flex items-center gap-3 mb-3" data-testid="stat-at-risk">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center">
                      <AlertTriangle className="h-5 w-5 text-orange-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold" data-testid="text-at-risk">{stats.atRisk}</p>
                  <p className="text-xs text-white/40 mt-1">At Risk (Moderate+)</p>
                  <div className="flex items-center gap-3 mt-2 text-[10px]">
                    <span className="text-emerald-400">{stats.activeInterventions} interventions</span>
                    <span className="text-cyan-400">{stats.upcomingEvents} events</span>
                  </div>
                </GlassCard>
                <GlassCard className="p-5">
                  <div className="flex items-center gap-3 mb-3" data-testid="stat-risk-distribution">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                      <Activity className="h-5 w-5 text-emerald-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold" data-testid="text-risk-bands">{uniqueRiskBands.length}</p>
                  <p className="text-xs text-white/40 mt-1">Risk Distribution</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {Object.entries(stats.riskDist)
                      .sort(([a], [b]) => (riskBandOrder[a] ?? 99) - (riskBandOrder[b] ?? 99))
                      .map(([band, count]) => (
                        <span
                          key={band}
                          className={`text-[10px] px-1.5 py-0.5 rounded border ${getRiskBandColors(band)}`}
                          data-testid={`badge-risk-${band.replace(/\s+/g, "-").toLowerCase()}`}
                        >
                          {count} {band.split(" ")[0]}
                        </span>
                      ))}
                  </div>
                </GlassCard>
              </motion.div>
            </motion.section>

            <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <GlassCard className="p-5 lg:col-span-2">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2" data-testid="text-trend-heading">
                      <TrendingUp className="h-5 w-5 text-cyan-400" />
                      6-Month Cohort Trend
                    </h2>
                    <div className="h-[260px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trendData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="gradCyan" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={CHART_COLORS.cyan} stopOpacity={0.3} />
                              <stop offset="100%" stopColor={CHART_COLORS.cyan} stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="gradViolet" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={CHART_COLORS.violet} stopOpacity={0.3} />
                              <stop offset="100%" stopColor={CHART_COLORS.violet} stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
                          <YAxis stroke="rgba(255,255,255,0.1)" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} domain={[60, 100]} />
                          <Tooltip contentStyle={{ background: "rgba(10,14,23,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff", fontSize: 12 }} />
                          <Area type="monotone" dataKey="avgScore" name="Composite Score" stroke={CHART_COLORS.cyan} fill="url(#gradCyan)" strokeWidth={2} dot={{ r: 3, fill: CHART_COLORS.cyan }} />
                          <Area type="monotone" dataKey="wellbeing" name="Wellbeing" stroke={CHART_COLORS.violet} fill="url(#gradViolet)" strokeWidth={2} dot={{ r: 3, fill: CHART_COLORS.violet }} />
                          <Area type="monotone" dataKey="engagement" name="Engagement" stroke={CHART_COLORS.emerald} fill="transparent" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3, fill: CHART_COLORS.emerald }} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex items-center gap-5 mt-3 text-[10px] text-white/50">
                      <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 rounded bg-cyan-400 inline-block" /> Composite Score</span>
                      <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 rounded bg-violet-400 inline-block" /> Wellbeing</span>
                      <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 rounded bg-emerald-400 inline-block border-dashed" /> Engagement</span>
                    </div>
                  </GlassCard>

                  <GlassCard className="p-5">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2" data-testid="text-distribution-heading">
                      <Shield className="h-5 w-5 text-violet-400" />
                      Risk Distribution
                    </h2>
                    <div className="h-[180px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={piData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value" stroke="none">
                            {piData.map((entry, i) => (
                              <Cell key={i} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ background: "rgba(10,14,23,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff", fontSize: 12 }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-2">
                      {piData.map((d) => (
                        <div key={d.name} className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                            <span className="text-white/60">{d.name}</span>
                          </span>
                          <span className="text-white/80 font-medium">{d.value} ({((d.value / stats.total) * 100).toFixed(0)}%)</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              </motion.div>
            </motion.section>

            <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <GlassCard className="p-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-cyan-400" />
                      <h2 className="text-lg font-bold" data-testid="text-risk-overview-heading">Risk Distribution Overview</h2>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {uniqueRiskBands.map((band) => {
                      const count = stats.riskDist[band] || 0;
                      const pct = ((count / stats.total) * 100).toFixed(0);
                      return (
                        <div
                          key={band}
                          className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-4 text-center"
                          data-testid={`card-risk-band-${band.replace(/\s+/g, "-").toLowerCase()}`}
                        >
                          <div
                            className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold"
                            style={{ backgroundColor: `${riskBandColors[band] || "#3b82f6"}20`, color: riskBandColors[band] || "#3b82f6" }}
                          >
                            {count}
                          </div>
                          <p className="text-xs font-semibold text-white/80">{band}</p>
                          <p className="text-[10px] text-white/40 mt-0.5">{pct}% of cohort</p>
                          <div className="mt-2 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${pct}%`, backgroundColor: riskBandColors[band] || "#3b82f6" }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </GlassCard>
              </motion.div>
            </motion.section>

            <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <GlassCard className="p-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                    <h2 className="text-lg font-bold flex items-center gap-2" data-testid="text-heatmap-heading">
                      <Activity className="h-5 w-5 text-cyan-400" />
                      Participant Health Heatmap
                    </h2>
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                        <input
                          type="text"
                          placeholder="Search by name..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-9 pr-4 py-2 bg-white/[0.06] border border-white/[0.1] rounded-xl text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-500/50 w-48"
                          data-testid="input-search"
                        />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Filter className="h-4 w-4 text-white/30" />
                        <select
                          value={genderFilter}
                          onChange={(e) => setGenderFilter(e.target.value as "All" | "M" | "F")}
                          className="bg-white/[0.06] border border-white/[0.1] rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/50 appearance-none cursor-pointer"
                          data-testid="select-gender-filter"
                        >
                          <option value="All" className="bg-[#0a0e17]">All Genders</option>
                          <option value="M" className="bg-[#0a0e17]">Male</option>
                          <option value="F" className="bg-[#0a0e17]">Female</option>
                        </select>
                      </div>
                      <select
                        value={riskFilter}
                        onChange={(e) => setRiskFilter(e.target.value)}
                        className="bg-white/[0.06] border border-white/[0.1] rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/50 appearance-none cursor-pointer"
                        data-testid="select-risk-filter"
                      >
                        <option value="All" className="bg-[#0a0e17]">All Risk Bands</option>
                        {uniqueRiskBands.map((band) => (
                          <option key={band} value={band} className="bg-[#0a0e17]">{band}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 mb-4 text-[10px] text-white/50">
                    <span>Legend:</span>
                    {(["Optimal", "Normal", "Borderline", "Elevated", "High Risk"] as const).map((band) => (
                      <span key={band} className={`px-1.5 py-0.5 rounded ${cellColors[band]}`}>{band}</span>
                    ))}
                  </div>

                  <div className="overflow-x-auto -mx-5 px-5">
                    <table className={`w-full text-xs ${showAllBodyMetrics ? "min-w-[1800px]" : "min-w-[1500px]"}`} data-testid="table-heatmap">
                      <thead>
                        <tr className="border-b border-white/[0.06]">
                          <th colSpan={4} className="py-1.5"></th>
                          <th colSpan={visibleBodyKeys.length + 1} className="py-1.5 text-center text-[10px] font-bold tracking-[0.12em] uppercase text-cyan-400 border-b border-cyan-500/20 bg-cyan-500/[0.04]">
                            <span className="flex items-center justify-center gap-1.5">
                              <Activity className="h-3 w-3" /> Body
                              <button
                                onClick={(e) => { e.stopPropagation(); setShowAllBodyMetrics(!showAllBodyMetrics); }}
                                className="ml-1 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[9px] font-medium hover:bg-cyan-500/30 transition-colors"
                                data-testid="button-toggle-body-metrics"
                              >
                                {showAllBodyMetrics ? "Collapse" : `+${minorBodyKeys.length} more`}
                                <ChevronDown className={`h-2.5 w-2.5 transition-transform ${showAllBodyMetrics ? "rotate-180" : ""}`} />
                              </button>
                            </span>
                          </th>
                          <th colSpan={heatmapMindMetricKeys.length + 1} className="py-1.5 text-center text-[10px] font-bold tracking-[0.12em] uppercase text-violet-400 border-b border-violet-500/20 bg-violet-500/[0.04]">
                            <span className="flex items-center justify-center gap-1.5"><Brain className="h-3 w-3" /> Mind</span>
                          </th>
                          <th colSpan={3} className="py-1.5"></th>
                        </tr>
                        <tr className="border-b border-white/[0.08]">
                          <th className="text-left py-3 px-2 text-white/40 font-medium w-10">#</th>
                          <th
                            className="text-left py-3 px-2 text-white/40 font-medium cursor-pointer select-none whitespace-nowrap"
                            onClick={() => handleSort("name")}
                            data-testid="th-sort-name"
                          >
                            <span className="inline-flex items-center gap-1">
                              Name
                              {sortField === "name" ? (
                                sortDirection === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                              ) : (
                                <ArrowUpDown className="h-3 w-3 opacity-30" />
                              )}
                            </span>
                          </th>
                          <th
                            className="text-center py-3 px-2 text-white/40 font-medium cursor-pointer select-none whitespace-nowrap"
                            onClick={() => handleSort("age")}
                            data-testid="th-sort-age"
                          >
                            <span className="inline-flex items-center gap-1">
                              Age
                              {sortField === "age" ? (
                                sortDirection === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                              ) : (
                                <ArrowUpDown className="h-3 w-3 opacity-30" />
                              )}
                            </span>
                          </th>
                          <th className="text-center py-3 px-1 text-white/40 font-medium">G</th>
                          {visibleBodyKeys.map((key) => (
                            <th key={key} className="text-center py-3 px-1 text-white/40 font-medium whitespace-nowrap bg-cyan-500/[0.02]">
                              {heatmapMetricLabels[key]}
                            </th>
                          ))}
                          <th className="text-center py-3 px-2 text-cyan-400 font-bold whitespace-nowrap bg-cyan-500/[0.04]">Body</th>
                          {heatmapMindMetricKeys.map((key) => (
                            <th key={key} className="text-center py-3 px-1 text-white/40 font-medium whitespace-nowrap bg-violet-500/[0.02]">
                              {heatmapMetricLabels[key]}
                            </th>
                          ))}
                          <th className="text-center py-3 px-2 text-violet-400 font-bold whitespace-nowrap bg-violet-500/[0.04]">Mind</th>
                          <th
                            className="text-center py-3 px-2 text-white/40 font-medium cursor-pointer select-none whitespace-nowrap"
                            onClick={() => handleSort("compositeScore")}
                            data-testid="th-sort-score"
                          >
                            <span className="inline-flex items-center gap-1">
                              Overall
                              {sortField === "compositeScore" ? (
                                sortDirection === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                              ) : (
                                <ArrowUpDown className="h-3 w-3 opacity-30" />
                              )}
                            </span>
                          </th>
                          <th className="text-center py-3 px-2 text-white/40 font-medium whitespace-nowrap">Risk</th>
                          <th className="text-center py-3 px-2 text-white/40 font-medium w-10"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredData.map((person, idx) => {
                          const isRowExpanded = expandedHeatmapRow === person.id;
                          const rowPersona = personas.find((p) => p.id === person.id);
                          const overallScore = ((person.compositeScore + person.mindScore) / 2);
                          return (
                            <Fragment key={person.id}>
                              <tr
                                className={`border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors cursor-pointer ${isRowExpanded ? "bg-white/[0.04]" : ""}`}
                                onClick={() => setExpandedHeatmapRow(isRowExpanded ? null : person.id)}
                                data-testid={`row-participant-${person.id}`}
                              >
                                <td className="py-2.5 px-2 text-white/30">{idx + 1}</td>
                                <td className="py-2.5 px-2 font-medium text-white whitespace-nowrap" data-testid={`text-name-${person.id}`}>
                                  <span className="flex items-center gap-1.5">
                                    <ChevronDown className={`h-3 w-3 text-white/30 transition-transform ${isRowExpanded ? "rotate-180" : ""}`} />
                                    {person.name}
                                  </span>
                                </td>
                                <td className="py-2.5 px-2 text-center text-white/60">{person.age}</td>
                                <td className="py-2.5 px-1 text-center text-white/50">{person.gender}</td>
                                {visibleBodyKeys.map((key) => {
                                  const value = person[key as keyof HeatmapEntry] as string;
                                  const colorClass = cellColors[value] || "bg-white/[0.04] text-white/40";
                                  return (
                                    <td key={key} className="py-2.5 px-1 text-center bg-cyan-500/[0.01]">
                                      <span
                                        className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-medium ${colorClass}`}
                                        data-testid={`cell-${person.id}-${key}`}
                                      >
                                        {value === "Optimal" ? "OPT" : value === "Normal" ? "NRM" : value === "Borderline" ? "BDR" : value === "Elevated" ? "ELV" : value === "High Risk" ? "HGH" : value?.substring(0, 3) || "-"}
                                      </span>
                                    </td>
                                  );
                                })}
                                <td className="py-2.5 px-2 text-center bg-cyan-500/[0.04]">
                                  <span className="font-bold text-cyan-400" data-testid={`text-body-score-${person.id}`}>
                                    {person.compositeScore.toFixed(1)}
                                  </span>
                                </td>
                                {heatmapMindMetricKeys.map((key) => {
                                  const value = person[key as keyof HeatmapEntry] as string;
                                  const colorClass = cellColors[value] || "bg-white/[0.04] text-white/40";
                                  return (
                                    <td key={key} className="py-2.5 px-1 text-center bg-violet-500/[0.01]">
                                      <span
                                        className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-medium ${colorClass}`}
                                        data-testid={`cell-${person.id}-${key}`}
                                      >
                                        {value === "Optimal" ? "OPT" : value === "Normal" ? "NRM" : value === "Borderline" ? "BDR" : value === "Elevated" ? "ELV" : value === "High Risk" ? "HGH" : value?.substring(0, 3) || "-"}
                                      </span>
                                    </td>
                                  );
                                })}
                                <td className="py-2.5 px-2 text-center bg-violet-500/[0.04]">
                                  <span className="font-bold text-violet-400" data-testid={`text-mind-score-${person.id}`}>
                                    {person.mindScore.toFixed(1)}
                                  </span>
                                </td>
                                <td className="py-2.5 px-2 text-center">
                                  <span className="font-bold text-white" data-testid={`text-score-${person.id}`}>
                                    {overallScore.toFixed(1)}
                                  </span>
                                </td>
                                <td className="py-2.5 px-2 text-center">
                                  <span
                                    className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded border ${getRiskBandColors(person.riskBand)}`}
                                    data-testid={`badge-risk-${person.id}`}
                                  >
                                    {person.riskBand}
                                  </span>
                                </td>
                                <td className="py-2.5 px-2 text-center" onClick={(e) => e.stopPropagation()}>
                                  <Link href={`/partners/whg/eveda-X-everperform/performer?id=${person.id}`}>
                                    <span
                                      className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/[0.06] text-white/40 hover:text-cyan-400 hover:bg-white/[0.1] transition-colors cursor-pointer"
                                      data-testid={`link-performer-${person.id}`}
                                    >
                                      <ExternalLink className="h-3.5 w-3.5" />
                                    </span>
                                  </Link>
                                </td>
                              </tr>
                              {isRowExpanded && rowPersona && (
                                <tr className="border-b border-white/[0.06] bg-white/[0.02]" data-testid={`row-expanded-${person.id}`}>
                                  <td colSpan={visibleBodyKeys.length + heatmapMindMetricKeys.length + 9} className="py-3 px-4">
                                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 text-xs">
                                      <div className="bg-cyan-500/[0.06] rounded-lg p-2 text-center border border-cyan-500/10">
                                        <p className="text-cyan-400/60 text-[10px]">BMI</p>
                                        <p className="font-semibold text-white">{rowPersona.bmi}</p>
                                      </div>
                                      <div className="bg-cyan-500/[0.06] rounded-lg p-2 text-center border border-cyan-500/10">
                                        <p className="text-cyan-400/60 text-[10px]">Blood Pressure</p>
                                        <p className="font-semibold text-white">{rowPersona.sbp}/{rowPersona.dbp}</p>
                                      </div>
                                      <div className="bg-cyan-500/[0.06] rounded-lg p-2 text-center border border-cyan-500/10">
                                        <p className="text-cyan-400/60 text-[10px]">Body Score</p>
                                        <p className="font-semibold text-cyan-400">{rowPersona.bodyScore}</p>
                                      </div>
                                      <div className="bg-cyan-500/[0.06] rounded-lg p-2 text-center border border-cyan-500/10">
                                        <p className="text-cyan-400/60 text-[10px]">Body Fat</p>
                                        <p className="font-semibold text-white">{rowPersona.bodyFatPct}%</p>
                                      </div>
                                      <div className="bg-violet-500/[0.06] rounded-lg p-2 text-center border border-violet-500/10">
                                        <p className="text-violet-400/60 text-[10px]">Depression</p>
                                        <p className={`font-semibold ${rowPersona.dassDepression === "Normal" ? "text-green-400" : rowPersona.dassDepression === "Mild" ? "text-blue-400" : "text-yellow-400"}`}>{rowPersona.dassDepression}</p>
                                      </div>
                                      <div className="bg-violet-500/[0.06] rounded-lg p-2 text-center border border-violet-500/10">
                                        <p className="text-violet-400/60 text-[10px]">Anxiety</p>
                                        <p className={`font-semibold ${rowPersona.dassAnxiety === "Normal" ? "text-green-400" : rowPersona.dassAnxiety === "Mild" ? "text-blue-400" : "text-yellow-400"}`}>{rowPersona.dassAnxiety}</p>
                                      </div>
                                      <div className="bg-violet-500/[0.06] rounded-lg p-2 text-center border border-violet-500/10">
                                        <p className="text-violet-400/60 text-[10px]">Stress</p>
                                        <p className={`font-semibold ${rowPersona.dassStress === "Normal" ? "text-green-400" : rowPersona.dassStress === "Mild" ? "text-blue-400" : "text-yellow-400"}`}>{rowPersona.dassStress}</p>
                                      </div>
                                      <div className="bg-white/[0.04] rounded-lg p-2 text-center border border-white/[0.08]">
                                        <p className="text-white/40 text-[10px]">Risk Profile</p>
                                        <p className={`font-semibold ${rowPersona.riskProfile === "Low" ? "text-green-400" : rowPersona.riskProfile === "Moderate" ? "text-yellow-400" : "text-red-400"}`}>{rowPersona.riskProfile}</p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-4 mt-2 text-[10px] text-white/40">
                                      <span>Risk Score: {rowPersona.riskScore}</span>
                                      <span>SpO₂: {rowPersona.spo2}%</span>
                                      <span>Mind Score: <span className="text-violet-400">{person.mindScore.toFixed(1)}</span></span>
                                      <span>Body Score: <span className="text-cyan-400">{person.compositeScore.toFixed(1)}</span></span>
                                      <Link href={`/partners/whg/eveda-X-everperform/performer?id=${person.id}`}>
                                        <span className="text-cyan-400 hover:text-cyan-300 cursor-pointer">View Full Dashboard →</span>
                                      </Link>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </Fragment>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {filteredData.length === 0 && (
                    <div className="text-center py-12 text-white/30" data-testid="text-no-results">
                      No participants match the current filters.
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-4 text-xs text-white/40 flex-wrap gap-2">
                    <span data-testid="text-result-count">Showing {filteredData.length} of {stats.total} participants</span>
                    <span>Sorted by {sortField === "compositeScore" ? "Composite Score" : sortField === "name" ? "Name" : "Age"} ({sortDirection === "asc" ? "ascending" : "descending"})</span>
                  </div>
                </GlassCard>
              </motion.div>
            </motion.section>

            <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <GlassCard className="p-5">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2" data-testid="text-participant-cards-heading">
                    <User className="h-5 w-5 text-cyan-400" />
                    Individual Participant Cards
                  </h2>
                  <p className="text-xs text-white/40 mb-4">Click a card to expand detailed health and wellbeing metrics.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredData.slice(cardPage * CARDS_PER_PAGE, (cardPage + 1) * CARDS_PER_PAGE).map((hp) => {
                      const persona = personas.find((p) => p.id === hp.id);
                      const isExpanded = expandedParticipant === hp.id;
                      const riskColor = riskBandColors[hp.riskBand] || "#3b82f6";
                      const scanDate = hp.id <= "P025" ? "Oct 14, 2025" : "Oct 15, 2025";
                      return (
                        <div
                          key={hp.id}
                          className={`bg-white/[0.04] border rounded-xl transition-all cursor-pointer ${isExpanded ? "border-cyan-500/30 bg-white/[0.06]" : "border-white/[0.08] hover:border-white/[0.15]"}`}
                          onClick={() => setExpandedParticipant(isExpanded ? null : hp.id)}
                          data-testid={`participant-card-${hp.id}`}
                        >
                          <div className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${riskColor}20`, color: riskColor }}>
                                  {hp.name.split(" ").map(n => n[0]).join("")}
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-white" data-testid={`card-name-${hp.id}`}>{hp.name}</p>
                                  <p className="text-[10px] text-white/40">{hp.age}y • {hp.gender === "M" ? "Male" : "Female"}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-lg font-bold" style={{ color: riskColor }}>{hp.compositeScore.toFixed(1)}</p>
                                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${getRiskBandColors(hp.riskBand)}`}>{hp.riskBand}</span>
                              </div>
                            </div>

                            {(() => {
                              const engLevel = hp.compositeScore >= 85 ? "High" : hp.compositeScore >= 70 ? "Moderate" : hp.compositeScore >= 55 ? "Low" : "Very Low";
                              const engColor = engLevel === "High" ? "text-green-400" : engLevel === "Moderate" ? "text-blue-400" : engLevel === "Low" ? "text-yellow-400" : "text-red-400";
                              const trendVal = hp.compositeScore >= 80 ? "Improving" : hp.compositeScore >= 65 ? "Stable" : "Declining";
                              const trendColor = trendVal === "Improving" ? "text-green-400" : trendVal === "Stable" ? "text-blue-400" : "text-red-400";
                              const trendIcon = trendVal === "Improving" ? "↑" : trendVal === "Stable" ? "→" : "↓";
                              return (
                                <div className="flex items-center gap-3 mt-2 text-[10px]">
                                  <span className={`font-medium ${engColor}`}>Engagement: {engLevel}</span>
                                  <span className={`font-medium ${trendColor}`}>{trendIcon} {trendVal}</span>
                                </div>
                              );
                            })()}

                            <div className="flex items-center gap-1 mt-1.5">
                              {heatmapMetricKeys.slice(0, 6).map((key) => {
                                const val = hp[key as keyof HeatmapEntry] as string;
                                const dotColor = val === "Optimal" ? "#22c55e" : val === "Normal" ? "#3b82f6" : val === "Borderline" ? "#eab308" : val === "Elevated" ? "#f97316" : val === "High Risk" ? "#ef4444" : "#666";
                                return <div key={key} className="w-2 h-2 rounded-full" style={{ backgroundColor: dotColor }} title={`${heatmapMetricLabels[key]}: ${val}`} />;
                              })}
                              <span className="text-[10px] text-white/20 ml-1">+{heatmapMetricKeys.length - 6} more</span>
                            </div>

                            <div className="flex items-center gap-3 mt-2 text-[10px] text-white/30">
                              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Last scan: {scanDate}</span>
                              <ChevronDown className={`h-3 w-3 ml-auto transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                            </div>
                          </div>

                          {isExpanded && persona && (
                            <div className="px-4 pb-4 border-t border-white/[0.06] pt-3 space-y-3" data-testid={`card-detail-${hp.id}`}>
                              <div>
                                <p className="text-[10px] font-bold tracking-wider uppercase text-cyan-400 mb-1.5">Physical Health</p>
                                <div className="grid grid-cols-3 gap-2 text-xs">
                                  <div className="bg-white/[0.04] rounded-lg p-2 text-center">
                                    <p className="text-white/40 text-[10px]">BMI</p>
                                    <p className="font-semibold text-white">{persona.bmi}</p>
                                  </div>
                                  <div className="bg-white/[0.04] rounded-lg p-2 text-center">
                                    <p className="text-white/40 text-[10px]">BP</p>
                                    <p className="font-semibold text-white">{persona.sbp}/{persona.dbp}</p>
                                  </div>
                                  <div className="bg-white/[0.04] rounded-lg p-2 text-center">
                                    <p className="text-white/40 text-[10px]">SpO₂</p>
                                    <p className="font-semibold text-white">{persona.spo2}%</p>
                                  </div>
                                  <div className="bg-white/[0.04] rounded-lg p-2 text-center">
                                    <p className="text-white/40 text-[10px]">Body Fat</p>
                                    <p className="font-semibold text-white">{persona.bodyFatPct}%</p>
                                  </div>
                                  <div className="bg-white/[0.04] rounded-lg p-2 text-center">
                                    <p className="text-white/40 text-[10px]">LDL-C</p>
                                    <p className="font-semibold text-white">{persona.ldlC}</p>
                                  </div>
                                  <div className="bg-white/[0.04] rounded-lg p-2 text-center">
                                    <p className="text-white/40 text-[10px]">eGFR</p>
                                    <p className="font-semibold text-white">{persona.egfr}</p>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <p className="text-[10px] font-bold tracking-wider uppercase text-violet-400 mb-1.5">Wellbeing (DASS)</p>
                                <div className="grid grid-cols-3 gap-2 text-xs">
                                  {[
                                    { label: "Depression", value: persona.dassDepression },
                                    { label: "Anxiety", value: persona.dassAnxiety },
                                    { label: "Stress", value: persona.dassStress },
                                  ].map((d) => {
                                    const severityColor = d.value === "Normal" ? "text-green-400" : d.value === "Mild" ? "text-blue-400" : d.value === "Moderate" ? "text-yellow-400" : "text-red-400";
                                    return (
                                      <div key={d.label} className="bg-white/[0.04] rounded-lg p-2 text-center">
                                        <p className="text-white/40 text-[10px]">{d.label}</p>
                                        <p className={`font-semibold ${severityColor}`}>{d.value}</p>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              <div>
                                <p className="text-[10px] font-bold tracking-wider uppercase text-orange-400 mb-1.5">Psychosocial Safety &amp; Engagement</p>
                                <div className="grid grid-cols-3 gap-2 text-xs">
                                  <div className="bg-white/[0.04] rounded-lg p-2 text-center">
                                    <p className="text-white/40 text-[10px]">Risk Profile</p>
                                    <p className={`font-semibold ${persona.riskProfile === "Low" ? "text-green-400" : persona.riskProfile === "Moderate" ? "text-yellow-400" : "text-red-400"}`}>{persona.riskProfile}</p>
                                  </div>
                                  <div className="bg-white/[0.04] rounded-lg p-2 text-center">
                                    <p className="text-white/40 text-[10px]">Risk Score</p>
                                    <p className={`font-semibold ${persona.riskScore <= 15 ? "text-green-400" : persona.riskScore <= 30 ? "text-yellow-400" : "text-red-400"}`}>{persona.riskScore}</p>
                                  </div>
                                  <div className="bg-white/[0.04] rounded-lg p-2 text-center">
                                    <p className="text-white/40 text-[10px]">Engagement</p>
                                    <p className={`font-semibold ${hp.compositeScore >= 85 ? "text-green-400" : hp.compositeScore >= 70 ? "text-blue-400" : hp.compositeScore >= 55 ? "text-yellow-400" : "text-red-400"}`}>
                                      {hp.compositeScore >= 85 ? "High" : hp.compositeScore >= 70 ? "Moderate" : hp.compositeScore >= 55 ? "Low" : "Very Low"}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <p className="text-[10px] font-bold tracking-wider uppercase text-emerald-400 mb-1.5">Active Goals</p>
                                <div className="space-y-1">
                                  {[
                                    persona.riskScore > 20 ? "Reduce cardiovascular risk markers" : "Maintain optimal health metrics",
                                    persona.dassStress !== "Normal" ? "Stress management programme" : "Sustain mental resilience",
                                    "Complete Round 2 HubX scan",
                                  ].map((goal, gi) => (
                                    <div key={gi} className="flex items-center gap-2 text-[10px] text-white/60">
                                      <Target className="h-3 w-3 text-emerald-400/50 shrink-0" />
                                      {goal}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="flex items-center justify-between pt-2">
                                <span className="text-[10px] text-white/30">Risk Score: {persona.riskScore} • Profile: {persona.riskProfile}</span>
                                <Link href={`/partners/whg/eveda-X-everperform/performer?id=${hp.id}`}>
                                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-[10px] font-medium hover:bg-cyan-500/20 transition-colors cursor-pointer" data-testid={`card-view-profile-${hp.id}`}>
                                    Full Dashboard <ExternalLink className="h-3 w-3" />
                                  </span>
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {filteredData.length > CARDS_PER_PAGE && (
                    <div className="flex items-center justify-center gap-4 mt-4">
                      <button
                        onClick={() => setCardPage((p) => Math.max(0, p - 1))}
                        disabled={cardPage === 0}
                        className="px-3 py-1.5 text-xs rounded-lg bg-white/[0.06] text-white/60 hover:bg-white/[0.1] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        data-testid="button-cards-prev"
                      >
                        Previous
                      </button>
                      <span className="text-xs text-white/40">
                        Page {cardPage + 1} of {Math.ceil(filteredData.length / CARDS_PER_PAGE)} ({filteredData.length} participants)
                      </span>
                      <button
                        onClick={() => setCardPage((p) => Math.min(Math.ceil(filteredData.length / CARDS_PER_PAGE) - 1, p + 1))}
                        disabled={cardPage >= Math.ceil(filteredData.length / CARDS_PER_PAGE) - 1}
                        className="px-3 py-1.5 text-xs rounded-lg bg-white/[0.06] text-white/60 hover:bg-white/[0.1] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        data-testid="button-cards-next"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            </motion.section>

            <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <GlassCard className="p-5">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2" data-testid="text-metric-breakdown-heading">
                    <TrendingUp className="h-5 w-5 text-violet-400" />
                    Metric Risk Breakdown
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {heatmapMetricKeys.map((key) => {
                      const metricCounts: Record<string, number> = {};
                      heatmapData.forEach((p) => {
                        const val = p[key as keyof HeatmapEntry] as string;
                        metricCounts[val] = (metricCounts[val] || 0) + 1;
                      });
                      const elevated = (metricCounts["Elevated"] || 0) + (metricCounts["High Risk"] || 0);
                      const borderline = metricCounts["Borderline"] || 0;
                      return (
                        <div
                          key={key}
                          className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-3"
                          data-testid={`metric-breakdown-${key}`}
                        >
                          <p className="text-xs font-semibold text-white/80 mb-2">{heatmapMetricLabels[key]}</p>
                          <div className="space-y-1">
                            {["Optimal", "Normal", "Borderline", "Elevated", "High Risk"].map((band) => {
                              const count = metricCounts[band] || 0;
                              if (count === 0) return null;
                              const pct = ((count / stats.total) * 100).toFixed(0);
                              return (
                                <div key={band} className="flex items-center gap-1.5">
                                  <div
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: riskColors[band] || "#666" }}
                                  />
                                  <span className="text-[10px] text-white/50 flex-1 truncate">{band}</span>
                                  <span className="text-[10px] text-white/70 font-medium">{count}</span>
                                  <span className="text-[10px] text-white/30">({pct}%)</span>
                                </div>
                              );
                            })}
                          </div>
                          {(elevated > 0 || borderline > 0) && (
                            <div className="mt-2 pt-2 border-t border-white/[0.06] text-[10px]">
                              {elevated > 0 && (
                                <span className="text-orange-400">{elevated} at risk</span>
                              )}
                              {elevated > 0 && borderline > 0 && <span className="text-white/20"> | </span>}
                              {borderline > 0 && (
                                <span className="text-yellow-400">{borderline} borderline</span>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </GlassCard>
              </motion.div>
            </motion.section>

            <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <GlassCard className="p-5">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2" data-testid="text-wellbeing-distributions-heading">
                    <Heart className="h-5 w-5 text-pink-400" />
                    Wellbeing, Psychosocial &amp; Engagement Distributions
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {([
                      { key: "dassDepression" as const, label: "Depression (DASS-21)", color: CHART_COLORS.violet },
                      { key: "dassAnxiety" as const, label: "Anxiety (DASS-21)", color: CHART_COLORS.orange },
                      { key: "dassStress" as const, label: "Stress (DASS-21)", color: CHART_COLORS.pink },
                    ] as const).map(({ key, label, color }) => {
                      const dist: Record<string, number> = {};
                      const bands = ["Normal", "Mild", "Moderate", "Severe", "Extremely Severe"];
                      bands.forEach((b) => { dist[b] = 0; });
                      personas.forEach((p) => {
                        const val = p[key];
                        if (dist[val] !== undefined) dist[val]++;
                      });
                      const chartData = bands.map((b) => ({ name: b, value: dist[b] })).filter(d => d.value > 0);
                      return (
                        <div key={key} className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.06]" data-testid={`dist-chart-${key}`}>
                          <p className="text-xs font-bold text-white/80 mb-3">{label}</p>
                          <ResponsiveContainer width="100%" height={140}>
                            <PieChart>
                              <Pie data={chartData} dataKey="value" cx="50%" cy="50%" outerRadius={50} innerRadius={25} paddingAngle={2}>
                                {chartData.map((d, i) => {
                                  const segColor = d.name === "Normal" ? "#22c55e" : d.name === "Mild" ? "#3b82f6" : d.name === "Moderate" ? "#eab308" : d.name === "Severe" ? "#f97316" : "#ef4444";
                                  return <Cell key={i} fill={segColor} />;
                                })}
                              </Pie>
                              <Tooltip contentStyle={{ backgroundColor: "#1a1f2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "11px", color: "#fff" }} />
                            </PieChart>
                          </ResponsiveContainer>
                          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 justify-center">
                            {chartData.map((d) => {
                              const dotColor = d.name === "Normal" ? "#22c55e" : d.name === "Mild" ? "#3b82f6" : d.name === "Moderate" ? "#eab308" : d.name === "Severe" ? "#f97316" : "#ef4444";
                              return (
                                <div key={d.name} className="flex items-center gap-1">
                                  <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: dotColor }} />
                                  <span className="text-[10px] text-white/50">{d.name}</span>
                                  <span className="text-[10px] text-white/70 font-medium">{d.value}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.06]" data-testid="dist-chart-psychosocial">
                      <p className="text-xs font-bold text-white/80 mb-3">Psychosocial Safety — Risk Profile Distribution</p>
                      <ResponsiveContainer width="100%" height={140}>
                        <PieChart>
                          <Pie
                            data={(() => {
                              const dist: Record<string, number> = {};
                              personas.forEach((p) => { dist[p.riskProfile] = (dist[p.riskProfile] || 0) + 1; });
                              return Object.entries(dist).map(([k, v]) => ({ name: k, value: v }));
                            })()}
                            dataKey="value" cx="50%" cy="50%" outerRadius={50} innerRadius={25} paddingAngle={2}
                          >
                            {(() => {
                              const dist: Record<string, number> = {};
                              personas.forEach((p) => { dist[p.riskProfile] = (dist[p.riskProfile] || 0) + 1; });
                              return Object.entries(dist).map(([k], i) => {
                                const c = k === "Low" ? "#22c55e" : k === "Moderate" ? "#eab308" : k === "High" ? "#f97316" : "#ef4444";
                                return <Cell key={i} fill={c} />;
                              });
                            })()}
                          </Pie>
                          <Tooltip contentStyle={{ backgroundColor: "#1a1f2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "11px", color: "#fff" }} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 justify-center">
                        {(() => {
                          const dist: Record<string, number> = {};
                          personas.forEach((p) => { dist[p.riskProfile] = (dist[p.riskProfile] || 0) + 1; });
                          return Object.entries(dist).map(([k, v]) => {
                            const c = k === "Low" ? "#22c55e" : k === "Moderate" ? "#eab308" : k === "High" ? "#f97316" : "#ef4444";
                            return (
                              <div key={k} className="flex items-center gap-1">
                                <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: c }} />
                                <span className="text-[10px] text-white/50">{k}</span>
                                <span className="text-[10px] text-white/70 font-medium">{v}</span>
                              </div>
                            );
                          });
                        })()}
                      </div>
                    </div>

                    <div className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.06]" data-testid="dist-chart-engagement">
                      <p className="text-xs font-bold text-white/80 mb-3">Engagement — Composite Score Distribution</p>
                      <ResponsiveContainer width="100%" height={140}>
                        <PieChart>
                          <Pie
                            data={(() => {
                              const buckets = [
                                { name: "Highly Engaged (85+)", min: 85, max: 100, count: 0 },
                                { name: "Engaged (70-84)", min: 70, max: 84.99, count: 0 },
                                { name: "Moderate (55-69)", min: 55, max: 69.99, count: 0 },
                                { name: "Low (<55)", min: 0, max: 54.99, count: 0 },
                              ];
                              heatmapData.forEach((p) => {
                                const s = p.compositeScore;
                                const b = buckets.find(b => s >= b.min && s <= b.max);
                                if (b) b.count++;
                              });
                              return buckets.filter(b => b.count > 0).map(b => ({ name: b.name, value: b.count }));
                            })()}
                            dataKey="value" cx="50%" cy="50%" outerRadius={50} innerRadius={25} paddingAngle={2}
                          >
                            {(() => {
                              const buckets = [
                                { name: "Highly Engaged (85+)", color: "#22c55e", min: 85, max: 100, count: 0 },
                                { name: "Engaged (70-84)", color: "#3b82f6", min: 70, max: 84.99, count: 0 },
                                { name: "Moderate (55-69)", color: "#eab308", min: 55, max: 69.99, count: 0 },
                                { name: "Low (<55)", color: "#ef4444", min: 0, max: 54.99, count: 0 },
                              ];
                              heatmapData.forEach((p) => {
                                const s = p.compositeScore;
                                const b = buckets.find(b => s >= b.min && s <= b.max);
                                if (b) b.count++;
                              });
                              return buckets.filter(b => b.count > 0).map((b, i) => <Cell key={i} fill={b.color} />);
                            })()}
                          </Pie>
                          <Tooltip contentStyle={{ backgroundColor: "#1a1f2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "11px", color: "#fff" }} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 justify-center">
                        {(() => {
                          const buckets = [
                            { name: "Highly Engaged (85+)", color: "#22c55e", min: 85, max: 100, count: 0 },
                            { name: "Engaged (70-84)", color: "#3b82f6", min: 70, max: 84.99, count: 0 },
                            { name: "Moderate (55-69)", color: "#eab308", min: 55, max: 69.99, count: 0 },
                            { name: "Low (<55)", color: "#ef4444", min: 0, max: 54.99, count: 0 },
                          ];
                          heatmapData.forEach((p) => {
                            const s = p.compositeScore;
                            const b = buckets.find(b => s >= b.min && s <= b.max);
                            if (b) b.count++;
                          });
                          return buckets.filter(b => b.count > 0).map((b) => (
                            <div key={b.name} className="flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: b.color }} />
                              <span className="text-[10px] text-white/50">{b.name}</span>
                              <span className="text-[10px] text-white/70 font-medium">{b.count}</span>
                            </div>
                          ));
                        })()}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </motion.section>
          </>
        )}

        {activeTab === "alerts" && (
          <>
            <motion.section initial="hidden" animate="visible" variants={stagger}>
              <motion.div variants={fadeUp} className="mb-6">
                <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3" data-testid="text-alerts-heading">
                  <Bell className="h-6 w-6 text-red-400" />
                  Red Flag Alerts
                </h1>
                <p className="text-white/50 mt-2 max-w-xl">
                  Participants with significant health or wellbeing declines requiring attention. Privacy controls respected — only flagged within consent boundaries.
                </p>
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-4">
                {redFlagAlerts.map((alert) => (
                  <GlassCard
                    key={alert.id}
                    className={`p-5 border-l-4 ${
                      alert.severity === "critical"
                        ? "border-l-red-500"
                        : alert.severity === "high"
                          ? "border-l-orange-500"
                          : "border-l-yellow-500"
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-3" data-testid={`alert-${alert.id}`}>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded ${
                            alert.severity === "critical"
                              ? "bg-red-500/20 text-red-400"
                              : alert.severity === "high"
                                ? "bg-orange-500/20 text-orange-400"
                                : "bg-yellow-500/20 text-yellow-400"
                          }`}>
                            {alert.severity}
                          </span>
                          <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${
                            alert.category === "mind"
                              ? "bg-violet-500/20 text-violet-400"
                              : "bg-cyan-500/20 text-cyan-400"
                          }`}>
                            {alert.category === "mind" ? "Mind" : "Body"}
                          </span>
                          <span className="text-[10px] text-white/30">{alert.daysAgo}d ago</span>
                        </div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-semibold text-white" data-testid={`alert-name-${alert.id}`}>{alert.name}</p>
                          {alert.anonymized && (
                            <span className="text-[9px] font-medium px-1.5 py-0.5 rounded bg-white/[0.06] text-white/30 border border-white/[0.08]">Anonymized</span>
                          )}
                        </div>
                        <p className="text-xs text-white/50 mb-1">{alert.metric}</p>
                        <p className="text-xs text-white/70">{alert.detail}</p>
                      </div>
                      {alert.personId ? (
                        <Link href={`/partners/whg/eveda-X-everperform/performer?id=${alert.personId}`}>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] text-white/60 hover:text-cyan-400 hover:bg-white/[0.1] transition-colors cursor-pointer text-xs whitespace-nowrap" data-testid={`alert-view-${alert.id}`}>
                            View Profile <ExternalLink className="h-3.5 w-3.5" />
                          </span>
                        </Link>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] text-white/25 text-xs whitespace-nowrap cursor-not-allowed" data-testid={`alert-view-${alert.id}`}>
                          No Consent <Shield className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>
                  </GlassCard>
                ))}
              </motion.div>
            </motion.section>

            <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <GlassCard className="p-5">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2" data-testid="text-interventions-heading">
                    <Target className="h-5 w-5 text-emerald-400" />
                    Active Interventions
                  </h2>
                  <div className="space-y-3">
                    {interventions.map((int) => (
                      <div
                        key={int.id}
                        className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-4"
                        data-testid={`intervention-${int.id}`}
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-white">{int.name}</span>
                            <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${
                              int.status === "active"
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-blue-500/20 text-blue-400"
                            }`}>
                              {int.status}
                            </span>
                          </div>
                          <span className="text-[10px] text-white/30">{int.type}</span>
                        </div>
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-xs text-white/50">
                          <span className="flex items-center gap-1"><User className="h-3 w-3" /> {int.assignedTo}</span>
                          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Started {int.startDate}</span>
                        </div>
                        <p className="text-xs text-white/60 mt-2 bg-white/[0.03] rounded-lg px-3 py-2">{int.notes}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </motion.section>

            <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
              <motion.div variants={fadeUp}>
                <GlassCard className="p-5">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2" data-testid="text-ai-heading">
                    <Sparkles className="h-5 w-5 text-violet-400" />
                    AI Recommendations
                  </h2>
                  <p className="text-xs text-white/40 mb-4">
                    Powered by Eli — Everperform's AI performance intelligence engine. Recommendations based on aggregate de-identified cohort patterns.
                  </p>
                  <div className="space-y-3">
                    {aiRecommendations.map((rec) => (
                      <div
                        key={rec.id}
                        className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-4"
                        data-testid={`ai-rec-${rec.id}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                            rec.priority === "high"
                              ? "bg-red-500/15"
                              : rec.priority === "medium"
                                ? "bg-yellow-500/15"
                                : "bg-blue-500/15"
                          }`}>
                            {rec.priority === "high" ? (
                              <AlertTriangle className={`h-4 w-4 text-red-400`} />
                            ) : rec.priority === "medium" ? (
                              <Zap className={`h-4 w-4 text-yellow-400`} />
                            ) : (
                              <Brain className={`h-4 w-4 text-blue-400`} />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <p className="text-sm font-semibold text-white">{rec.title}</p>
                              <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                                rec.priority === "high"
                                  ? "bg-red-500/20 text-red-400"
                                  : rec.priority === "medium"
                                    ? "bg-yellow-500/20 text-yellow-400"
                                    : "bg-blue-500/20 text-blue-400"
                              }`}>{rec.priority}</span>
                              <span className="text-[10px] text-white/30 bg-white/[0.05] px-1.5 py-0.5 rounded">{rec.category}</span>
                            </div>
                            <p className="text-xs text-white/60">{rec.detail}</p>
                            <p className="text-[10px] text-white/30 mt-1.5">{rec.affectedCount} participant{rec.affectedCount !== 1 ? "s" : ""} affected</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </motion.section>
          </>
        )}

        {activeTab === "activities" && (
          <motion.section initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="mb-6">
              <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3" data-testid="text-activities-heading">
                <Calendar className="h-6 w-6 text-emerald-400" />
                Planned Activities
              </h1>
              <p className="text-white/50 mt-2 max-w-xl">
                Upcoming events, scan days, retreats, and coaching sessions for the HPP cohort.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4">
              {plannedActivities.map((act) => (
                <GlassCard key={act.id} className="p-5" data-testid={`activity-${act.id}`}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded border ${activityTypeColors[act.type] || "bg-white/10 text-white/60"}`}>
                          {act.type}
                        </span>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${activityStatusColors[act.status] || "bg-white/10 text-white/60"}`}>
                          {act.status}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-white mb-1">{act.title}</p>
                      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-5 text-xs text-white/50">
                        <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {act.date}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {act.location}</span>
                        <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {act.participants} participants</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8">
              <GlassCard className="p-5">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2" data-testid="text-activity-timeline-heading">
                  <Clock className="h-5 w-5 text-cyan-400" />
                  6-Month Programme Timeline
                </h2>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-white/[0.08]" />
                  <div className="space-y-6 ml-10">
                    {[
                      { month: "Month 1 (Oct 2025)", items: ["Programme Launch & Onboarding", "HubX Diagnostic Scan Day — Round 1", "Everperform Platform Setup & Baseline Surveys"] },
                      { month: "Month 2 (Nov 2025)", items: ["Results Analysis & Individual Briefings", "1:1 Coaching Sessions Begin", "Goal Setting Workshop"] },
                      { month: "Month 3 (Dec 2025)", items: ["Mid-Pilot Health Check", "Guest Speaker Event", "Holiday Wellbeing Programme"] },
                      { month: "Month 4 (Jan 2026)", items: ["New Year Reset Workshop", "Nutritionist Group Sessions", "Engagement & Retention Analysis"] },
                      { month: "Month 5 (Feb 2026)", items: ["Half-Yearly Retreat (Golden Door style)", "Peer Mentoring Programme Launch", "Executive Report #1 for the WHG leadership team"] },
                      { month: "Month 6 (Mar 2026)", items: ["HubX Diagnostic Scan Day — Round 2", "Final Assessments & Outcome Report", "Programme Renewal Decision"] },
                    ].map((phase, i) => (
                      <div key={i} className="relative">
                        <div className="absolute -left-10 top-1 w-3 h-3 rounded-full bg-cyan-400/30 border-2 border-cyan-400" />
                        <p className="text-sm font-semibold text-cyan-400 mb-1.5">{phase.month}</p>
                        <div className="space-y-1">
                          {phase.items.map((item, j) => (
                            <div key={j} className="flex items-center gap-2 text-xs text-white/60">
                              <CheckCircle className="h-3 w-3 text-emerald-400/50 shrink-0" />
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </motion.section>
        )}

        {activeTab === "report" && (
          <motion.section initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="mb-6">
              <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3" data-testid="text-report-heading">
                <FileText className="h-6 w-6 text-violet-400" />
                Monthly Executive Report
              </h1>
              <p className="text-white/50 mt-2 max-w-xl">
                De-identified aggregate report for the WHG Managing Partner and Board of Partners.
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <GlassCard className="p-6 md:p-8">
                <div className="border-b border-white/[0.08] pb-6 mb-6">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-cyan-400 mb-1">Confidential — Executive Summary</p>
                      <h2 className="text-xl font-bold" data-testid="text-report-title">
                        High Performance Professionals — March 2026 Report
                      </h2>
                      <p className="text-xs text-white/40 mt-1">WHG Partners & Senior Associates — Pilot Cohort (50 Participants)</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <img src={whgLogo} alt="Wilson Hammond Group" className="h-8 w-auto opacity-60" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white/[0.04] rounded-xl p-4 text-center" data-testid="report-stat-score">
                    <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">{stats.avgScore.toFixed(1)}</p>
                    <p className="text-xs text-white/50 mt-1">Avg Composite Health Score</p>
                    <p className="text-[10px] text-emerald-400 mt-0.5 flex items-center justify-center gap-1"><TrendingUp className="h-3 w-3" /> +8.2% vs Month 1</p>
                  </div>
                  <div className="bg-white/[0.04] rounded-xl p-4 text-center" data-testid="report-stat-risk">
                    <p className="text-3xl font-bold text-white">{((stats.total - stats.atRisk) / stats.total * 100).toFixed(0)}%</p>
                    <p className="text-xs text-white/50 mt-1">Within Healthy Range</p>
                    <p className="text-[10px] text-emerald-400 mt-0.5 flex items-center justify-center gap-1"><TrendingUp className="h-3 w-3" /> +12% improvement</p>
                  </div>
                  <div className="bg-white/[0.04] rounded-xl p-4 text-center" data-testid="report-stat-engagement">
                    <p className="text-3xl font-bold text-white">82%</p>
                    <p className="text-xs text-white/50 mt-1">Programme Engagement Rate</p>
                    <p className="text-[10px] text-emerald-400 mt-0.5 flex items-center justify-center gap-1"><TrendingUp className="h-3 w-3" /> +15% vs baseline</p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <Heart className="h-4 w-4 text-cyan-400" />
                      Physical Health Summary
                    </h3>
                    <div className="bg-white/[0.03] rounded-xl p-4 space-y-2 text-xs text-white/70">
                      <p>• <strong className="text-white">Cardiovascular:</strong> 78% of cohort maintaining optimal blood pressure ranges. 3 participants under active GP monitoring for Stage 1 hypertension — all showing improvement with lifestyle modifications.</p>
                      <p>• <strong className="text-white">Metabolic Health:</strong> Average blood sugar levels decreased 6% across cohort following nutritionist workshops. 8 participants enrolled in targeted cholesterol management programme.</p>
                      <p>• <strong className="text-white">Body Composition:</strong> Average BMI stable at healthy range. 5 participants showing measurable improvements in body composition following fitness coaching engagement.</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <Brain className="h-4 w-4 text-violet-400" />
                      Mental Wellbeing Summary
                    </h3>
                    <div className="bg-white/[0.03] rounded-xl p-4 space-y-2 text-xs text-white/70">
                      <p>• <strong className="text-white">Wellbeing Scores:</strong> Team average wellbeing increased 11% since programme inception. Everperform engagement surveys show positive trajectory across all dimensions.</p>
                      <p>• <strong className="text-white">Stress Management:</strong> 12 participants flagged moderate+ stress levels — resilience coaching and mindfulness workshops scheduled. DASS scores trending favourably overall.</p>
                      <p>• <strong className="text-white">Red Flags:</strong> 2 participants flagged for significant wellbeing decline — both have been connected with qualified support services within 48 hours of flag being raised. Privacy controls fully respected.</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <Activity className="h-4 w-4 text-emerald-400" />
                      Programme Activities Completed
                    </h3>
                    <div className="bg-white/[0.03] rounded-xl p-4 text-xs text-white/70">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div className="text-center">
                          <p className="text-lg font-bold text-cyan-400">50</p>
                          <p className="text-white/40">Diagnostic Scans</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-violet-400">38</p>
                          <p className="text-white/40">Coaching Sessions</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-emerald-400">3</p>
                          <p className="text-white/40">Group Events</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-pink-400">5</p>
                          <p className="text-white/40">Active Interventions</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <Shield className="h-4 w-4 text-orange-400" />
                      Risk & Compliance
                    </h3>
                    <div className="bg-white/[0.03] rounded-xl p-4 space-y-2 text-xs text-white/70">
                      <p>• <strong className="text-white">Psychosocial Safety:</strong> All WHS and ISO 45003 psychosocial safety obligations being proactively addressed through continuous monitoring.</p>
                      <p>• <strong className="text-white">Data Privacy:</strong> 100% compliance with individual privacy controls. All aggregate data fully de-identified per programme agreement.</p>
                      <p>• <strong className="text-white">ROI Indicator:</strong> Based on industry benchmarks ($502K per avoided mental health claim, 32 weeks avg time off), early intervention on 2 critical cases represents potential avoided cost of ~$1M+ in workers' compensation claims.</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <ArrowRight className="h-4 w-4 text-cyan-400" />
                      Next Month Priorities
                    </h3>
                    <div className="bg-white/[0.03] rounded-xl p-4 space-y-1.5 text-xs text-white/70">
                      <p>1. Complete Round 2 HubX Diagnostic Scans (Apr 7–8) for longitudinal trending data</p>
                      <p>2. High Performance Retreat at Golden Door (Apr 25–26) — dietary review, guest speakers, team building</p>
                      <p>3. Continue 1:1 coaching engagement for all active intervention participants</p>
                      <p>4. Launch Perth satellite programme for remote team members</p>
                      <p>5. Begin preparation for Half-Year Programme Outcome Report</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/[0.08] text-center">
                  <p className="text-[10px] text-white/30">
                    This report contains de-identified aggregate data only. Individual participant data is protected under the HPP Privacy Framework.
                    <br />
                    Prepared by Everperform Intelligence Platform • Powered by Eveda HubX Diagnostics
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          </motion.section>
        )}
      </main>

      <footer className="border-t border-white/[0.06] py-6">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 flex items-center justify-between flex-wrap gap-4 text-xs text-white/30">
          <div className="flex items-center gap-3">
            <img src={whgLogo} alt="Wilson Hammond Group" className="h-5 w-auto opacity-40" />
            <span>Wilson Hammond Group High Performance Professionals</span>
          </div>
          <span>Powered by Eveda HubX & Everperform</span>
        </div>
      </footer>
    </div>
  );
}
