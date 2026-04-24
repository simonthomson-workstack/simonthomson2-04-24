"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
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
  Moon,
  Zap,
  Target,
  Calendar,
  Shield,
  Eye,
  EyeOff,
  TrendingUp,
  Flame,
  Footprints,
  AlertTriangle,
  CheckCircle2,
  Trophy,
  Star,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  personas,
  riskBgColors,
  profileRiskColors,
  metricLabels,
  metricUnits,
  type PersonaProfile,
  type RiskBand,
  getWhgRole,
  getWhgPractice,
} from "@/data/whg-eveda-data";

const whgLogo = "/assets/whg-lockup.png";
const evedaLogo = "/assets/Eveda_Logo_-_Blue_&_Trans_1774342674428.png";
const everperformLogo = "/assets/Everperform_Logo_White_&_Trans_1774342713551.png";
const jamesSmithPhoto = "/assets/james_smith_profile.png";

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

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function hashStr(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) hash = ((hash << 5) + hash) + str.charCodeAt(i);
  return Math.abs(hash);
}

function generateMindData(p: PersonaProfile) {
  const rng = seededRandom(hashStr(p.id + p.name));
  const riskFactor = p.riskScore / 100;
  const dassMap: Record<string, number> = { "Normal": 0, "Mild": 0.15, "Moderate": 0.35, "Severe": 0.6, "Ext. Severe": 0.85 };
  const dassAvg = ((dassMap[p.dassDepression] || 0) + (dassMap[p.dassAnxiety] || 0) + (dassMap[p.dassStress] || 0)) / 3;
  const base = 100 - (riskFactor * 30) - (dassAvg * 40);
  const jitter = (v: number) => Math.round(Math.max(20, Math.min(98, v + (rng() - 0.5) * 16)));
  return {
    wellbeing: jitter(base - 2),
    psychosocialSafety: jitter(base + 5),
    engagement: jitter(base + 3),
    stressLevel: Math.round(Math.max(5, Math.min(95, (riskFactor * 25 + dassAvg * 50 + rng() * 15)))),
    workLifeBalance: jitter(base - 1),
    resilience: jitter(base + 2),
  };
}

function generateDeviceData(p: PersonaProfile) {
  const rng = seededRandom(hashStr(p.id + "device"));
  const ageFactor = Math.min(p.age / 70, 1);
  const fitFactor = 1 - (p.riskScore / 100) * 0.3;
  return {
    oura: {
      sleepScore: Math.round(60 + fitFactor * 30 + rng() * 10 - ageFactor * 5),
      readiness: Math.round(55 + fitFactor * 35 + rng() * 10 - ageFactor * 5),
      hrv: Math.round(25 + (1 - ageFactor) * 50 + fitFactor * 20 + rng() * 15),
      sleepDuration: +(6.5 + rng() * 2).toFixed(1),
    },
    apple: {
      moveRing: Math.round(65 + fitFactor * 25 + rng() * 10),
      exerciseRing: Math.round(60 + fitFactor * 30 + rng() * 10),
      standRing: Math.round(70 + rng() * 25),
      restingHR: Math.round(55 + ageFactor * 15 + (1 - fitFactor) * 10 + rng() * 8),
      vo2Max: +(30 + (1 - ageFactor) * 20 + fitFactor * 10 + rng() * 5).toFixed(1),
      steps: Math.round(5000 + fitFactor * 7000 + rng() * 3000),
    },
  };
}

function generateTrendData(p: PersonaProfile) {
  const rng = seededRandom(hashStr(p.id + "trend"));
  const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
  return months.map((m, i) => {
    const progress = i / 5;
    const improving = p.riskScore < 25;
    const drift = improving ? progress * 8 : -progress * 4;
    return {
      month: m,
      bmi: +(p.bmi + (rng() - 0.5) * 1.5 - drift * 0.05).toFixed(1),
      sbp: Math.round(p.sbp + (rng() - 0.5) * 10 - drift * 0.8),
      ldlC: +(p.ldlC + (rng() - 0.5) * 0.6 - drift * 0.03).toFixed(2),
      wellbeing: Math.round(Math.max(30, Math.min(98, 70 + drift * 2 + (rng() - 0.5) * 12))),
      sleepScore: Math.round(Math.max(40, Math.min(98, 72 + drift * 1.5 + (rng() - 0.5) * 10))),
    };
  });
}

function generateGoals(p: PersonaProfile) {
  const rng = seededRandom(hashStr(p.id + "goals"));
  const goals = [];
  if (p.bmi > 24) goals.push({ label: `Reduce BMI to ${Math.max(22, Math.round(p.bmi - 2))}`, progress: Math.round(30 + rng() * 50), color: "from-cyan-500 to-blue-500" });
  if (p.riskScore > 15) goals.push({ label: "Improve overall health score to 85+", progress: Math.round(20 + rng() * 40), color: "from-emerald-500 to-green-500" });
  goals.push({ label: "Achieve 8hrs average sleep", progress: Math.round(40 + rng() * 45), color: "from-violet-500 to-purple-500" });
  goals.push({ label: "Complete 3 nutrition consultations", progress: Math.round(rng() * 100), color: "from-amber-500 to-orange-500" });
  if (p.ldlC > 3) goals.push({ label: "Lower LDL cholesterol below 3 mmol/L", progress: Math.round(15 + rng() * 55), color: "from-red-500 to-pink-500" });
  return goals.slice(0, 4);
}

function BodyIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="4.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 9.5h8M12 9.5v5M12 14.5l-3 6M12 14.5l3 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.5 12.5l2-3M17.5 12.5l-2-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9 10c-1 .5-2.5 1.5-2.5 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      <path d="M15 10c1 .5 2.5 1.5 2.5 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

function MindIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2C8 2 5 5.5 5 9c0 2 .8 3.8 2 5l.5 1v2.5a1.5 1.5 0 001.5 1.5h6a1.5 1.5 0 001.5-1.5V15l.5-1c1.2-1.2 2-3 2-5 0-3.5-3-7-7-7z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9.5 19v1.5a1.5 1.5 0 001.5 1.5h2a1.5 1.5 0 001.5-1.5V19" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 6v4M10 8h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      <path d="M8.5 11c.5.8 1.5 1.5 3.5 1.5s3-.7 3.5-1.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

function OuraRingIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="5" r="1" fill="currentColor" />
      <circle cx="12" cy="19" r="1" fill="currentColor" />
      <circle cx="5" cy="12" r="1" fill="currentColor" />
      <circle cx="19" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

function AppleWatchIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="5" y="3" width="14" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <rect x="7.5" y="6" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1" />
      <path d="M9 2V4M15 2V4M9 20V22M15 20V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="10.5" r="3" stroke="currentColor" strokeWidth="0.8" />
      <path d="M12 8.5V10.5L13.5 11.5" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

function Sparkline({ data, color, height = 32, width = 120 }: { data: number[]; color: string; height?: number; width?: number }) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padding = 2;
  const points = data.map((v, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((v - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });
  const linePath = `M ${points.join(" L ")}`;
  const areaPath = `${linePath} L ${width - padding},${height - padding} L ${padding},${height - padding} Z`;
  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={`spark-fill-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#spark-fill-${color.replace("#", "")})`} />
      <path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={parseFloat(points[points.length - 1].split(",")[0])} cy={parseFloat(points[points.length - 1].split(",")[1])} r="3" fill={color} />
    </svg>
  );
}

function generateWeeklyGoalData(p: PersonaProfile) {
  const rng = seededRandom(hashStr(p.id + "weekly"));
  const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];
  return {
    bmiWeekly: weeks.map((_, i) => +(p.bmi - (i * 0.15) + (rng() - 0.5) * 0.3).toFixed(1)),
    sleepWeekly: weeks.map((_, i) => +(6.5 + i * 0.12 + rng() * 0.8).toFixed(1)),
    stepsWeekly: weeks.map((_, i) => Math.round(6000 + i * 400 + (rng() - 0.3) * 1500)),
    nutritionWeekly: weeks.map((_, i) => Math.min(3, Math.round(i * 0.4 + rng() * 0.5))),
    ldlWeekly: weeks.map((_, i) => +(p.ldlC - (i * 0.04) + (rng() - 0.5) * 0.15).toFixed(2)),
    wellbeingWeekly: weeks.map((_, i) => Math.round(Math.min(98, 65 + i * 2.5 + (rng() - 0.3) * 8))),
  };
}

function getMindRiskSignals(mind: { wellbeing: number; psychosocialSafety: number; engagement: number; stressLevel: number; workLifeBalance: number; resilience: number }) {
  const signals: { factor: string; score: number; isRisk: boolean }[] = [
    { factor: "Wellbeing", score: mind.wellbeing, isRisk: mind.wellbeing < 65 },
    { factor: "Psychosocial Safety", score: mind.psychosocialSafety, isRisk: mind.psychosocialSafety < 65 },
    { factor: "Engagement", score: mind.engagement, isRisk: mind.engagement < 65 },
    { factor: "Stress Level", score: mind.stressLevel, isRisk: mind.stressLevel > 65 },
    { factor: "Work-Life Balance", score: mind.workLifeBalance, isRisk: mind.workLifeBalance < 65 },
    { factor: "Resilience", score: mind.resilience, isRisk: mind.resilience < 65 },
  ];
  return signals;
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

function CompositeGauge({ score, label, size = 140 }: { score: number; label: string; size?: number }) {
  const radius = (size - 16) / 2;
  const circumference = Math.PI * radius;
  const pct = Math.min(Math.max(score / 100, 0), 1);
  const offset = circumference * (1 - pct);
  const color = score >= 85 ? "#22c55e" : score >= 70 ? "#3b82f6" : score >= 55 ? "#eab308" : score >= 40 ? "#f97316" : "#ef4444";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size / 2 + 24 }}>
      <svg width={size} height={size / 2 + 8} viewBox={`0 0 ${size} ${size / 2 + 8}`}>
        <path d={`M 8 ${size / 2} A ${radius} ${radius} 0 0 1 ${size - 8} ${size / 2}`} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" strokeLinecap="round" />
        <path d={`M 8 ${size / 2} A ${radius} ${radius} 0 0 1 ${size - 8} ${size / 2}`} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} style={{ transition: "stroke-dashoffset 1s ease" }} />
      </svg>
      <div className="absolute bottom-0 text-center">
        <span className="text-2xl font-bold text-white">{score}</span>
        <p className="text-[10px] text-white/40">{label}</p>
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

function MindScoreCard({ label, value, icon: Icon, color }: { label: string; value: number; icon: typeof Brain; color: string }) {
  const barColor = value >= 80 ? "bg-green-500" : value >= 60 ? "bg-blue-500" : value >= 40 ? "bg-yellow-500" : "bg-red-500";
  return (
    <motion.div variants={fadeUp} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-7 h-7 rounded-lg ${color} flex items-center justify-center`}>
          <Icon className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-xs text-white/50">{label}</span>
      </div>
      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-2xl font-bold text-white">{value}</span>
        <span className="text-xs text-white/40">/100</span>
      </div>
      <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
        <div className={`h-full ${barColor} rounded-full transition-all duration-700`} style={{ width: `${value}%` }} />
      </div>
    </motion.div>
  );
}

function CircleRing({ pct, color, size = 44, strokeWidth = 4 }: { pct: number; color: string; size?: number; strokeWidth?: number }) {
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.min(pct / 100, 1));
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} style={{ transition: "stroke-dashoffset 0.8s ease" }} />
    </svg>
  );
}

const chartTooltipStyle = { backgroundColor: "rgba(10,14,23,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px", color: "#fff" };

const appointments = [
  { type: "GP Consultation", provider: "Dr Sarah Mitchell", time: "Mon 7 Apr, 9:30am", available: true, color: "bg-emerald-500/20 text-emerald-400" },
  { type: "Nutritionist", provider: "Emily Watson, APD", time: "Wed 9 Apr, 2:00pm", available: true, color: "bg-cyan-500/20 text-cyan-400" },
  { type: "Exercise Physiologist", provider: "Mark Chen, AEP", time: "Fri 11 Apr, 11:00am", available: true, color: "bg-violet-500/20 text-violet-400" },
  { type: "Psychologist", provider: "Dr James Park", time: "Thu 17 Apr, 3:30pm", available: false, color: "bg-amber-500/20 text-amber-400" },
];

export default function PartnersWhgEvedaPerformer() {
  const [selectedId, setSelectedId] = useState("P001");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [privacySettings, setPrivacySettings] = useState({ whg: true, coach: true, alliedHealth: true });

  const persona: PersonaProfile = useMemo(() => personas.find(p => p.id === selectedId) || personas[0], [selectedId]);
  const mind = useMemo(() => generateMindData(persona), [persona]);
  const device = useMemo(() => generateDeviceData(persona), [persona]);
  const trends = useMemo(() => generateTrendData(persona), [persona]);
  const goals = useMemo(() => generateGoals(persona), [persona]);

  const weeklyGoalData = useMemo(() => generateWeeklyGoalData(persona), [persona]);
  const mindRiskSignals = useMemo(() => getMindRiskSignals(mind), [mind]);
  const riskSignalCount = useMemo(() => mindRiskSignals.filter(s => s.isRisk).length, [mindRiskSignals]);

  const bodyScore = useMemo(() => {
    const keys = ["bmi", "bodyFatPct", "sbp", "spo2", "hemoglobin", "ldlC", "hdlC", "tg", "alt", "egfr", "rbs", "fev1FvcPct"] as const;
    const scores = keys.map(k => {
      const band = getRiskBand(k, persona[k as keyof PersonaProfile] as number, persona.gender);
      if (band === "Optimal") return 100;
      if (band === "Normal") return 80;
      if (band === "Borderline") return 60;
      if (band === "Elevated") return 40;
      return 20;
    });
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  }, [persona]);

  const mindScore = useMemo(() => Math.round((mind.wellbeing + mind.psychosocialSafety + mind.engagement + (100 - mind.stressLevel) + mind.workLifeBalance) / 5), [mind]);
  const combinedScore = useMemo(() => Math.round(bodyScore * 0.5 + mindScore * 0.5), [bodyScore, mindScore]);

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
            <img src={whgLogo} alt="Wilson Hammond Group" className="h-11 w-auto" data-testid="img-whg-logo" />
            <div className="w-px h-8 bg-white/10" />
            <img src={evedaLogo} alt="Eveda HubX" className="h-12 w-auto" data-testid="img-eveda-logo" />
            <div className="w-px h-8 bg-white/10" />
            <img src={everperformLogo} alt="Everperform" className="h-7 w-auto" data-testid="img-everperform-logo" />
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1 mr-3">
              <Link href="/partners/whg/eveda-X-everperform/">
                <span className="text-xs text-white/40 hover:text-white/70 cursor-pointer transition-colors px-2 py-1" data-testid="nav-back-hpp">← Overview</span>
              </Link>
              <Link href="/partners/whg/eveda-X-everperform/performer/">
                <span className="text-xs font-medium text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 px-3 py-1.5 rounded-lg cursor-pointer" data-testid="nav-performer">Performer</span>
              </Link>
              <Link href="/partners/whg/eveda-X-everperform/coach/">
                <span className="text-xs text-white/50 hover:text-cyan-300 hover:bg-cyan-500/10 px-3 py-1.5 rounded-lg cursor-pointer transition-colors" data-testid="nav-coach">Coach</span>
              </Link>
              <Link href="/partners/whg/eveda-X-everperform/events/">
                <span className="text-xs text-white/50 hover:text-cyan-300 hover:bg-cyan-500/10 px-3 py-1.5 rounded-lg cursor-pointer transition-colors" data-testid="nav-events">Events</span>
              </Link>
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
                    <div className="flex flex-col min-w-0">
                      <span className="truncate">{p.name}</span>
                      {getWhgRole(p.id) && (
                        <span className="text-[10px] text-white/40 truncate">{getWhgRole(p.id)}{getWhgPractice(p.id) ? ` · ${getWhgPractice(p.id)}` : ""}</span>
                      )}
                    </div>
                    <span className="text-[10px] text-white/30 shrink-0">{p.id}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <motion.div variants={fadeUp} className="lg:col-span-2 bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative shrink-0">
                {persona.id === "P001" ? (
                  <img src={jamesSmithPhoto} alt={persona.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-cyan-500/30" data-testid="img-profile-photo" />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-2xl font-bold text-white">
                    {persona.name.split(" ").map(n => n[0]).join("")}
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-[#0a0e17] flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold text-white" data-testid="text-persona-name">Welcome back, {persona.name}</h1>
                {getWhgRole(persona.id) && (
                  <p className="text-sm text-cyan-300/80 mt-0.5" data-testid="text-persona-role">
                    {getWhgRole(persona.id)}{getWhgPractice(persona.id) ? ` · ${getWhgPractice(persona.id)}` : ""}
                  </p>
                )}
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

          <motion.div variants={fadeUp} className="lg:col-span-2 bg-gradient-to-br from-cyan-500/[0.08] via-violet-500/[0.06] to-emerald-500/[0.08] backdrop-blur-xl border border-white/[0.1] rounded-2xl p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-28 h-28 bg-violet-500/5 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center mb-3">
                    <Activity className="w-7 h-7 text-cyan-400" />
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <div className="relative inline-flex items-center justify-center">
                      <CircleRing pct={bodyScore} color={bodyScore >= 80 ? "#22c55e" : bodyScore >= 60 ? "#3b82f6" : "#eab308"} size={88} strokeWidth={6} />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-white">{bodyScore}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-white mt-2">Body</p>
                  <p className="text-[10px] text-white/40 mt-0.5">Physical Health</p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <p className="text-[10px] text-white/30 uppercase tracking-widest mb-3">Combined</p>
                  <div className="flex-1 flex items-center justify-center">
                    <div className="relative inline-flex items-center justify-center">
                      <CircleRing pct={combinedScore} color={combinedScore >= 80 ? "#22c55e" : combinedScore >= 60 ? "#3b82f6" : "#eab308"} size={110} strokeWidth={8} />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-bold bg-gradient-to-br from-cyan-300 to-violet-300 bg-clip-text text-transparent" data-testid="text-combined-score">{combinedScore}</span>
                        <span className="text-[10px] text-white/40">/ 100</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-white mt-2">Overall</p>
                  <p className="text-[10px] text-white/40 mt-0.5">Wellbeing Score</p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/20 flex items-center justify-center mb-3">
                    <Brain className="w-7 h-7 text-violet-400" />
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <div className="relative inline-flex items-center justify-center">
                      <CircleRing pct={mindScore} color={mindScore >= 80 ? "#22c55e" : mindScore >= 60 ? "#3b82f6" : "#eab308"} size={88} strokeWidth={6} />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-white">{mindScore}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-white mt-2">Mind</p>
                  <p className="text-[10px] text-white/40 mt-0.5">Mental Wellbeing</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-gradient-to-br from-purple-500/[0.08] to-indigo-500/[0.08] backdrop-blur-xl border border-purple-500/20 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-white/[0.06]">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center"><Brain className="w-5 h-5 text-purple-400" /></div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white">Mind — Everperform Wellbeing</h3>
              <p className="text-xs text-white/40 mt-0.5">Powered by Everperform</p>
            </div>
            <div className="flex items-center gap-3">
              {riskSignalCount > 0 ? (
                <div className="flex items-center gap-2 bg-red-500/15 border border-red-500/30 rounded-lg px-3 py-1.5" data-testid="badge-risk-signals">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  <span className="text-sm font-semibold text-red-400">{riskSignalCount} Risk Signal{riskSignalCount !== 1 ? "s" : ""}</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 bg-green-500/15 border border-green-500/30 rounded-lg px-3 py-1.5" data-testid="badge-no-risk-signals">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span className="text-sm font-semibold text-green-400">All Clear</span>
                </div>
              )}
              <div className="text-center bg-white/[0.06] rounded-xl px-4 py-2">
                <span className="text-2xl font-bold text-white">{mindScore}</span>
                <p className="text-[10px] text-white/40">Mind Score</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {mindRiskSignals.map(signal => {
                const iconMap: Record<string, typeof Brain> = { "Wellbeing": Heart, "Psychosocial Safety": Shield, "Engagement": Zap, "Stress Level": Activity, "Work-Life Balance": Moon, "Resilience": TrendingUp };
                const colorMap: Record<string, string> = { "Wellbeing": "bg-pink-500/20", "Psychosocial Safety": "bg-blue-500/20", "Engagement": "bg-amber-500/20", "Stress Level": "bg-red-500/20", "Work-Life Balance": "bg-indigo-500/20", "Resilience": "bg-emerald-500/20" };
                const Icon = iconMap[signal.factor] || Brain;
                const bgColor = colorMap[signal.factor] || "bg-purple-500/20";
                const displayValue = signal.factor === "Stress Level" ? signal.score : signal.score;
                const barColor = signal.isRisk ? "bg-red-500" : signal.score >= 80 ? "bg-green-500" : signal.score >= 60 ? "bg-blue-500" : "bg-yellow-500";
                return (
                  <motion.div key={signal.factor} variants={fadeUp} className={`backdrop-blur-xl border rounded-xl p-4 ${signal.isRisk ? "bg-red-500/[0.06] border-red-500/20" : "bg-white/[0.04] border-white/[0.08]"}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className={`w-7 h-7 rounded-lg ${bgColor} flex items-center justify-center`}>
                        <Icon className="w-3.5 h-3.5 text-white" />
                      </div>
                      <span className="text-xs text-white/50">{signal.factor}</span>
                      {signal.isRisk && <AlertTriangle className="w-3 h-3 text-red-400 ml-auto" />}
                    </div>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className={`text-2xl font-bold ${signal.isRisk ? "text-red-400" : "text-white"}`}>{displayValue}</span>
                      <span className="text-xs text-white/40">/100</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className={`h-full ${barColor} rounded-full transition-all duration-700`} style={{ width: `${signal.factor === "Stress Level" ? 100 - displayValue : displayValue}%` }} />
                    </div>
                    {signal.isRisk && (
                      <p className="text-[10px] text-red-400/70 mt-2">Below threshold (&lt;65)</p>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-violet-500/[0.08] to-purple-500/[0.04] backdrop-blur-xl border border-violet-500/20 rounded-2xl overflow-hidden flex flex-col">
            <div className="flex items-center gap-3 px-6 py-5 border-b border-white/[0.06]">
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center"><OuraRingIcon className="w-8 h-8 text-violet-400" /></div>
              <div>
                <h3 className="text-lg font-bold text-white">Oura Ring</h3>
                <p className="text-xs text-white/40">Sleep & Recovery</p>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center justify-center gap-8 mb-6 flex-1">
                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center">
                    <CircleRing pct={device.oura.sleepScore} color="#8b5cf6" size={80} strokeWidth={6} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-xl font-bold text-white" data-testid="text-oura-sleep">{device.oura.sleepScore}</span>
                    </div>
                  </div>
                  <p className="text-xs text-white/50 mt-2 font-medium">Sleep Score</p>
                </div>
                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center">
                    <CircleRing pct={device.oura.readiness} color="#06b6d4" size={80} strokeWidth={6} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-xl font-bold text-white" data-testid="text-oura-readiness">{device.oura.readiness}</span>
                    </div>
                  </div>
                  <p className="text-xs text-white/50 mt-2 font-medium">Readiness</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-violet-300" data-testid="text-oura-hrv">{device.oura.hrv}</p>
                  <p className="text-[10px] text-white/50 mt-1">HRV (ms)</p>
                </div>
                <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-cyan-300">{device.oura.sleepDuration}</p>
                  <p className="text-[10px] text-white/50 mt-1">Avg Sleep (hrs)</p>
                </div>
                <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-violet-200">92</p>
                  <p className="text-[10px] text-white/50 mt-1">Deep Sleep %</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500/[0.08] to-emerald-500/[0.04] backdrop-blur-xl border border-green-500/20 rounded-2xl overflow-hidden flex flex-col">
            <div className="flex items-center gap-3 px-6 py-5 border-b border-white/[0.06]">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center"><AppleWatchIcon className="w-8 h-8 text-green-400" /></div>
              <div>
                <h3 className="text-lg font-bold text-white">Apple Watch</h3>
                <p className="text-xs text-white/40">Activity & Fitness</p>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center justify-center gap-8 mb-6 flex-1">
                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center" style={{ width: 80, height: 80 }}>
                    <div className="absolute inset-0 flex items-center justify-center"><CircleRing pct={device.apple.moveRing} color="#ef4444" size={80} strokeWidth={6} /></div>
                    <div className="absolute inset-0 flex items-center justify-center"><CircleRing pct={device.apple.exerciseRing} color="#22c55e" size={62} strokeWidth={6} /></div>
                    <div className="absolute inset-0 flex items-center justify-center"><CircleRing pct={device.apple.standRing} color="#06b6d4" size={44} strokeWidth={6} /></div>
                  </div>
                  <p className="text-xs text-white/50 mt-2 font-medium">Activity Rings</p>
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0" />
                    <span className="text-xs text-white/60 w-14">Move</span>
                    <span className="text-sm font-bold text-white">{device.apple.moveRing}%</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0" />
                    <span className="text-xs text-white/60 w-14">Exercise</span>
                    <span className="text-sm font-bold text-white">{device.apple.exerciseRing}%</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-500 shrink-0" />
                    <span className="text-xs text-white/60 w-14">Stand</span>
                    <span className="text-sm font-bold text-white">{device.apple.standRing}%</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-green-300" data-testid="text-apple-rhr">{device.apple.restingHR}</p>
                  <p className="text-[10px] text-white/50 mt-1">Resting HR</p>
                </div>
                <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-emerald-300" data-testid="text-apple-vo2">{device.apple.vo2Max}</p>
                  <p className="text-[10px] text-white/50 mt-1">VO₂ Max</p>
                </div>
                <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-white" data-testid="text-apple-steps">{device.apple.steps.toLocaleString()}</p>
                  <p className="text-[10px] text-white/50 mt-1">Avg Steps</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.06]">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center"><TrendingUp className="w-4 h-4 text-white" /></div>
            <h3 className="text-base font-semibold text-white">6-Month Trends</h3>
            <span className="text-[10px] text-white/30 ml-auto">Oct 2025 — Mar 2026</span>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-white/50 mb-3">BMI & Systolic BP</p>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={trends}>
                  <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis hide domain={["auto", "auto"]} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Line type="monotone" dataKey="bmi" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3, fill: "#06b6d4" }} name="BMI" />
                  <Line type="monotone" dataKey="sbp" stroke="#ef4444" strokeWidth={2} dot={{ r: 3, fill: "#ef4444" }} name="SBP" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div>
              <p className="text-xs text-white/50 mb-3">Wellbeing & Sleep Score</p>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={trends}>
                  <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Area type="monotone" dataKey="wellbeing" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} strokeWidth={2} name="Wellbeing" />
                  <Area type="monotone" dataKey="sleepScore" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.1} strokeWidth={2} name="Sleep" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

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

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-gradient-to-br from-amber-500/[0.06] to-emerald-500/[0.06] backdrop-blur-xl border border-amber-500/20 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-white/[0.06]">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center"><Target className="w-5 h-5 text-amber-400" /></div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white">Personal Goals & Progress</h3>
              <p className="text-xs text-white/40 mt-0.5">8-week tracking · Keep pushing, you're making great progress!</p>
            </div>
            <div className="flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 rounded-lg px-3 py-1.5">
              <Trophy className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-semibold text-emerald-400">{goals.filter(g => g.progress >= 75).length}/{goals.length} On Track</span>
            </div>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {goals.map((g, i) => {
              const sparklineColors = ["#06b6d4", "#22c55e", "#8b5cf6", "#f59e0b", "#ef4444"];
              const sparkColor = sparklineColors[i % sparklineColors.length];
              const weeklyDataSets = [weeklyGoalData.bmiWeekly, weeklyGoalData.sleepWeekly, weeklyGoalData.wellbeingWeekly, weeklyGoalData.nutritionWeekly, weeklyGoalData.ldlWeekly];
              const sparkData = weeklyDataSets[i % weeklyDataSets.length];
              const isOnTrack = g.progress >= 75;
              const isStruggling = g.progress < 40;
              return (
                <motion.div key={i} variants={fadeUp} className={`border rounded-xl p-5 transition-all ${isOnTrack ? "bg-emerald-500/[0.04] border-emerald-500/20" : isStruggling ? "bg-amber-500/[0.04] border-amber-500/20" : "bg-white/[0.03] border-white/[0.06]"}`} data-testid={`card-goal-${i}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {isOnTrack ? (
                          <Star className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4 text-amber-400 shrink-0" />
                        )}
                        <span className="text-sm font-semibold text-white truncate">{g.label}</span>
                      </div>
                      <p className="text-xs text-white/40 ml-6">
                        {isOnTrack ? "Excellent progress — keep it up!" : isStruggling ? "Let's pick up the pace — you've got this!" : "Making steady progress"}
                      </p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <span className={`text-2xl font-bold ${isOnTrack ? "text-emerald-400" : isStruggling ? "text-amber-400" : "text-white"}`}>{g.progress}%</span>
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-4 mb-3">
                    <Sparkline data={sparkData} color={sparkColor} width={160} height={36} />
                    <div className="text-[10px] text-white/30 shrink-0">8 weeks</div>
                  </div>
                  <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${g.color} rounded-full transition-all duration-1000`} style={{ width: `${g.progress}%` }} />
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="px-6 pb-5">
            <div className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
              <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-white/80">Your dedication is paying off. Consistency is the key to lasting results.</p>
                <p className="text-xs text-white/40 mt-1">Next check-in with your coach: Monday</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.06]">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center"><Calendar className="w-4 h-4 text-white" /></div>
            <h3 className="text-base font-semibold text-white">Upcoming Appointments</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {appointments.map((appt, i) => (
              <motion.div key={i} variants={fadeUp} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 flex items-start gap-4" data-testid={`card-appointment-${i}`}>
                <div className={`w-10 h-10 rounded-xl ${appt.color} flex items-center justify-center shrink-0`}>
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white">{appt.type}</p>
                  <p className="text-xs text-white/50 mt-0.5">{appt.provider}</p>
                  <p className="text-xs text-white/40 mt-1">{appt.time}</p>
                </div>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${appt.available ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-white/10 text-white/40 border border-white/10"}`}>
                  {appt.available ? "Confirmed" : "Waitlist"}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.06]">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center"><Shield className="w-4 h-4 text-white" /></div>
            <h3 className="text-base font-semibold text-white">Privacy Controls</h3>
            <span className="text-[10px] text-white/30 ml-auto">You control who sees your data</span>
          </div>
          <div className="p-6 space-y-4">
            {[
              { key: "whg" as const, label: "WHG (Employer)", desc: "Aggregate, de-identified data only — no individual results shared", icon: Shield },
              { key: "coach" as const, label: "Your Coach", desc: "Wellbeing trends, readiness scores, and goal progress", icon: User },
              { key: "alliedHealth" as const, label: "Allied Health Team", desc: "Full clinical data shared with GP, nutritionist, and exercise physiologist", icon: Heart },
            ].map(item => (
              <div key={item.key} className="flex items-center gap-4 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4" data-testid={`toggle-privacy-${item.key}`}>
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-white/60" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white">{item.label}</p>
                  <p className="text-xs text-white/40 mt-0.5">{item.desc}</p>
                </div>
                <button
                  onClick={() => setPrivacySettings(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                  className={`relative w-12 h-6 rounded-full transition-colors ${privacySettings[item.key] ? "bg-emerald-500" : "bg-white/10"}`}
                  data-testid={`button-toggle-${item.key}`}
                >
                  <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform ${privacySettings[item.key] ? "translate-x-6" : "translate-x-0.5"}`} />
                  <span className="sr-only">{privacySettings[item.key] ? "Enabled" : "Disabled"}</span>
                </button>
                <span className="text-xs text-white/50 w-6">
                  {privacySettings[item.key] ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-white/30" />}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex items-center justify-center gap-3 py-8 opacity-40">
          <img src={whgLogo} alt="Wilson Hammond Group" className="h-6 w-auto" />
          <span className="text-xs text-white/30">×</span>
          <img src={evedaLogo} alt="Eveda" className="h-7 w-auto" />
          <span className="text-xs text-white/30">×</span>
          <img src={everperformLogo} alt="Everperform" className="h-4 w-auto" />
        </motion.div>
      </main>

      {dropdownOpen && <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} data-testid="overlay-close-dropdown" />}
    </div>
  );
}
