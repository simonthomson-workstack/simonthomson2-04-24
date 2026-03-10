import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Activity,
  Heart,
  Shield,
  Brain,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Zap,
  BarChart3,
  LineChart,
  PieChart,
} from "lucide-react";
import { Link } from "wouter";
import pillarPerformanceImg from "@assets/image_1770694391913.png";
import pillarWellbeingImg from "@assets/pillar-wellbeing.webp";
import pillarComplianceImg from "@assets/pillar-compliance.webp";
import pillarAiImg from "@assets/pillar-ai.webp";

const pillarImages: Record<string, string> = {
  performance: pillarPerformanceImg,
  wellbeing: pillarWellbeingImg,
  compliance: pillarComplianceImg,
  ai: pillarAiImg,
};

const platformTabs = [
  {
    id: "compliance",
    label: "Compliance",
    icon: Shield,
    title: "Compliance Assurance",
    subtitle: "Automated psychosocial risk management",
    description:
      "Stay ahead of WHS regulations with automated compliance monitoring. Generate board-ready reports, maintain audit trails, and ensure your organisation meets all regulatory requirements.",
    features: [
      "Psychosocial hazard detection",
      "Risk register management",
      "Board-ready governance reports",
      "Audit trail & evidence logging",
      "Regulatory change alerts",
      "Automated compliance scoring",
    ],
    heroGradient:
      "bg-gradient-to-br from-chart-4/90 via-slate-950 to-slate-950",
    accentColor: "text-chart-4",
    accentBg: "bg-chart-4/10",
    accentBorder: "border-chart-4/20",
    accentGlow: "shadow-chart-4/20",
    chartBarColor: "bg-chart-4",
    metric: { value: "98%", label: "Compliance rate achieved" },
    chartData: [88, 90, 89, 92, 91, 95, 94, 97, 96, 98, 97, 99],
    chartType: "area" as const,
    aiInsight: "Compliance score has increased 12% this quarter. Two remaining gaps identified in psychosocial risk documentation.",
    areaData: [88, 90, 89, 92, 91, 95, 94, 97, 96, 98, 97, 99],
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    icon: Heart,
    title: "Wellbeing Analytics",
    subtitle: "Support employee health before issues arise",
    description:
      "Move from reactive wellness programs to proactive wellbeing intelligence. Detect early warning signs, track engagement trends, and create psychologically safe workplaces.",
    features: [
      "Continuous wellbeing monitoring",
      "Early burnout detection",
      "Team engagement tracking",
      "Psychological safety metrics",
      "Work-life balance insights",
    ],
    heroGradient:
      "bg-gradient-to-br from-chart-1/90 via-slate-950 to-slate-950",
    accentColor: "text-chart-1",
    accentBg: "bg-chart-1/10",
    accentBorder: "border-chart-1/20",
    accentGlow: "shadow-chart-1/20",
    chartBarColor: "bg-chart-1",
    metric: { value: "41%", label: "Burnout prevention rate" },
    chartData: [45, 52, 48, 62, 55, 70, 65, 78, 72, 88, 82, 95],
    chartType: "horizontal" as const,
    aiInsight: "Resilience scores are trending 15% below team average. Consider targeted support for 3 flagged departments.",
    horizontalData: [
      { label: "Engagement", value: 82 },
      { label: "Balance", value: 76 },
      { label: "Safety", value: 91 },
      { label: "Resilience", value: 68 },
    ],
  },
  {
    id: "performance",
    label: "Performance",
    icon: Activity,
    title: "Performance Intelligence",
    subtitle: "Measure, predict, and optimise team outcomes",
    description:
      "Transform performance management from periodic reviews to continuous intelligence. Our AI-driven system monitors team dynamics, identifies high performers, and provides actionable insights to drive productivity.",
    features: [
      "Real-time performance dashboards",
      "AI-powered goal tracking",
      "Manager effectiveness metrics",
      "Continuous feedback loops",
      "Predictive productivity forecasting",
      "Performance review",
    ],
    heroGradient:
      "bg-gradient-to-br from-primary/90 via-slate-950 to-slate-950",
    accentColor: "text-chart-3",
    accentBg: "bg-chart-3/10",
    accentBorder: "border-chart-3/20",
    accentGlow: "shadow-chart-3/20",
    chartBarColor: "bg-chart-3",
    metric: { value: "+23%", label: "Average productivity gain" },
    chartData: [35, 42, 38, 55, 48, 65, 58, 72, 68, 85, 78, 92],
    chartType: "grouped" as const,
    aiInsight: "Teams exceeded targets by 18% in the last quarter. Top 3 contributors identified for recognition program.",
    groupedData: [
      { month: "Jan", target: 55, actual: 42 },
      { month: "Feb", target: 58, actual: 48 },
      { month: "Mar", target: 60, actual: 52 },
      { month: "Apr", target: 62, actual: 58 },
      { month: "May", target: 63, actual: 62 },
      { month: "Jun", target: 65, actual: 65 },
      { month: "Jul", target: 67, actual: 70 },
      { month: "Aug", target: 68, actual: 74 },
      { month: "Sep", target: 70, actual: 78 },
      { month: "Oct", target: 72, actual: 83 },
      { month: "Nov", target: 75, actual: 88 },
      { month: "Dec", target: 78, actual: 92 },
    ],
  },
  {
    id: "ai",
    label: "AI Engine",
    icon: Brain,
    title: "AI Intelligence Engine",
    subtitle: "The brain powering adaptive workforce intelligence",
    description:
      "Our AI engine continuously learns from every interaction, improving predictions across your organisation. Get personalised recommendations, automated insights, and pattern recognition at scale.",
    features: [
      "Predictive analytics & forecasting",
      "Automated insights generation",
      "Pattern recognition at scale",
      "Personalised recommendations",
      "Natural language processing",
      "Continuous learning models",
    ],
    heroGradient: "bg-gradient-to-br from-accent/90 via-slate-950 to-slate-950",
    accentColor: "text-accent",
    accentBg: "bg-accent/10",
    accentBorder: "border-accent/20",
    accentGlow: "shadow-accent/20",
    chartBarColor: "bg-accent",
    metric: { value: "94%", label: "Prediction accuracy" },
    chartData: [72, 75, 78, 82, 85, 88, 89, 91, 92, 93, 94, 94],
    chartType: "radial" as const,
    aiInsight: "Model accuracy improved 3.2% after latest training cycle. Anomaly detection now covers 94% of workforce patterns.",
    radialData: [
      { label: "Accuracy", value: 94 },
      { label: "Coverage", value: 87 },
      { label: "Speed", value: 91 },
    ],
  },
];

const chartTitles: Record<string, string> = {
  area: "Compliance Trend",
  horizontal: "Wellbeing Dimensions",
  grouped: "Target vs Actual",
  radial: "AI Model Metrics",
};

function AreaChart({ data, color }: { data: number[]; color: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const padding = (max - min) * 0.15;
  const yMin = min - padding;
  const yMax = max + padding;
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const w = 400;
  const h = 200;
  const px = 30;
  const py = 20;
  const chartW = w - px * 2;
  const chartH = h - py * 2;

  const points = data.map((v, i) => ({
    x: px + (i / (data.length - 1)) * chartW,
    y: py + chartH - ((v - yMin) / (yMax - yMin)) * chartH,
  }));

  const linePath = points.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = points[i - 1];
    const cpx1 = prev.x + (p.x - prev.x) / 3;
    const cpx2 = prev.x + (2 * (p.x - prev.x)) / 3;
    return `${acc} C ${cpx1} ${prev.y}, ${cpx2} ${p.y}, ${p.x} ${p.y}`;
  }, "");

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${py + chartH} L ${points[0].x} ${py + chartH} Z`;
  const gridLines = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" className="h-28 md:h-48">
      <defs>
        <linearGradient id={`areaGrad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`hsl(var(--${color}))`} stopOpacity="0.4" />
          <stop offset="100%" stopColor={`hsl(var(--${color}))`} stopOpacity="0" />
        </linearGradient>
      </defs>
      {gridLines.map((pct) => {
        const y = py + chartH * (1 - pct);
        return (
          <line key={pct} x1={px} y1={y} x2={w - px} y2={y} stroke="white" strokeOpacity="0.06" strokeWidth="0.5" />
        );
      })}
      <motion.path
        d={areaPath}
        fill={`url(#areaGrad-${color})`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
      <motion.path
        d={linePath}
        fill="none"
        stroke={`hsl(var(--${color}))`}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2 }}
      />
      {months.map((m, i) => {
        const x = px + (i / (months.length - 1)) * chartW;
        return (
          <text key={i} x={x} y={h - 2} textAnchor="middle" fill="white" fillOpacity="0.35" fontSize="9" fontFamily="inherit">
            {m}
          </text>
        );
      })}
      {points.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="2.5"
          fill={`hsl(var(--${color}))`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.8 + i * 0.05 }}
        />
      ))}
    </svg>
  );
}

function HorizontalBarChart({ data, color }: { data: { label: string; value: number }[]; color: string }) {
  return (
    <div className="flex flex-col justify-center gap-3 md:gap-4 h-28 md:h-48">
      {data.map((item, i) => (
        <div key={item.label} className="flex items-center gap-2 md:gap-3">
          <span className="text-[10px] md:text-xs text-white/60 w-16 md:w-20 text-right flex-shrink-0 truncate">
            {item.label}
          </span>
          <div className="flex-1 h-4 md:h-6 rounded-sm bg-white/[0.06] relative overflow-hidden">
            <motion.div
              className="h-full rounded-sm"
              style={{ backgroundColor: `hsl(var(--${color}))` }}
              initial={{ width: 0 }}
              animate={{ width: `${item.value}%` }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: "easeOut" }}
            />
          </div>
          <span className="text-[10px] md:text-xs font-medium text-white/80 w-8 md:w-10 flex-shrink-0">
            {item.value}%
          </span>
        </div>
      ))}
    </div>
  );
}

function GroupedBarChart({ data, color }: { data: { month: string; target: number; actual: number }[]; color: string }) {
  const maxVal = Math.max(...data.flatMap((d) => [d.target, d.actual]));
  const n = data.length;
  const svgW = 600;
  const svgH = 300;
  const labelH = 24;
  const chartH = svgH - labelH;
  const colW = svgW / n;
  const barW = colW * 0.25;
  const gap = colW * 0.04;

  const trendPoints = data.map((d, i) => {
    const x = colW * i + colW / 2;
    const y = chartH - (d.actual / maxVal) * chartH;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="flex flex-col h-28 md:h-48">
      <div className="flex items-center gap-3 md:gap-4 mb-2 md:mb-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm border border-white/30" />
          <span className="text-[9px] md:text-[10px] text-white/40">Target</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: `hsl(var(--${color}))` }} />
          <span className="text-[9px] md:text-[10px] text-white/40">Actual</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-0 border-t-2 border-dashed" style={{ borderColor: "#F59E0B" }} />
          <span className="text-[9px] md:text-[10px] text-white/40">Trend</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${svgW} ${svgH}`} className="flex-1 w-full" preserveAspectRatio="xMidYMax meet">
        {data.map((d, i) => {
          const cx = colW * i + colW / 2;
          const targetH = (d.target / maxVal) * chartH;
          const actualH = (d.actual / maxVal) * chartH;
          return (
            <g key={d.month}>
              <motion.rect
                x={cx - barW - gap / 2}
                width={barW}
                rx={2}
                fill="white"
                fillOpacity="0.04"
                stroke="white"
                strokeOpacity="0.2"
                strokeWidth="1"
                initial={{ y: chartH, height: 0 }}
                animate={{ y: chartH - targetH, height: targetH }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              />
              <motion.rect
                x={cx + gap / 2}
                width={barW}
                rx={2}
                fill={`hsl(var(--${color}))`}
                initial={{ y: chartH, height: 0 }}
                animate={{ y: chartH - actualH, height: actualH }}
                transition={{ duration: 0.6, delay: i * 0.08 + 0.1 }}
              />
              <text
                x={cx}
                y={svgH - 4}
                textAnchor="middle"
                fill="white"
                fillOpacity="0.35"
                fontSize="11"
              >
                {d.month}
              </text>
            </g>
          );
        })}
        <motion.polyline
          points={trendPoints}
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="6,4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
        />
        {data.map((d, i) => {
          const cx = colW * i + colW / 2;
          const cy = chartH - (d.actual / maxVal) * chartH;
          return (
            <motion.circle
              key={`dot-${i}`}
              cx={cx}
              cy={cy}
              r="3.5"
              fill="#F59E0B"
              stroke="rgba(0,0,0,0.3)"
              strokeWidth="1"
              initial={{ opacity: 0, r: 0 }}
              animate={{ opacity: 0.9, r: 3.5 }}
              transition={{ duration: 0.3, delay: 0.8 + i * 0.08 }}
            />
          );
        })}
      </svg>
    </div>
  );
}

function RadialChart({ data, color }: { data: { label: string; value: number }[]; color: string }) {
  const cx = 100;
  const cy = 100;
  const rings = data.map((d, i) => {
    const r = 80 - i * 22;
    const thickness = 12;
    const circumference = 2 * Math.PI * r;
    const dashLen = (d.value / 100) * circumference;
    return { ...d, r, thickness, circumference, dashLen };
  });

  const opacities = [1, 0.7, 0.45];

  return (
    <div className="flex items-center justify-center h-28 md:h-48 gap-2 md:gap-4">
      <svg viewBox="0 0 200 200" className="w-28 h-28 md:w-44 md:h-44 flex-shrink-0">
        {rings.map((ring, i) => (
          <g key={ring.label}>
            <circle
              cx={cx}
              cy={cy}
              r={ring.r}
              fill="none"
              stroke="white"
              strokeOpacity="0.06"
              strokeWidth={ring.thickness}
            />
            <motion.circle
              cx={cx}
              cy={cy}
              r={ring.r}
              fill="none"
              stroke={`hsl(var(--${color}))`}
              strokeOpacity={opacities[i]}
              strokeWidth={ring.thickness}
              strokeLinecap="round"
              strokeDasharray={ring.circumference}
              transform={`rotate(-90 ${cx} ${cy})`}
              initial={{ strokeDashoffset: ring.circumference }}
              animate={{ strokeDashoffset: ring.circumference - ring.dashLen }}
              transition={{ duration: 1.2, delay: i * 0.2, ease: "easeOut" }}
            />
          </g>
        ))}
      </svg>
      <div className="flex flex-col gap-2 md:gap-3">
        {data.map((d, i) => (
          <div key={d.label} className="flex items-center gap-2">
            <div
              className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: `hsl(var(--${color}))`, opacity: opacities[i] }}
            />
            <div>
              <span className="text-[10px] md:text-xs text-white/50 block leading-tight">{d.label}</span>
              <span className="text-xs md:text-sm font-semibold text-white leading-tight">{d.value}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface PlatformSectionProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function PlatformSection({
  activeTab: externalTab,
  onTabChange,
}: PlatformSectionProps = {}) {
  const [internalTab, setInternalTab] = useState("compliance");
  const activeTab = externalTab ?? internalTab;
  const setActiveTab = onTabChange ?? setInternalTab;
  const activeContent =
    platformTabs.find((t) => t.id === activeTab) || platformTabs[0];

  return (
    <section id="platform" className={`relative ${activeContent.heroGradient}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/[0.03] via-transparent to-transparent" />
      <div className="flex lg:min-h-screen relative">
        {/* Sticky Side Navigation */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <div className="sticky top-0 h-screen flex flex-col justify-center px-6 z-50">
            <div className="mb-10">
              <Badge
                variant="secondary"
                className="mb-3 bg-white/10 text-white border-white/20"
                data-testid="badge-platform"
              >
                Platform
              </Badge>
              <h3 className="text-lg font-semibold mb-1 text-white">
                Explore the pillars
              </h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Discover how we unify your organisation's priorities
              </p>
            </div>

            <nav
              className="space-y-1 overflow-visible"
              data-testid="platform-sidenav"
            >
              {platformTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      const section = document.getElementById("platform");
                      if (section) {
                        section.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-lg text-left transition-all duration-200 overflow-visible ${
                      isActive
                        ? `${tab.accentBg} ${tab.accentBorder} border`
                        : "hover:bg-white/[0.06] border border-transparent"
                    }`}
                    data-testid={`sidenav-${tab.id}`}
                  >
                    <div
                      className={`flex items-center justify-center w-8 h-8 rounded-md transition-colors ${
                        isActive ? tab.accentBg : "bg-white/10"
                      }`}
                    >
                      <tab.icon
                        className={`h-4 w-4 transition-colors ${isActive ? tab.accentColor : "text-white/50"}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span
                        className={`text-sm font-medium block ${isActive ? "text-white" : "text-white/70"}`}
                      >
                        {tab.label}
                      </span>
                      <span className="text-[11px] text-white/40 block truncate">
                        {tab.subtitle}
                      </span>
                    </div>
                    {isActive && (
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${tab.chartBarColor}`}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-10 pt-6 border-t border-white/10">
              <Link href="/demo">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2 text-white border-white/20 bg-white/[0.06] hover:bg-white/[0.12]"
                  data-testid="button-sidebar-demo"
                >
                  Book a demo
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Sticky mobile tab selector */}
              <div
                className={`lg:hidden sticky top-0 z-[9999] px-4 py-3 backdrop-blur-xl border-b border-white/[0.06] ${activeContent.heroGradient}`}
              >
                <div className="flex flex-wrap gap-2">
                  {platformTabs.map((tab) => (
                    <Button
                      key={tab.id}
                      variant={activeTab === tab.id ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setActiveTab(tab.id)}
                      className={`gap-1.5 text-xs ${activeTab !== tab.id ? "text-white/70" : ""}`}
                      data-testid={`mobile-tab-${tab.id}`}
                    >
                      <tab.icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Hero Area */}
              <div className="relative py-6 md:py-10 lg:py-14">
                <div className="relative px-4 md:px-8 lg:px-12">
                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 lg:gap-12 items-center max-w-5xl mx-auto">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="max-w-xl"
                    >
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${activeContent.accentBg} ${activeContent.accentBorder} border mb-4 md:mb-6`}
                      >
                        <activeContent.icon
                          className={`h-3.5 w-3.5 ${activeContent.accentColor}`}
                        />
                        <span
                          className={`text-xs font-medium ${activeContent.accentColor}`}
                        >
                          {activeContent.label}
                        </span>
                      </div>

                      <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 md:mb-6 leading-[1.08] text-white">
                        {activeContent.title}
                      </h2>
                      <p className="text-sm md:text-lg lg:text-xl text-white/60 mb-5 md:mb-8 leading-relaxed">
                        {activeContent.description}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <Link href="/demo">
                          <Button
                            className="gap-2"
                            data-testid={`button-demo-hero-${activeTab}`}
                          >
                            See it in action
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Link href="/demo">
                          <Button
                            variant="outline"
                            className="gap-2 backdrop-blur-md bg-white/[0.08]"
                            data-testid={`button-learn-${activeTab}`}
                          >
                            Learn more
                          </Button>
                        </Link>
                      </div>
                    </motion.div>

                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="hidden lg:flex justify-center"
                    >
                      <div className="w-72 xl:w-96 aspect-square rounded-xl overflow-hidden border border-white/10">
                        <img
                          src={pillarImages[activeTab]}
                          alt={`${activeContent.label} illustration`}
                          className="w-full h-full object-cover"
                          data-testid={`img-pillar-${activeTab}`}
                        />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Content Area */}
              <div className="py-6 md:py-10 lg:py-14 border-t border-white/[0.06]">
                <div className="px-4 md:px-8 lg:px-12 max-w-5xl mx-auto">
                  {/* Capabilities Grid */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mb-10 md:mb-20"
                  >
                    <div className="mb-5 md:mb-8">
                      <p
                        className={`text-xs md:text-sm font-semibold ${activeContent.accentColor} mb-1.5 md:mb-2 tracking-wider uppercase`}
                      >
                        Capabilities
                      </p>
                      <h3 className="text-lg md:text-2xl lg:text-3xl font-bold text-white">
                        What you get with {activeContent.label}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
                      {activeContent.features.map((feature, index) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.05 * index }}
                        >
                          <div className="p-3 md:p-4 flex items-start gap-2.5 md:gap-3 rounded-lg bg-white/[0.05] border border-white/10">
                            <div
                              className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-full ${activeContent.accentBg} flex items-center justify-center`}
                            >
                              <CheckCircle2
                                className={`h-3.5 w-3.5 ${activeContent.accentColor}`}
                              />
                            </div>
                            <span className="text-xs md:text-sm font-medium leading-snug text-white/80">
                              {feature}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Metrics and Chart Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 items-stretch">
                    {/* Left - Key Metric */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <div className="p-4 md:p-8 h-full flex flex-col justify-between rounded-lg bg-white/[0.05] border border-white/10">
                        <div>
                          <div className="flex items-center gap-2.5 md:gap-3 mb-4 md:mb-8">
                            <div
                              className={`p-1.5 md:p-2.5 rounded-lg ${activeContent.accentBg}`}
                            >
                              <activeContent.icon
                                className={`h-4 w-4 md:h-5 md:w-5 ${activeContent.accentColor}`}
                              />
                            </div>
                            <span className="text-xs md:text-sm font-medium text-white/50">
                              {activeContent.label} Impact
                            </span>
                          </div>

                          <div
                            className={`text-3xl md:text-6xl lg:text-7xl font-bold ${activeContent.accentColor} mb-1 md:mb-2 tracking-tight`}
                          >
                            {activeContent.metric.value}
                          </div>
                          <p className="text-sm md:text-lg text-white/50">
                            {activeContent.metric.label}
                          </p>
                        </div>

                        <div className="mt-4 md:mt-8 pt-3 md:pt-6 border-t border-white/10">
                          <div className="flex items-center gap-2 text-xs md:text-sm text-white/50">
                            <TrendingUp className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary flex-shrink-0" />
                            <span>Consistent improvement over 12 months</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Right - Chart Visualization */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      <div className="p-4 md:p-8 h-full flex flex-col rounded-lg bg-white/[0.05] border border-white/10">
                        <div className="flex items-center justify-between mb-3 md:mb-6 flex-wrap gap-2">
                          <span className="text-xs md:text-sm font-medium text-white/50">
                            {chartTitles[activeContent.chartType]}
                          </span>
                          {(activeContent.chartType === "area" || activeContent.chartType === "grouped") && (
                            <div className="flex gap-1.5 md:gap-2">
                              <BarChart3 className="h-3.5 w-3.5 md:h-4 md:w-4 text-white/30" />
                              <LineChart className="h-3.5 w-3.5 md:h-4 md:w-4 text-white/30" />
                              <PieChart className="h-3.5 w-3.5 md:h-4 md:w-4 text-white/30" />
                            </div>
                          )}
                        </div>

                        <div className="mb-3 md:mb-6 flex-1">
                          {activeContent.chartType === "area" && activeContent.areaData && (
                            <AreaChart data={activeContent.areaData} color="chart-4" />
                          )}
                          {activeContent.chartType === "horizontal" && activeContent.horizontalData && (
                            <HorizontalBarChart data={activeContent.horizontalData} color="chart-1" />
                          )}
                          {activeContent.chartType === "grouped" && activeContent.groupedData && (
                            <GroupedBarChart data={activeContent.groupedData} color="chart-3" />
                          )}
                          {activeContent.chartType === "radial" && activeContent.radialData && (
                            <RadialChart data={activeContent.radialData} color="accent" />
                          )}
                        </div>

                        <div
                          className={`p-2.5 md:p-4 rounded-lg ${activeContent.accentBg} ${activeContent.accentBorder} border`}
                        >
                          <div className="flex items-start gap-2 md:gap-3">
                            <Zap
                              className={`h-3.5 w-3.5 md:h-4 md:w-4 ${activeContent.accentColor} flex-shrink-0 mt-0.5`}
                            />
                            <div>
                              <p className="text-xs md:text-sm font-medium text-white">
                                AI Insight
                              </p>
                              <p className="text-[11px] md:text-xs text-white/50 mt-0.5">
                                {activeContent.aiInsight}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-8 md:mt-16 text-center"
                  >
                    <Link href="/demo">
                      <Button
                        size="lg"
                        className="gap-2 w-full sm:w-auto"
                        data-testid={`button-demo-${activeTab}`}
                      >
                        See {activeContent.label} in action
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
