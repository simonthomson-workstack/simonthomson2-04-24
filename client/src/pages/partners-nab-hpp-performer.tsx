import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  Activity,
  Heart,
  Brain,
  Droplets,
  Wind,
  Beaker,
  FlaskConical,
  User,
  ChevronDown,
} from "lucide-react";
import {
  personas,
  riskBgColors,
  profileRiskColors,
  metricLabels,
  metricUnits,
  type PersonaProfile,
  type RiskBand,
} from "@/data/nab-hpp-data";

import nabLogo from "@assets/NAB-Symbol_1774337454201.png";
import evedaLogo from "@assets/Eveda_HubX_Black_Logo_1774337454196.png";
import everperformLogo from "@assets/Everperform_Logo_-_Transparent_Background_HQ_1774337454200.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

type MetricThresholds = {
  optimal?: [number, number];
  normal?: [number, number];
  borderline?: [number, number];
  elevated?: [number, number];
  highRisk?: [number, number];
};

const thresholds: Record<string, { M: MetricThresholds; F: MetricThresholds }> = {
  bmi: {
    M: { optimal: [18.5, 22.9], normal: [23, 24.9], borderline: [25, 27.4], elevated: [27.5, 29.9], highRisk: [30, 999] },
    F: { optimal: [18.5, 22.9], normal: [23, 24.9], borderline: [25, 27.4], elevated: [27.5, 29.9], highRisk: [30, 999] },
  },
  bodyFatPct: {
    M: { optimal: [0, 15], normal: [15.1, 20], borderline: [20.1, 25], elevated: [25.1, 30], highRisk: [30.1, 999] },
    F: { optimal: [0, 22], normal: [22.1, 28], borderline: [28.1, 33], elevated: [33.1, 38], highRisk: [38.1, 999] },
  },
  muscleRatePct: {
    M: { optimal: [65, 999], normal: [55, 64.9], borderline: [45, 54.9], elevated: [35, 44.9], highRisk: [0, 34.9] },
    F: { optimal: [55, 999], normal: [45, 54.9], borderline: [35, 44.9], elevated: [25, 34.9], highRisk: [0, 24.9] },
  },
  visceralFatPct: {
    M: { optimal: [0, 4], normal: [4.1, 7], borderline: [7.1, 10], elevated: [10.1, 13], highRisk: [13.1, 999] },
    F: { optimal: [0, 4], normal: [4.1, 7], borderline: [7.1, 10], elevated: [10.1, 13], highRisk: [13.1, 999] },
  },
  bodyWaterPct: {
    M: { optimal: [60, 999], normal: [55, 59.9], borderline: [50, 54.9], elevated: [45, 49.9], highRisk: [0, 44.9] },
    F: { optimal: [55, 999], normal: [50, 54.9], borderline: [45, 49.9], elevated: [40, 44.9], highRisk: [0, 39.9] },
  },
  boneMass: {
    M: { optimal: [4.5, 999], normal: [3.5, 4.4], borderline: [2.5, 3.4], elevated: [1.5, 2.4], highRisk: [0, 1.4] },
    F: { optimal: [3.5, 999], normal: [2.5, 3.4], borderline: [1.5, 2.4], elevated: [0.5, 1.4], highRisk: [0, 0.4] },
  },
  bodyScore: {
    M: { optimal: [85, 100], normal: [75, 84], borderline: [65, 74], elevated: [55, 64], highRisk: [0, 54] },
    F: { optimal: [85, 100], normal: [75, 84], borderline: [65, 74], elevated: [55, 64], highRisk: [0, 54] },
  },
  sbp: {
    M: { optimal: [90, 119], normal: [120, 129], borderline: [130, 139], elevated: [140, 159], highRisk: [160, 999] },
    F: { optimal: [90, 119], normal: [120, 129], borderline: [130, 139], elevated: [140, 159], highRisk: [160, 999] },
  },
  dbp: {
    M: { optimal: [60, 79], normal: [80, 84], borderline: [85, 89], elevated: [90, 99], highRisk: [100, 999] },
    F: { optimal: [60, 79], normal: [80, 84], borderline: [85, 89], elevated: [90, 99], highRisk: [100, 999] },
  },
  pulseRate: {
    M: { optimal: [50, 70], normal: [71, 80], borderline: [81, 90], elevated: [91, 100], highRisk: [101, 999] },
    F: { optimal: [50, 70], normal: [71, 80], borderline: [81, 90], elevated: [91, 100], highRisk: [101, 999] },
  },
  spo2: {
    M: { optimal: [98, 100], normal: [96, 97], borderline: [94, 95], elevated: [92, 93], highRisk: [0, 91] },
    F: { optimal: [98, 100], normal: [96, 97], borderline: [94, 95], elevated: [92, 93], highRisk: [0, 91] },
  },
  hemoglobin: {
    M: { optimal: [14, 17.5], normal: [13, 13.9], borderline: [12, 12.9], elevated: [10, 11.9], highRisk: [0, 9.9] },
    F: { optimal: [12, 15.5], normal: [11, 11.9], borderline: [10, 10.9], elevated: [8, 9.9], highRisk: [0, 7.9] },
  },
  chol: {
    M: { optimal: [0, 4.9], normal: [5, 5.4], borderline: [5.5, 6.1], elevated: [6.2, 6.9], highRisk: [7, 999] },
    F: { optimal: [0, 4.9], normal: [5, 5.4], borderline: [5.5, 6.1], elevated: [6.2, 6.9], highRisk: [7, 999] },
  },
  hdlC: {
    M: { optimal: [1.5, 999], normal: [1.2, 1.49], borderline: [1, 1.19], elevated: [0.8, 0.99], highRisk: [0, 0.79] },
    F: { optimal: [1.5, 999], normal: [1.2, 1.49], borderline: [1, 1.19], elevated: [0.8, 0.99], highRisk: [0, 0.79] },
  },
  ldlC: {
    M: { optimal: [0, 2], normal: [2.01, 3], borderline: [3.01, 3.99], elevated: [4, 4.99], highRisk: [5, 999] },
    F: { optimal: [0, 2], normal: [2.01, 3], borderline: [3.01, 3.99], elevated: [4, 4.99], highRisk: [5, 999] },
  },
  tg: {
    M: { optimal: [0, 0.9], normal: [1, 1.49], borderline: [1.5, 1.99], elevated: [2, 2.49], highRisk: [2.5, 999] },
    F: { optimal: [0, 0.9], normal: [1, 1.49], borderline: [1.5, 1.99], elevated: [2, 2.49], highRisk: [2.5, 999] },
  },
  cholHdlRatio: {
    M: { optimal: [0, 3], normal: [3.01, 4], borderline: [4.01, 5], elevated: [5.01, 6], highRisk: [6.01, 999] },
    F: { optimal: [0, 3], normal: [3.01, 4], borderline: [4.01, 5], elevated: [5.01, 6], highRisk: [6.01, 999] },
  },
  ast: {
    M: { optimal: [0, 30], normal: [31, 40], borderline: [41, 50], elevated: [51, 70], highRisk: [71, 999] },
    F: { optimal: [0, 25], normal: [26, 35], borderline: [36, 45], elevated: [46, 60], highRisk: [61, 999] },
  },
  alt: {
    M: { optimal: [0, 25], normal: [26, 35], borderline: [36, 45], elevated: [46, 60], highRisk: [61, 999] },
    F: { optimal: [0, 20], normal: [21, 30], borderline: [31, 40], elevated: [41, 55], highRisk: [56, 999] },
  },
  ggt: {
    M: { optimal: [0, 25], normal: [26, 40], borderline: [41, 55], elevated: [56, 80], highRisk: [81, 999] },
    F: { optimal: [0, 20], normal: [21, 35], borderline: [36, 50], elevated: [51, 70], highRisk: [71, 999] },
  },
  alp: {
    M: { optimal: [30, 90], normal: [91, 110], borderline: [111, 130], elevated: [131, 150], highRisk: [151, 999] },
    F: { optimal: [30, 90], normal: [91, 110], borderline: [111, 130], elevated: [131, 150], highRisk: [151, 999] },
  },
  albumin: {
    M: { optimal: [40, 55], normal: [35, 39.9], borderline: [30, 34.9], elevated: [25, 29.9], highRisk: [0, 24.9] },
    F: { optimal: [40, 55], normal: [35, 39.9], borderline: [30, 34.9], elevated: [25, 29.9], highRisk: [0, 24.9] },
  },
  creatinine: {
    M: { optimal: [60, 100], normal: [101, 115], borderline: [116, 130], elevated: [131, 150], highRisk: [151, 999] },
    F: { optimal: [45, 85], normal: [86, 100], borderline: [101, 115], elevated: [116, 130], highRisk: [131, 999] },
  },
  egfr: {
    M: { optimal: [90, 999], normal: [75, 89], borderline: [60, 74], elevated: [30, 59], highRisk: [0, 29] },
    F: { optimal: [90, 999], normal: [75, 89], borderline: [60, 74], elevated: [30, 59], highRisk: [0, 29] },
  },
  uricAcid: {
    M: { optimal: [200, 380], normal: [381, 420], borderline: [421, 470], elevated: [471, 530], highRisk: [531, 999] },
    F: { optimal: [140, 340], normal: [341, 380], borderline: [381, 430], elevated: [431, 490], highRisk: [491, 999] },
  },
  urea: {
    M: { optimal: [2.5, 7], normal: [7.1, 8.5], borderline: [8.6, 10], elevated: [10.1, 12], highRisk: [12.1, 999] },
    F: { optimal: [2.5, 7], normal: [7.1, 8.5], borderline: [8.6, 10], elevated: [10.1, 12], highRisk: [12.1, 999] },
  },
  rbs: {
    M: { optimal: [3.5, 5.4], normal: [5.5, 6.0], borderline: [6.1, 6.9], elevated: [7.0, 7.9], highRisk: [8.0, 999] },
    F: { optimal: [3.5, 5.4], normal: [5.5, 6.0], borderline: [6.1, 6.9], elevated: [7.0, 7.9], highRisk: [8.0, 999] },
  },
  fvcL: {
    M: { optimal: [4.5, 999], normal: [3.5, 4.49], borderline: [2.5, 3.49], elevated: [1.5, 2.49], highRisk: [0, 1.49] },
    F: { optimal: [3.5, 999], normal: [2.5, 3.49], borderline: [1.5, 2.49], elevated: [0.5, 1.49], highRisk: [0, 0.49] },
  },
  fev1L: {
    M: { optimal: [3.5, 999], normal: [2.5, 3.49], borderline: [1.5, 2.49], elevated: [0.5, 1.49], highRisk: [0, 0.49] },
    F: { optimal: [2.5, 999], normal: [1.5, 2.49], borderline: [1, 1.49], elevated: [0.5, 0.99], highRisk: [0, 0.49] },
  },
  fev1FvcPct: {
    M: { optimal: [80, 100], normal: [75, 79.9], borderline: [70, 74.9], elevated: [60, 69.9], highRisk: [0, 59.9] },
    F: { optimal: [80, 100], normal: [75, 79.9], borderline: [70, 74.9], elevated: [60, 69.9], highRisk: [0, 59.9] },
  },
};

const dassThresholds: Record<string, Record<string, RiskBand>> = {
  dassDepression: { "Normal": "Optimal", "Mild": "Normal", "Moderate": "Borderline", "Severe": "Elevated", "Ext. Severe": "High Risk" },
  dassAnxiety: { "Normal": "Optimal", "Mild": "Normal", "Moderate": "Borderline", "Severe": "Elevated", "Ext. Severe": "High Risk" },
  dassStress: { "Normal": "Optimal", "Mild": "Normal", "Moderate": "Borderline", "Severe": "Elevated", "Ext. Severe": "High Risk" },
};

const urineThresholds: Record<string, Record<string, RiskBand>> = {
  urineProtein: { "Negative": "Optimal", "Trace": "Normal", "1+": "Borderline", "2+": "Elevated", "3+": "High Risk" },
  urineLeukocytes: { "Negative": "Optimal", "Trace": "Normal", "1+": "Borderline", "2+": "Elevated", "3+": "High Risk" },
  urineNitrite: { "Negative": "Optimal", "Positive": "Elevated" },
};

function getRiskBand(metricKey: string, value: number | string, gender: "M" | "F"): RiskBand {
  if (typeof value === "string") {
    if (dassThresholds[metricKey]) return dassThresholds[metricKey][value] || "Normal";
    if (urineThresholds[metricKey]) return urineThresholds[metricKey][value] || "Normal";
    return "Normal";
  }
  const t = thresholds[metricKey];
  if (!t) return "Normal";
  const bands = t[gender];
  if (bands.optimal && value >= bands.optimal[0] && value <= bands.optimal[1]) return "Optimal";
  if (bands.normal && value >= bands.normal[0] && value <= bands.normal[1]) return "Normal";
  if (bands.borderline && value >= bands.borderline[0] && value <= bands.borderline[1]) return "Borderline";
  if (bands.elevated && value >= bands.elevated[0] && value <= bands.elevated[1]) return "Elevated";
  if (bands.highRisk && value >= bands.highRisk[0] && value <= bands.highRisk[1]) return "High Risk";
  return "Normal";
}

function RiskBadge({ band }: { band: RiskBand }) {
  const cls = riskBgColors[band] || riskBgColors["Normal"];
  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${cls}`} data-testid={`badge-risk-${band.toLowerCase().replace(/\s/g, "-")}`}>
      {band}
    </span>
  );
}

function MetricCard({ label, value, unit, band }: { label: string; value: string | number; unit: string; band: RiskBand }) {
  return (
    <motion.div variants={fadeUp} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-xl p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs text-white/50">{label}</span>
        <RiskBadge band={band} />
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-white">{value}</span>
        <span className="text-xs text-white/40">{unit}</span>
      </div>
    </motion.div>
  );
}

function CompositeGauge({ score, size = 160 }: { score: number; size?: number }) {
  const radius = (size - 16) / 2;
  const circumference = Math.PI * radius;
  const pct = Math.min(Math.max(score / 100, 0), 1);
  const offset = circumference * (1 - pct);
  const color = score >= 85 ? "#22c55e" : score >= 70 ? "#3b82f6" : score >= 55 ? "#eab308" : score >= 40 ? "#f97316" : "#ef4444";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size / 2 + 24 }}>
      <svg width={size} height={size / 2 + 8} viewBox={`0 0 ${size} ${size / 2 + 8}`}>
        <path
          d={`M 8 ${size / 2} A ${radius} ${radius} 0 0 1 ${size - 8} ${size / 2}`}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d={`M 8 ${size / 2} A ${radius} ${radius} 0 0 1 ${size - 8} ${size / 2}`}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <div className="absolute bottom-0 text-center">
        <span className="text-3xl font-bold text-white">{score}</span>
        <p className="text-[10px] text-white/40">Composite</p>
      </div>
    </div>
  );
}

function PanelSection({ title, icon: Icon, children, color }: { title: string; icon: typeof Activity; children: React.ReactNode; color: string }) {
  return (
    <motion.div variants={fadeUp} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden">
      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.06]">
        <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
      </div>
      <div className="p-6">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {children}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function PartnersNabHPPPerformer() {
  usePageMeta({ title: "NAB HPP \u2014 My Health Dashboard", description: "Individual health dashboard for NAB High Performance Professionals program participants.", noIndex: true });
  const [selectedId, setSelectedId] = useState("P001");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const persona: PersonaProfile = useMemo(() => personas.find(p => p.id === selectedId) || personas[0], [selectedId]);

  const compositeScore = useMemo(() => {
    const keys = ["bmi", "bodyFatPct", "sbp", "spo2", "hemoglobin", "ldlC", "hdlC", "tg", "alt", "egfr", "rbs", "fev1FvcPct"] as const;
    const scores = keys.map(k => {
      const band = getRiskBand(k, persona[k as keyof PersonaProfile] as number, persona.gender);
      if (band === "Optimal") return 100;
      if (band === "Normal") return 80;
      if (band === "Borderline") return 60;
      if (band === "Elevated") return 40;
      return 20;
    });
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length * 10) / 10;
  }, [persona]);

  const ageDiff = persona.physicalAge - persona.age;

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <header className="relative z-10 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <img src={nabLogo} alt="NAB" className="h-8 w-auto" data-testid="img-nab-logo" />
            <div className="w-px h-6 bg-white/10" />
            <img src={evedaLogo} alt="Eveda HubX" className="h-6 w-auto brightness-0 invert" data-testid="img-eveda-logo" />
            <div className="w-px h-6 bg-white/10" />
            <img src={everperformLogo} alt="Everperform" className="h-5 w-auto brightness-0 invert" data-testid="img-everperform-logo" />
          </div>
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-2 text-sm text-white/80 hover:bg-white/[0.1] transition-colors"
              data-testid="button-persona-selector"
            >
              <User className="w-4 h-4 text-white/40" />
              <span>{persona.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-white/40" />
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 max-h-80 overflow-y-auto bg-[#121829] border border-white/[0.1] rounded-xl shadow-2xl z-50" data-testid="dropdown-persona-list">
                {personas.map(p => (
                  <button
                    key={p.id}
                    onClick={() => { setSelectedId(p.id); setDropdownOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between gap-2 hover:bg-white/[0.06] transition-colors ${p.id === selectedId ? "bg-white/[0.08] text-white" : "text-white/60"}`}
                    data-testid={`select-persona-${p.id}`}
                  >
                    <span>{p.name}</span>
                    <span className="text-[10px] text-white/30">{p.id}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div variants={fadeUp} className="lg:col-span-2 bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-2xl font-bold text-white shrink-0">
                {persona.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold text-white" data-testid="text-persona-name">{persona.name}</h1>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  <span className="text-sm text-white/50">{persona.gender === "M" ? "Male" : "Female"}</span>
                  <span className="text-sm text-white/50">Age {persona.age}</span>
                  <span className="text-sm text-white/50">{persona.height} cm</span>
                  <span className="text-sm text-white/50">{persona.weight} kg</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${profileRiskColors[persona.riskProfile] || "bg-white/10 text-white/60"}`} data-testid="badge-risk-profile">
                    {persona.riskProfile} Risk
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              <div className="text-center">
                <p className="text-xs text-white/40 mb-1">Physical Age</p>
                <p className="text-2xl font-bold text-white" data-testid="text-physical-age">{persona.physicalAge}</p>
                <p className={`text-xs mt-0.5 ${ageDiff > 0 ? "text-red-400" : ageDiff < 0 ? "text-green-400" : "text-white/40"}`}>
                  {ageDiff > 0 ? `+${ageDiff} yrs` : ageDiff < 0 ? `${ageDiff} yrs` : "On track"}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-white/40 mb-1">Chronological Age</p>
                <p className="text-2xl font-bold text-white" data-testid="text-chrono-age">{persona.age}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-white/40 mb-1">BMR</p>
                <p className="text-2xl font-bold text-white" data-testid="text-bmr">{persona.bmr}</p>
                <p className="text-xs text-white/40 mt-0.5">kcal/day</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-white/40 mb-1">Risk Score</p>
                <p className="text-2xl font-bold text-white" data-testid="text-risk-score">{persona.riskScore}</p>
                <p className="text-xs text-white/40 mt-0.5">/100</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 flex flex-col items-center justify-center">
            <CompositeGauge score={compositeScore} />
            <p className="text-sm text-white/50 mt-4">Health Composite Score</p>
            <p className="text-xs text-white/30 mt-1">Based on 12 key biomarkers</p>
          </motion.div>
        </motion.section>

        <PanelSection title="Body Composition" icon={User} color="bg-cyan-500/20">
          <MetricCard label={metricLabels.bmi} value={persona.bmi} unit={metricUnits.bmi} band={getRiskBand("bmi", persona.bmi, persona.gender)} />
          <MetricCard label={metricLabels.bodyFatPct} value={persona.bodyFatPct} unit={metricUnits.bodyFatPct} band={getRiskBand("bodyFatPct", persona.bodyFatPct, persona.gender)} />
          <MetricCard label={metricLabels.muscleRatePct} value={persona.muscleRatePct} unit={metricUnits.muscleRatePct} band={getRiskBand("muscleRatePct", persona.muscleRatePct, persona.gender)} />
          <MetricCard label={metricLabels.visceralFatPct} value={persona.visceralFatPct} unit={metricUnits.visceralFatPct} band={getRiskBand("visceralFatPct", persona.visceralFatPct, persona.gender)} />
          <MetricCard label={metricLabels.bodyWaterPct} value={persona.bodyWaterPct} unit={metricUnits.bodyWaterPct} band={getRiskBand("bodyWaterPct", persona.bodyWaterPct, persona.gender)} />
          <MetricCard label={metricLabels.boneMass} value={persona.boneMass} unit={metricUnits.boneMass} band={getRiskBand("boneMass", persona.boneMass, persona.gender)} />
          <MetricCard label={metricLabels.bodyScore} value={persona.bodyScore} unit={metricUnits.bodyScore} band={getRiskBand("bodyScore", persona.bodyScore, persona.gender)} />
        </PanelSection>

        <PanelSection title="Cardiovascular" icon={Heart} color="bg-red-500/20">
          <MetricCard label={metricLabels.sbp} value={persona.sbp} unit={metricUnits.sbp} band={getRiskBand("sbp", persona.sbp, persona.gender)} />
          <MetricCard label={metricLabels.dbp} value={persona.dbp} unit={metricUnits.dbp} band={getRiskBand("dbp", persona.dbp, persona.gender)} />
          <MetricCard label={metricLabels.pulseRate} value={persona.pulseRate} unit={metricUnits.pulseRate} band={getRiskBand("pulseRate", persona.pulseRate, persona.gender)} />
          <MetricCard label={metricLabels.spo2} value={persona.spo2} unit={metricUnits.spo2} band={getRiskBand("spo2", persona.spo2, persona.gender)} />
          <MetricCard label={metricLabels.hemoglobin} value={persona.hemoglobin} unit={metricUnits.hemoglobin} band={getRiskBand("hemoglobin", persona.hemoglobin, persona.gender)} />
        </PanelSection>

        <PanelSection title="Blood Lipids" icon={Droplets} color="bg-amber-500/20">
          <MetricCard label={metricLabels.chol} value={persona.chol} unit={metricUnits.chol} band={getRiskBand("chol", persona.chol, persona.gender)} />
          <MetricCard label={metricLabels.hdlC} value={persona.hdlC} unit={metricUnits.hdlC} band={getRiskBand("hdlC", persona.hdlC, persona.gender)} />
          <MetricCard label={metricLabels.ldlC} value={persona.ldlC} unit={metricUnits.ldlC} band={getRiskBand("ldlC", persona.ldlC, persona.gender)} />
          <MetricCard label={metricLabels.tg} value={persona.tg} unit={metricUnits.tg} band={getRiskBand("tg", persona.tg, persona.gender)} />
          <MetricCard label={metricLabels.cholHdlRatio} value={persona.cholHdlRatio} unit={metricUnits.cholHdlRatio} band={getRiskBand("cholHdlRatio", persona.cholHdlRatio, persona.gender)} />
        </PanelSection>

        <PanelSection title="Liver Function" icon={FlaskConical} color="bg-violet-500/20">
          <MetricCard label={metricLabels.ast} value={persona.ast} unit={metricUnits.ast} band={getRiskBand("ast", persona.ast, persona.gender)} />
          <MetricCard label={metricLabels.alt} value={persona.alt} unit={metricUnits.alt} band={getRiskBand("alt", persona.alt, persona.gender)} />
          <MetricCard label={metricLabels.ggt} value={persona.ggt} unit={metricUnits.ggt} band={getRiskBand("ggt", persona.ggt, persona.gender)} />
          <MetricCard label={metricLabels.alp} value={persona.alp} unit={metricUnits.alp} band={getRiskBand("alp", persona.alp, persona.gender)} />
          <MetricCard label={metricLabels.albumin} value={persona.albumin} unit={metricUnits.albumin} band={getRiskBand("albumin", persona.albumin, persona.gender)} />
        </PanelSection>

        <PanelSection title="Kidney Function" icon={Beaker} color="bg-emerald-500/20">
          <MetricCard label={metricLabels.creatinine} value={persona.creatinine} unit={metricUnits.creatinine} band={getRiskBand("creatinine", persona.creatinine, persona.gender)} />
          <MetricCard label={metricLabels.egfr} value={persona.egfr} unit={metricUnits.egfr} band={getRiskBand("egfr", persona.egfr, persona.gender)} />
          <MetricCard label={metricLabels.uricAcid} value={persona.uricAcid} unit={metricUnits.uricAcid} band={getRiskBand("uricAcid", persona.uricAcid, persona.gender)} />
          <MetricCard label={metricLabels.urea} value={persona.urea} unit={metricUnits.urea} band={getRiskBand("urea", persona.urea, persona.gender)} />
          <MetricCard label="Random Blood Sugar" value={persona.rbs} unit={metricUnits.rbs} band={getRiskBand("rbs", persona.rbs, persona.gender)} />
        </PanelSection>

        <PanelSection title="Respiratory" icon={Wind} color="bg-teal-500/20">
          <MetricCard label={metricLabels.fvcL} value={persona.fvcL} unit={metricUnits.fvcL} band={getRiskBand("fvcL", persona.fvcL, persona.gender)} />
          <MetricCard label={metricLabels.fev1L} value={persona.fev1L} unit={metricUnits.fev1L} band={getRiskBand("fev1L", persona.fev1L, persona.gender)} />
          <MetricCard label={metricLabels.fev1FvcPct} value={persona.fev1FvcPct} unit={metricUnits.fev1FvcPct} band={getRiskBand("fev1FvcPct", persona.fev1FvcPct, persona.gender)} />
        </PanelSection>

        <PanelSection title="Mental Health (DASS-21)" icon={Brain} color="bg-purple-500/20">
          <MetricCard label={metricLabels.dassDepression} value={persona.dassDepression} unit="" band={getRiskBand("dassDepression", persona.dassDepression, persona.gender)} />
          <MetricCard label={metricLabels.dassAnxiety} value={persona.dassAnxiety} unit="" band={getRiskBand("dassAnxiety", persona.dassAnxiety, persona.gender)} />
          <MetricCard label={metricLabels.dassStress} value={persona.dassStress} unit="" band={getRiskBand("dassStress", persona.dassStress, persona.gender)} />
        </PanelSection>

        <PanelSection title="Urine Analysis" icon={Activity} color="bg-sky-500/20">
          <MetricCard label="Urine Protein" value={persona.urineProtein} unit="" band={getRiskBand("urineProtein", persona.urineProtein, persona.gender)} />
          <MetricCard label="Urine Leukocytes" value={persona.urineLeukocytes} unit="" band={getRiskBand("urineLeukocytes", persona.urineLeukocytes, persona.gender)} />
          <MetricCard label="Urine Nitrite" value={persona.urineNitrite} unit="" band={getRiskBand("urineNitrite", persona.urineNitrite, persona.gender)} />
        </PanelSection>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex items-center justify-center gap-3 py-8 opacity-40">
          <img src={nabLogo} alt="NAB" className="h-6 w-auto" />
          <span className="text-xs text-white/30">x</span>
          <img src={evedaLogo} alt="Eveda" className="h-5 w-auto brightness-0 invert" />
          <span className="text-xs text-white/30">x</span>
          <img src={everperformLogo} alt="Everperform" className="h-4 w-auto brightness-0 invert" />
        </motion.div>
      </main>

      {dropdownOpen && <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} data-testid="overlay-close-dropdown" />}
    </div>
  );
}