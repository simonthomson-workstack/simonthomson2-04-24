"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Footer } from "@/components/footer";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { SiF1, SiAirbus } from "react-icons/si";
const logoIcon = "/assets/image_1770743595788.png";
import {
  ArrowRight,
  User,
  Users,
  Building2,
  Activity,
  Target,
  Shield,
  Heart,
  BarChart3,
  LineChart,
  TrendingUp,
  Layers,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Send,
  KeyRound,
  X,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Droplets,
  Clock,
  Lightbulb,
  Settings,
  FlaskConical,
  ShieldCheck,
  Smartphone,
  CheckCircle,
  Beaker,
  AlertTriangle,
} from "lucide-react";

const evedaHubImg = "/assets/Screenshot_2026-03-03_at_12.20.58_pm_1772500897023.png";
const eliDashboardImg = "/assets/screenshot-1772501270173.png";
const eliOrchestrationImg = "/assets/Screenshot_2026-03-03_at_3.49.19_pm_1772513361789.png";
const eliBrainImg = "/assets/Screenshot_2026-03-03_at_4.04.10_pm_1772514255081.png";
const eliAgentsImg = "/assets/Screenshot_2026-03-03_at_4.16.38_pm_1772515007403.png";
const eliBrainCircuitImg = "/assets/Screenshot_2026-03-03_at_4.23.56_pm_1772515455284.png";
const howdenPeopleRiskImg = "/assets/howden_infinity_dark.png";
const coachEliPhoneImg = "/assets/IMG_1781_1772523947393.PNG";

const phoneImg1 = "/assets/IMG_1773_1772504316419.PNG";
const phoneImg2 = "/assets/IMG_1774_1772504316426.PNG";
const phoneImg3 = "/assets/IMG_1775_1772504316427.PNG";
const phoneImg4 = "/assets/IMG_1776_1772504316427.PNG";
const phoneImg5 = "/assets/IMG_1777_1772504316427.PNG";
const phoneImg6 = "/assets/IMG_1778_1772504316427.PNG";
const phoneImg7 = "/assets/IMG_1779_1772504316428.PNG";
const phoneImg8 = "/assets/IMG_1780_1772504316428.PNG";
const phoneImg9 = "/assets/IMG_1781_1772507937519.PNG";
const phoneImg10 = "/assets/IMG_1782_1772507937538.PNG";
const phoneImg11 = "/assets/IMG_1783_1772507937538.PNG";
const teamNetworkImg = "/assets/Screenshot_2026-03-04_at_3.01.21_pm_1772596886409.png";
const predictionGraphImg = "/assets/Screenshot_2026-03-04_at_3.02.54_pm_1772596980377.png";

const agentEli = "/images/agents/agent-eli.png";
const agentPrediction = "/images/agents/agent-prediction.png";
const agentWellbeing = "/images/agents/agent-wellbeing.png";
const agentRecovery = "/images/agents/agent-recovery.png";
const agentFeedback = "/images/agents/agent-feedback.png";
const agentCompliance = "/images/agents/agent-compliance.png";
const agentPerformance = "/images/agents/agent-performance.png";
const agentMedical = "/images/agents/agent-medical.png";

const phoneScreens = [
  { src: phoneImg1, label: "Settings" },
  { src: phoneImg2, label: "Dashboard" },
  { src: phoneImg3, label: "Sentiment" },
  { src: phoneImg4, label: "Targets" },
  { src: phoneImg5, label: "Performance" },
  { src: phoneImg6, label: "Learn" },
  { src: phoneImg7, label: "Predictions" },
  { src: phoneImg8, label: "Recovery" },
  { src: phoneImg9, label: "Coach Eli" },
  { src: phoneImg10, label: "Insight" },
  { src: phoneImg11, label: "Training Plan" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const sources = [
  {
    name: "EVEDA",
    tagline: "Breakthrough Medical Diagnostics",
    description: "Next-generation diagnostic hardware capturing real-time biometric and medical data with clinical-grade accuracy. Medical diagnostic in 15 minutes, anywhere in the world.",
    image: evedaHubImg,
    url: "https://www.eveda.com.au/",
    customImage: null,
  },
  {
    name: "Howden People Risk",
    tagline: "People Risk & Wellbeing Consultancy",
    description: "Specialist people risk partner integrating workers' compensation, employee benefits, wellness and safety. Data-driven insights to protect your people and enhance your business.",
    image: howdenPeopleRiskImg,
    url: "https://www.howdengroup.com/au-en/people-risk",
    customImage: null,
  },
];

const products = [
  {
    tier: "Performer",
    icon: User,
    headline: "Your complete performance picture",
    description: "Individual-level intelligence that integrates biometrics, sentiment, activity, sleep, and goal tracking into one personalised view.",
    features: [
      "AI coaching tailored to your data",
      "Readiness, recovery, and strain scoring",
      "Personalised recommendations and cues",
      "Wearable and self-report integration",
      "Benchmark against your personal best",
    ],
  },
  {
    tier: "Team Enabler",
    icon: Users,
    headline: "Unlock collective performance",
    description: "Aggregate individual signals into a team-level view that reveals patterns, risks, and opportunities invisible to the naked eye.",
    features: [
      "Team readiness and load monitoring",
      "Cross-member pattern detection",
      "Manager cues and conversation prompts",
      "Wellbeing and engagement trends",
      "Identify and protect high performers",
    ],
  },
  {
    tier: "System Enabler",
    icon: Building2,
    headline: "Enterprise-wide intelligence",
    description: "Scale insights across your entire organisation with compliance automation, board-ready reporting, and predictive analytics.",
    features: [
      "Organisational EP Score dashboard",
      "Psychosocial risk and WHS compliance",
      "Board and governance reporting",
      "Predictive workforce analytics",
      "Multi-team benchmarking and trends",
    ],
  },
];

const capabilities = [
  { icon: Activity, label: "Biometrics" },
  { icon: Heart, label: "Wellbeing" },
  { icon: Target, label: "Targets" },
  { icon: Shield, label: "Compliance" },
  { icon: BarChart3, label: "Performance" },
  { icon: LineChart, label: "Trends" },
  { icon: TrendingUp, label: "Predictions" },
];

function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative rounded-[2.5rem] border-[6px] border-white/15 bg-[#0a0f14] overflow-hidden shadow-2xl shadow-black/50">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-2xl z-20" />
      <div className="aspect-[9/19.5] overflow-hidden relative bg-[#0a0f14]">
        <div className="absolute left-0 right-0" style={{ top: "-3%", bottom: "-5%" }}>
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-fill"
          />
        </div>
        <div className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-[#0a0f14] to-transparent z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-[#0a0f14] to-transparent z-10 pointer-events-none" />
      </div>
    </div>
  );
}

function StackedPhones() {
  const stackScreens = [
    phoneScreens[4],
    phoneScreens[3],
    phoneScreens[2],
    phoneScreens[8],
    phoneScreens[0],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex justify-center lg:justify-center lg:pl-16"
    >
      <div className="relative w-[220px] sm:w-[260px] md:w-[300px] h-[420px] sm:h-[500px] md:h-[580px]">
        {stackScreens.map((screen, i) => {
          const total = stackScreens.length;
          const reverseIdx = total - 1 - i;
          return (
            <div
              key={i}
              className="absolute"
              style={{
                zIndex: i + 1,
                top: `${reverseIdx * 15}px`,
                left: `${reverseIdx * 20}px`,
                filter: i < total - 1 ? `brightness(${0.55 + (i / total) * 0.45})` : "none",
                transform: `scale(${0.85 + (i / total) * 0.15})`,
              }}
            >
              <div className="w-[180px] sm:w-[210px] md:w-[240px]">
                <PhoneFrame src={screen.src} alt={screen.label} />
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

function PhoneCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = phoneScreens.length;

  const getVisibleIndices = useCallback(() => {
    const left = (activeIndex - 1 + total) % total;
    const right = (activeIndex + 1) % total;
    return [left, activeIndex, right];
  }, [activeIndex, total]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3500);
    return () => clearInterval(timer);
  }, [total]);

  const visible = getVisibleIndices();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mb-16"
    >
      <p className="text-center text-xs text-[#020617]/25 mb-4">
        {phoneScreens[activeIndex].label}
      </p>

      <div className="flex justify-center items-end gap-4 md:gap-8">
        <AnimatePresence mode="popLayout">
          {visible.map((idx, pos) => {
            const screen = phoneScreens[idx];
            const isCenter = pos === 1;
            return (
              <motion.div
                key={idx}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{
                  opacity: isCenter ? 1 : 0.5,
                  scale: isCenter ? 1 : 0.85,
                  y: isCenter ? 0 : 20,
                }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={`relative flex-shrink-0 cursor-pointer ${
                  isCenter
                    ? "w-[180px] sm:w-[200px] md:w-[260px] z-10"
                    : "w-[120px] sm:w-[160px] md:w-[220px] z-0 hidden sm:block"
                }`}
                onClick={() => setActiveIndex(idx)}
                data-testid={`phone-screen-${idx}`}
              >
                <PhoneFrame src={screen.src} alt={screen.label} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
          className="w-8 h-8 rounded-full border border-[#020617]/10 bg-[#020617]/5 flex items-center justify-center text-[#020617]/35 hover:text-[#020617]/60 transition-colors"
          data-testid="button-phone-prev"
          aria-label="Previous screen"
        >
          <ArrowRight className="h-3.5 w-3.5 rotate-180" />
        </button>

        <div className="flex items-center gap-1.5">
          {phoneScreens.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-6 h-1.5 bg-white/60"
                  : "w-1.5 h-1.5 bg-white/20 hover:bg-white/30"
              }`}
              data-testid={`dot-phone-${i}`}
              aria-label={`Go to ${phoneScreens[i].label}`}
            />
          ))}
        </div>

        <button
          onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
          className="w-8 h-8 rounded-full border border-[#020617]/10 bg-[#020617]/5 flex items-center justify-center text-[#020617]/35 hover:text-[#020617]/60 transition-colors"
          data-testid="button-phone-next"
          aria-label="Next screen"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

    </motion.div>
  );
}

const graphData = {
  center: { id: "eli", label: "Eli", x: 500, y: 400, r: 38, color: "#635BFF" },
  categories: [
    {
      id: "health", label: "Health", color: "#3EA8AE", x: 245, y: 220, r: 28,
      subs: [
        { id: "apple-health", label: "Apple Health", x: 185, y: 168 },
        { id: "google-fit", label: "Google Fit", x: 166, y: 228 },
        { id: "fitbit", label: "Fitbit", x: 200, y: 284 },
        { id: "garmin", label: "Garmin", x: 290, y: 160 },
        { id: "whoop", label: "WHOOP", x: 320, y: 220 },
        { id: "oura", label: "Oura Ring", x: 305, y: 280 },
        { id: "polar", label: "Polar", x: 230, y: 145 },
        { id: "hrv", label: "HRV", x: 163, y: 190 },
        { id: "sleep", label: "Sleep Data", x: 268, y: 303 },
        { id: "steps", label: "Steps", x: 178, y: 258 },
        { id: "calories", label: "Calories", x: 335, y: 183 },
      ],
    },
    {
      id: "medical", label: "Medical", color: "#6B8DD6", x: 748, y: 213, r: 28,
      subs: [
        { id: "fbc", label: "FBC", x: 703, y: 160 },
        { id: "iron", label: "Iron Studies", x: 800, y: 160 },
        { id: "vitd", label: "Vitamin D", x: 823, y: 228 },
        { id: "hormones", label: "Hormones", x: 808, y: 288 },
        { id: "thyroid", label: "Thyroid", x: 688, y: 273 },
        { id: "lipid", label: "Lipid Panel", x: 673, y: 205 },
        { id: "hba1c", label: "HbA1c", x: 740, y: 145 },
        { id: "cortisol", label: "Cortisol", x: 838, y: 190 },
        { id: "testosterone", label: "Testosterone", x: 710, y: 295 },
        { id: "crp", label: "CRP", x: 770, y: 303 },
        { id: "ferritin", label: "Ferritin", x: 650, y: 235 },
      ],
    },
    {
      id: "performance", label: "Performance", color: "#635BFF", x: 260, y: 565, r: 28,
      subs: [
        { id: "motor-racing", label: "Motor Racing", x: 200, y: 520 },
        { id: "strength", label: "S&C", x: 178, y: 580 },
        { id: "recovery-mob", label: "Recovery & Mobility", x: 215, y: 640 },
        { id: "sport-kpi", label: "Sport KPIs", x: 320, y: 505 },
        { id: "telemetry", label: "Telemetry", x: 335, y: 565 },
        { id: "race-pace", label: "Race Pace", x: 163, y: 528 },
        { id: "qualifying", label: "Qualifying", x: 313, y: 625 },
        { id: "tyre-mgmt", label: "Tyre Mgmt", x: 185, y: 625 },
        { id: "reaction", label: "Reaction Time", x: 350, y: 520 },
        { id: "consistency", label: "Consistency", x: 275, y: 655 },
        { id: "training-load", label: "Training Load", x: 155, y: 610 },
      ],
    },
    {
      id: "wellbeing", label: "Wellbeing", color: "#E879A8", x: 733, y: 573, r: 28,
      subs: [
        { id: "pulse", label: "Pulse Surveys", x: 680, y: 520 },
        { id: "sentiment", label: "Sentiment", x: 800, y: 528 },
        { id: "mindset", label: "Mindset", x: 815, y: 588 },
        { id: "energy", label: "Energy", x: 793, y: 648 },
        { id: "social", label: "Social", x: 680, y: 640 },
        { id: "vitality", label: "Vitality", x: 650, y: 580 },
        { id: "stress", label: "Stress", x: 838, y: 558 },
        { id: "burnout", label: "Burnout Risk", x: 710, y: 655 },
        { id: "engagement", label: "Engagement", x: 770, y: 505 },
        { id: "psych-safety", label: "Psych Safety", x: 650, y: 528 },
      ],
    },
    {
      id: "recovery", label: "Recovery", color: "#F59E0B", x: 200, y: 400, r: 24,
      subs: [
        { id: "ice-bath", label: "Cold Plunge", x: 155, y: 355 },
        { id: "massage", label: "Massage", x: 148, y: 415 },
        { id: "compression", label: "Compression", x: 163, y: 468 },
        { id: "infrared", label: "Infrared Sauna", x: 253, y: 355 },
        { id: "float", label: "Float Tank", x: 260, y: 453 },
        { id: "yoga", label: "Yoga", x: 155, y: 378 },
        { id: "foam", label: "Foam Rolling", x: 245, y: 475 },
        { id: "rhr", label: "Resting HR", x: 170, y: 445 },
      ],
    },
    {
      id: "targets", label: "Targets", color: "#10B981", x: 800, y: 400, r: 24,
      subs: [
        { id: "career", label: "Career Goals", x: 838, y: 355 },
        { id: "sport-targets", label: "Sport Targets", x: 845, y: 415 },
        { id: "comp-prep", label: "Competition", x: 830, y: 468 },
        { id: "benchmarks", label: "Benchmarks", x: 748, y: 355 },
        { id: "kpis", label: "KPIs", x: 740, y: 453 },
        { id: "milestones", label: "Milestones", x: 845, y: 378 },
        { id: "projections", label: "Projections", x: 763, y: 475 },
      ],
    },
    {
      id: "feedback", label: "Feedback", color: "#8B5CF6", x: 410, y: 198, r: 22,
      subs: [
        { id: "self-report", label: "Self-Report", x: 380, y: 153 },
        { id: "manager", label: "Manager", x: 448, y: 145 },
        { id: "peer", label: "Peer Review", x: 358, y: 205 },
        { id: "360", label: "360°", x: 463, y: 205 },
        { id: "nps", label: "NPS", x: 410, y: 138 },
      ],
    },
    {
      id: "activity", label: "Activity", color: "#06B6D4", x: 590, y: 198, r: 22,
      subs: [
        { id: "vo2", label: "VO2 Max", x: 553, y: 145 },
        { id: "zones", label: "HR Zones", x: 628, y: 145 },
        { id: "distance", label: "Distance", x: 545, y: 205 },
        { id: "intensity", label: "Intensity", x: 635, y: 205 },
        { id: "frequency", label: "Frequency", x: 590, y: 138 },
      ],
    },
    {
      id: "compliance", label: "Compliance", color: "#EF4444", x: 410, y: 610, r: 22,
      subs: [
        { id: "whs", label: "WHS", x: 365, y: 565 },
        { id: "psh", label: "PSH Regs", x: 455, y: 565 },
        { id: "iso", label: "ISO 45003", x: 358, y: 625 },
        { id: "risk-reg", label: "Risk Register", x: 448, y: 655 },
        { id: "duty-care", label: "Duty of Care", x: 388, y: 663 },
      ],
    },
    {
      id: "predict", label: "Predictions", color: "#A855F7", x: 590, y: 610, r: 22,
      subs: [
        { id: "trend-proj", label: "Trend Lines", x: 553, y: 565 },
        { id: "injury-risk", label: "Injury Risk", x: 635, y: 565 },
        { id: "burnout-pred", label: "Burnout", x: 545, y: 640 },
        { id: "readiness-proj", label: "Readiness", x: 643, y: 640 },
        { id: "performance-proj", label: "Perf Forecast", x: 598, y: 663 },
      ],
    },
  ],
};

const pulsingIds = new Set(["health", "recovery", "performance", "targets", "medical"]);

function KnowledgeGraph() {
  const allNodes: { id: string; x: number; y: number; r: number; color: string; label: string; isCat: boolean }[] = [];
  const allEdges: { x1: number; y1: number; x2: number; y2: number; color: string; pulse?: boolean }[] = [];

  allNodes.push({ ...graphData.center, isCat: false });

  graphData.categories.forEach((cat) => {
    allNodes.push({ id: cat.id, x: cat.x, y: cat.y, r: cat.r, color: cat.color, label: cat.label, isCat: true });
    allEdges.push({ x1: cat.x, y1: cat.y, x2: graphData.center.x, y2: graphData.center.y, color: cat.color, pulse: pulsingIds.has(cat.id) });

    cat.subs.forEach((sub) => {
      allNodes.push({ id: sub.id, x: sub.x, y: sub.y, r: 6, color: cat.color, label: sub.label, isCat: false });
      allEdges.push({ x1: sub.x, y1: sub.y, x2: cat.x, y2: cat.y, color: cat.color });
    });

    cat.subs.forEach((sub, i) => {
      if (i < cat.subs.length - 1) {
        const next = cat.subs[i + 1];
        allEdges.push({ x1: sub.x, y1: sub.y, x2: next.x, y2: next.y, color: cat.color });
      }
    });
  });

  graphData.categories.forEach((cat, i) => {
    const neighbors = [
      graphData.categories[(i + 1) % graphData.categories.length],
      graphData.categories[(i + 2) % graphData.categories.length],
    ];
    neighbors.forEach((n) => {
      allEdges.push({ x1: cat.x, y1: cat.y, x2: n.x, y2: n.y, color: "white" });
    });

    cat.subs.slice(0, 2).forEach((sub) => {
      neighbors.forEach((n) => {
        if (n.subs.length > 0) {
          const target = n.subs[Math.floor(Math.random() * Math.min(2, n.subs.length))];
          allEdges.push({ x1: sub.x, y1: sub.y, x2: target.x, y2: target.y, color: "white" });
        }
      });
    });
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="relative w-full aspect-[5/4]"
      data-testid="knowledge-graph"
    >
      <svg viewBox="0 0 1000 800" className="w-full h-full">
        <style>{`
          @keyframes heartbeat-line {
            0%, 100% { stroke-opacity: 0.15; stroke-width: 0.5; }
            15% { stroke-opacity: 0.7; stroke-width: 1.8; }
            30% { stroke-opacity: 0.3; stroke-width: 0.8; }
            45% { stroke-opacity: 0.6; stroke-width: 1.4; }
            60% { stroke-opacity: 0.15; stroke-width: 0.5; }
          }
        `}</style>
        {allEdges.map((e, i) => (
          <line
            key={i}
            x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
            stroke={e.color}
            strokeWidth={e.pulse ? 1.2 : (e.color === "white" ? 0.3 : 0.5)}
            strokeOpacity={e.pulse ? 0.5 : (e.color === "white" ? 0.06 : 0.15)}
            style={e.pulse ? { animation: `heartbeat-line 2.5s ease-in-out infinite`, animationDelay: `${i * 0.3}s` } : undefined}
          />
        ))}

        <circle cx={graphData.center.x} cy={graphData.center.y} r={graphData.center.r + 8} fill={graphData.center.color} fillOpacity={0.06} />
        <circle cx={graphData.center.x} cy={graphData.center.y} r={graphData.center.r} fill={graphData.center.color} fillOpacity={0.15} stroke={graphData.center.color} strokeWidth={1} strokeOpacity={0.4} />
        <text x={graphData.center.x} y={graphData.center.y + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize={16} fontWeight={700}>Eli</text>
        <text x={graphData.center.x} y={graphData.center.y + 14} textAnchor="middle" dominantBaseline="middle" fill="white" fillOpacity={0.3} fontSize={5} letterSpacing={2}>KNOWLEDGE GRAPH</text>

        {graphData.categories.map((cat) => (
          <g key={cat.id}>
            <circle cx={cat.x} cy={cat.y} r={cat.r + 5} fill={cat.color} fillOpacity={0.05} />
            <circle cx={cat.x} cy={cat.y} r={cat.r} fill={cat.color} fillOpacity={0.12} stroke={cat.color} strokeWidth={0.8} strokeOpacity={0.35} />
            <text x={cat.x} y={cat.y + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize={8} fontWeight={600}>{cat.label}</text>

            {cat.subs.map((sub) => (
              <g key={sub.id}>
                <circle cx={sub.x} cy={sub.y} r={6} fill={cat.color} fillOpacity={0.1} stroke={cat.color} strokeWidth={0.4} strokeOpacity={0.25} />
                <circle cx={sub.x} cy={sub.y} r={3} fill={cat.color} fillOpacity={0.3} />
                <text x={sub.x} y={sub.y + 11} textAnchor="middle" dominantBaseline="middle" fill="white" fillOpacity={0.35} fontSize={4.5}>{sub.label}</text>
              </g>
            ))}
          </g>
        ))}
      </svg>
    </motion.div>
  );
}

const redAlertIds = new Set(["performance", "medical", "recovery"]);

function ProductKnowledgeGraph() {
  const allNodes: { id: string; x: number; y: number; r: number; color: string; label: string; isCat: boolean }[] = [];
  const allEdges: { x1: number; y1: number; x2: number; y2: number; color: string; pulse?: boolean; alert?: boolean }[] = [];

  allNodes.push({ ...graphData.center, isCat: false });

  graphData.categories.forEach((cat) => {
    allNodes.push({ id: cat.id, x: cat.x, y: cat.y, r: cat.r, color: cat.color, label: cat.label, isCat: true });
    allEdges.push({ x1: cat.x, y1: cat.y, x2: graphData.center.x, y2: graphData.center.y, color: cat.color, pulse: pulsingIds.has(cat.id), alert: redAlertIds.has(cat.id) });

    cat.subs.forEach((sub) => {
      allNodes.push({ id: sub.id, x: sub.x, y: sub.y, r: 6, color: cat.color, label: sub.label, isCat: false });
      allEdges.push({ x1: sub.x, y1: sub.y, x2: cat.x, y2: cat.y, color: cat.color, alert: redAlertIds.has(cat.id) });
    });

    cat.subs.forEach((sub, i) => {
      if (i < cat.subs.length - 1) {
        const next = cat.subs[i + 1];
        allEdges.push({ x1: sub.x, y1: sub.y, x2: next.x, y2: next.y, color: cat.color, alert: redAlertIds.has(cat.id) });
      }
    });
  });

  graphData.categories.forEach((cat, i) => {
    const neighbors = [
      graphData.categories[(i + 1) % graphData.categories.length],
      graphData.categories[(i + 2) % graphData.categories.length],
    ];
    neighbors.forEach((n) => {
      allEdges.push({ x1: cat.x, y1: cat.y, x2: n.x, y2: n.y, color: "white" });
    });
    cat.subs.slice(0, 2).forEach((sub) => {
      neighbors.forEach((n) => {
        if (n.subs.length > 0) {
          const target = n.subs[Math.floor(Math.random() * Math.min(2, n.subs.length))];
          allEdges.push({ x1: sub.x, y1: sub.y, x2: target.x, y2: target.y, color: "white" });
        }
      });
    });
  });

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative w-full h-[580px] sm:h-[640px] md:h-[720px] overflow-visible"
    >
      <svg viewBox="200 0 600 800" className="w-full h-full" preserveAspectRatio="xMidYMin meet">
        <style>{`
          @keyframes heartbeat-line {
            0%, 100% { stroke-opacity: 0.15; stroke-width: 0.5; }
            15% { stroke-opacity: 0.7; stroke-width: 1.8; }
            30% { stroke-opacity: 0.3; stroke-width: 0.8; }
            45% { stroke-opacity: 0.6; stroke-width: 1.4; }
            60% { stroke-opacity: 0.15; stroke-width: 0.5; }
          }
          @keyframes red-flash {
            0%, 100% { stroke: currentColor; fill-opacity: 0.12; }
            50% { stroke: #EF4444; fill-opacity: 0.25; }
          }
          @keyframes red-pulse-ring {
            0% { r: 0; opacity: 0.6; }
            100% { r: 50; opacity: 0; }
          }
        `}</style>
        {allEdges.map((e, i) => (
          <line
            key={i}
            x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
            stroke={e.alert ? "#EF4444" : e.color}
            strokeWidth={e.pulse ? 1.2 : (e.color === "white" ? 0.3 : 0.5)}
            strokeOpacity={e.alert ? 0.35 : (e.pulse ? 0.5 : (e.color === "white" ? 0.06 : 0.15))}
            style={e.pulse ? { animation: `heartbeat-line 2.5s ease-in-out infinite`, animationDelay: `${i * 0.3}s` } : undefined}
          />
        ))}

        <circle cx={graphData.center.x} cy={graphData.center.y} r={graphData.center.r + 8} fill={graphData.center.color} fillOpacity={0.06} />
        <circle cx={graphData.center.x} cy={graphData.center.y} r={graphData.center.r} fill={graphData.center.color} fillOpacity={0.15} stroke={graphData.center.color} strokeWidth={1} strokeOpacity={0.4} />
        <text x={graphData.center.x} y={graphData.center.y + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize={16} fontWeight={700}>Eli</text>
        <text x={graphData.center.x} y={graphData.center.y + 14} textAnchor="middle" dominantBaseline="middle" fill="white" fillOpacity={0.3} fontSize={5} letterSpacing={2}>KNOWLEDGE GRAPH</text>

        {graphData.categories.map((cat) => {
          const isAlert = redAlertIds.has(cat.id);
          return (
            <g key={cat.id}>
              {isAlert && (
                <>
                  <circle cx={cat.x} cy={cat.y} r={cat.r + 5} fill="none" stroke="#EF4444" strokeWidth={1.5} strokeOpacity={0.6} style={{ animation: "red-flash 1.5s ease-in-out infinite" }} />
                  <circle cx={cat.x} cy={cat.y} fill="none" stroke="#EF4444" strokeWidth={1} style={{ animation: "red-pulse-ring 2s ease-out infinite" } as any} />
                </>
              )}
              <circle cx={cat.x} cy={cat.y} r={cat.r + 5} fill={isAlert ? "#EF4444" : cat.color} fillOpacity={isAlert ? 0.08 : 0.05} />
              <circle cx={cat.x} cy={cat.y} r={cat.r} fill={isAlert ? "#EF4444" : cat.color} fillOpacity={isAlert ? 0.2 : 0.12} stroke={isAlert ? "#EF4444" : cat.color} strokeWidth={isAlert ? 1.2 : 0.8} strokeOpacity={isAlert ? 0.7 : 0.35} />
              <text x={cat.x} y={cat.y + 1} textAnchor="middle" dominantBaseline="middle" fill={isAlert ? "#FCA5A5" : "white"} fontSize={8} fontWeight={600}>{cat.label}</text>

              {cat.subs.map((sub) => (
                <g key={sub.id}>
                  <circle cx={sub.x} cy={sub.y} r={6} fill={isAlert ? "#EF4444" : cat.color} fillOpacity={isAlert ? 0.15 : 0.1} stroke={isAlert ? "#EF4444" : cat.color} strokeWidth={0.4} strokeOpacity={isAlert ? 0.4 : 0.25} />
                  <circle cx={sub.x} cy={sub.y} r={3} fill={isAlert ? "#EF4444" : cat.color} fillOpacity={isAlert ? 0.5 : 0.3} />
                  <text x={sub.x} y={sub.y + 11} textAnchor="middle" dominantBaseline="middle" fill="white" fillOpacity={0.35} fontSize={4.5}>{sub.label}</text>
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}

const agentData = [
  {
    id: "prediction",
    name: "Scout",
    label: "Prediction Agent",
    desc: "Forecasts performance trends, injury risk, and readiness trajectories using time-series analysis",
    color: "#A855F7",
    icon: TrendingUp,
    avatar: agentPrediction,
    angle: 0,
  },
  {
    id: "wellbeing",
    name: "Harmony",
    label: "Wellbeing Agent",
    desc: "Monitors sentiment, stress markers, energy levels, and psychosocial safety signals in real time",
    color: "#E879A8",
    icon: Heart,
    avatar: agentWellbeing,
    angle: 51,
  },
  {
    id: "recovery",
    name: "Frost",
    label: "Recovery Agent",
    desc: "Tracks sleep quality, HRV, resting heart rate, and recovery protocols to optimise readiness",
    color: "#F59E0B",
    icon: Activity,
    avatar: agentRecovery,
    angle: 103,
  },
  {
    id: "feedback",
    name: "Coach",
    label: "Feedback Agent",
    desc: "Collects and interprets self-report, peer, and manager feedback to build relationship signals",
    color: "#8B5CF6",
    icon: Users,
    avatar: agentFeedback,
    angle: 154,
  },
  {
    id: "compliance",
    name: "Ref",
    label: "Compliance Agent",
    desc: "Monitors WHS obligations, psychosocial risk registers, and duty of care requirements",
    color: "#EF4444",
    icon: Shield,
    avatar: agentCompliance,
    angle: 206,
  },
  {
    id: "performance",
    name: "Blaze",
    label: "Performance Agent",
    desc: "Analyses sport-specific KPIs, training load, targets, and competitive benchmarks",
    color: "#635BFF",
    icon: Target,
    avatar: agentPerformance,
    angle: 257,
  },
  {
    id: "medical",
    name: "Medic",
    label: "Medical Agent",
    desc: "Integrates blood biomarkers, diagnostics, hormonal data, and clinical-grade health metrics",
    color: "#6B8DD6",
    icon: BarChart3,
    avatar: agentMedical,
    angle: 309,
  },
];

function ManifestoContent() {
  const [expanded, setExpanded] = useState(false);
  const manifestoTopRef = useRef<HTMLDivElement>(null);

  const summaryPoints = [
    "We measured performance by outputs — but by the time a target is missed or a person burns out, the signals were already there.",
    "Sport figured it out first: better measurement of upstream data (HRV, training load, recovery) led to dramatically better performance.",
    "Medicine followed: predictive monitoring and real-time biomarkers could see conditions forming before the first symptom appeared.",
    "Business is thirty years behind — we have optimised every system except the one that drives them all: the people.",
    "The signals that precede injury, resignation, or collapse are real, measurable, and present long before the event itself.",
    "The problem has never been the data. It has been the disconnection — siloed systems that were never designed to see the whole picture.",
    "Eli exists because the convergence is now possible — connecting medical, workforce, and performance data into a single living signal.",
  ];

  return (
    <div>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-base md:text-lg text-[#020617]/60 leading-relaxed mb-10 text-center"
        data-testid="text-manifesto-summary"
      >
        We do not wait for the results.<br />
        We read the signals before they become a problem.<br />
        We suggest micro interventions to improve performance.<br />
        <span className="text-[#6B8DD6]">We make it easier to become a high performance culture.</span>
      </motion.p>

      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        onClick={() => {
          const willExpand = !expanded;
          setExpanded(willExpand);
          if (willExpand) {
            setTimeout(() => {
              manifestoTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
          }
        }}
        className="flex items-center gap-3 mx-auto mb-8 px-5 py-2.5 rounded-full border border-[#020617]/10 bg-[#020617]/[0.03] hover:bg-[#020617]/[0.06] transition-colors duration-300"
        data-testid="button-manifesto-expand"
      >
        <img src={agentEli} alt="Eli" className="w-6 h-6 rounded-full object-cover" />
        <span className="text-sm text-[#020617]/50">{expanded ? "Close the full manifesto" : "Read the full manifesto"}</span>
        <BookOpen className="w-3.5 h-3.5 text-[#020617]/35" />
        {expanded ? <ChevronUp className="w-3.5 h-3.5 text-[#020617]/35" /> : <ChevronDown className="w-3.5 h-3.5 text-[#020617]/35" />}
      </motion.button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div ref={manifestoTopRef} className="space-y-8 pt-4 border-t border-[#020617]/5">
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-xs uppercase tracking-[0.2em] text-[#020617]/30 mb-2" data-testid="text-manifesto-author">
                Written by Wade Keenan, Founder
              </motion.p>

              <motion.h3 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-2xl md:text-3xl font-bold text-[#020617]/80 leading-tight" data-testid="text-manifesto-title">
                What Happened to People?
              </motion.h3>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-1">
                Thirty years ago, if a worker died on the job, it was a tragedy. If ten workers died, it was a crisis. But what we eventually learned — what cost industry billions before anyone admitted it — was that for every death, there were a thousand near-misses that went unrecorded, unmeasured, and unseen. Physical safety did not fail all at once. It failed in silence, signal by signal, until the cost became impossible to ignore.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-2">
                We are living through the same story again. This time, the hazard is not falling objects or faulty machinery. It is the invisible weight of an unseen, unmeasured, unmanaged psychological risk — playing out in every team meeting, performance review, and one-on-one conversation happening in business right now. And just like physical safety a generation ago, we are managing it almost entirely in the reactive.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-3">
                The consequences are not subtle. Seventy percent of employees are disengaged. Seventy percent of people who quit say they quit their manager, not their job. Psychological injury claims are rising faster than any other category of workplace harm. And yet, the dominant response to this crisis remains a once-a-year anonymous engagement survey, a disconnected performance review, and a risk register that nobody reads until something has already gone wrong.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-lg md:text-xl text-[#020617]/70 font-medium leading-relaxed" data-testid="text-manifesto-4">
                This is not a people problem. It is a measurement problem.
              </motion.p>

              <motion.h4 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="text-xl md:text-2xl font-bold text-[#020617]/70 pt-4" data-testid="text-manifesto-section-1">
                The Broken Instrument
              </motion.h4>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-5">
                For the past half century, business has operated without a universal benchmark for human performance. We can measure revenue to the cent and track a customer through seventeen touchpoints before a purchase decision. We have dashboards for pipeline, dashboards for product, dashboards for profit. We have optimised nearly every system in the organisation except the one that drives all the others.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="text-lg md:text-xl text-[#020617]/70 font-medium leading-relaxed" data-testid="text-manifesto-6">
                The people.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-7">
                Not because anyone decided people didn't matter — most executives will tell you, sincerely, that people are their most important asset. But because we have never had a reliable, real-time instrument to measure what is actually happening in the relationship between a business and the human beings who do its work. Without a measurement framework, there is no benchmark. Without a benchmark, there is no signal. Without a signal, you are managing by instinct and anecdote, reacting to consequences instead of reading causes.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-8">
                This is the position that business finds itself in today. Management, as it has been practised, was designed for a different era. The 1:8 ratio of manager to employee was never a scientific calculation. It was a practical inheritance — a structure built on hierarchy, information scarcity, and the assumption that the primary job of a leader was supervision. That assumption is now dead. What replaced it is a world in which the most valuable thing a leader can do is not supervise, but see. See what is actually happening. See where the pressure is building. See who is carrying too much and who has capacity to spare.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-9">
                We have tried to address this with more management. More check-ins, more HR programs, more compliance processes. But more management has not solved the problem, because more management is not what the problem requires. What the problem requires is a better signal.
              </motion.p>

              <motion.h4 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="text-xl md:text-2xl font-bold text-[#020617]/70 pt-4" data-testid="text-manifesto-section-2">
                The Signal
              </motion.h4>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.65 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-10">
                Sports figured this out first, as it usually does. For decades, athletic performance was measured by outputs — goals, points, time elapsed. Then came the data revolution, and coaches began to realise that the outputs were too late. By the time a goal was scored or missed, the decision had already been made. What they needed was the signal upstream — pressure applied, metres gained, positioning, capacity under fatigue. The game did not change. The measurement of it did. And with better measurement came better coaching, better decisions, and dramatically better results.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-11">
                Business is thirty years behind sport in this regard. The signals that precede a psychological injury, a resignation, a team failure, or a performance collapse are real, measurable, and present long before the event itself. A person's engagement with their work, their relationship with their manager, their sense of meaning and contribution, their workload relative to their capacity — these are not soft observations. They are data. And like every other class of data in a well-run organisation, they can be collected, analysed, and acted upon.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.75 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-12">
                The problem is that today's tools are not built to do this. An annual engagement survey captures a mood, not a trend. A performance review reflects a period, not a person. A risk register documents the past. None of them were designed to see what is happening right now, in real time, in the relationship between a team and the organisation it belongs to.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 }} className="text-lg md:text-xl text-[#020617]/70 font-medium leading-relaxed" data-testid="text-manifesto-13">
                Everperform was built to change that.
              </motion.p>

              <motion.h4 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.85 }} className="text-xl md:text-2xl font-bold text-[#020617]/70 pt-4" data-testid="text-manifesto-section-3">
                The Formula
              </motion.h4>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.9 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-14">
                Every person has performance worth understanding. Every team has a dynamic worth measuring. Every organisation has a relationship with its people that is either working or it isn't — and the data to know which is already there, waiting to be read.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.95 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-15">
                We believe there is a formula for great leadership. Not a theory or a framework — a formula. One that can be measured, benchmarked, improved, and acted upon in real time. It is built on three pillars:
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.0 }} className="space-y-2 pl-4 border-l border-[#020617]/10" data-testid="text-manifesto-pillars">
                <p className="text-base md:text-lg text-[#020617]/60 leading-relaxed"><span className="text-[#6B8DD6] font-medium">Adaptability</span> — the capacity of a person and team to respond to change.</p>
                <p className="text-base md:text-lg text-[#020617]/60 leading-relaxed"><span className="text-[#635BFF] font-medium">Utilisation</span> — the alignment between their capability and the demands placed on it.</p>
                <p className="text-base md:text-lg text-[#020617]/60 leading-relaxed"><span className="text-[#3EA8AE] font-medium">Productivity</span> — the relationship between their focus and their results.</p>
              </motion.div>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.05 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-16">
                These are not HR metrics. They are performance metrics. And like every performance metric worth its name, they exist not to evaluate people but to improve them.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.1 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-17">
                The output of this formula is what we call the signal — a data point and an insight that tells a people manager something is happening before it becomes an issue. It is the psychological equivalent of the near-miss log. It is the information that, had someone been paying attention thirty years ago on a worksite, might have prevented the injury entirely.
              </motion.p>

              <motion.blockquote initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.15 }} className="border-l-2 border-[#6B8DD6]/40 pl-4 sm:pl-6 py-2 my-8 sm:my-12">
                <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#020617]/80 leading-relaxed italic" data-testid="text-manifesto-quote">
                  "We do not manage people issues after they happen. We surface the signals before they do."
                </p>
              </motion.blockquote>

              <motion.h4 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.2 }} className="text-xl md:text-2xl font-bold text-[#020617]/70 pt-4" data-testid="text-manifesto-section-4">
                The Relationship Problem
              </motion.h4>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.25 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-18">
                At the heart of this is something deceptively simple. The fundamental problem with management — the reason seventy percent of people say they quit their boss rather than their job — is not that managers are bad people. It is that the relationship between a business and its employees has never had a reliable instrument for trust.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.3 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-19">
                Trust is not a value statement. It is a measurable state. It is the output of a relationship in which two parties believe the other is acting in their genuine interest. When a manager sits across from an employee and asks how they are doing, the employee's honest answer depends almost entirely on whether they believe the manager is asking on behalf of themselves or on behalf of the business. In most organisations, most of the time, employees reasonably conclude it is the latter. And so the truth stays hidden.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.35 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-20">
                This is the core issue that annual surveys, disconnected performance reviews, and compliance-driven risk registers all fail to address. They are instruments of the business, not of the relationship. They measure intent, not experience. They record what the organisation hopes is happening, not what is actually happening in the space between a person and their work.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.4 }} className="text-lg md:text-xl text-[#020617]/70 font-medium leading-relaxed" data-testid="text-manifesto-21">
                We measure the relationship. Not the outcomes of the relationship — the relationship itself.
              </motion.p>

              <motion.h4 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.45 }} className="text-xl md:text-2xl font-bold text-[#020617]/70 pt-4" data-testid="text-manifesto-section-5">
                The Obligation
              </motion.h4>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.5 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-22">
                Psychological safety is no longer a leadership ideal. In Australia and increasingly across the world, it is a legal obligation. The regulatory framework has moved, as it always does, in the direction that the data was pointing. Psychosocial risk is now an employer duty of care, and the cost of failing it — in WorkCover claims, in turnover, in lost productivity, in litigation — is measurable and growing.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.55 }} className="text-lg md:text-xl text-[#020617]/70 font-medium leading-relaxed" data-testid="text-manifesto-23">
                But compliance is the floor, not the ceiling.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.6 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-24">
                The organisations that will win the next decade are not the ones that build the minimum viable safety program. They are the ones that understand that safety, engagement, and productivity are not three separate problems with three separate solutions. They are expressions of the same underlying dynamic — the health of the relationship between people and their work — and they are best addressed with a single, integrated, real-time view.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.65 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-25">
                Every day without this view is a day of managed ignorance. Every annual survey is a photograph taken in the dark, developed a year after the moment passed. Every reactive intervention is evidence that the signal was there and nobody was reading it.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.7 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-26">
                The future of people management is not more management. It is better measurement. It is the right signal, in the right hands, at the right time — given not to a compliance officer writing a report, but to a people manager who can actually do something with it.
              </motion.p>

              <motion.h4 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.75 }} className="text-xl md:text-2xl font-bold text-[#020617]/70 pt-4" data-testid="text-manifesto-section-6">
                High Performing Culture
              </motion.h4>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.8 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-27">
                We consider it "Wellbeing led, Performance driven, by Manager Accountability." We have supported teams getting 8–10% more profit from the same number of people. Productivity increases of over 20%, engagement up 9%, and safety signals with an overall 7% decline and 31% reduction in criticality. That is high performance culture.
              </motion.p>

              <motion.h4 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.85 }} className="text-xl md:text-2xl font-bold text-[#020617]/70 pt-4" data-testid="text-manifesto-section-7">
                What We Believe
              </motion.h4>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.9 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-28">
                We believe every person has value that is discoverable, measurable, and improvable. We believe the relationship between a business and its people is the single most consequential driver of performance, and the most consistently underinvested. We believe that technology alone cannot solve this problem — that it requires measurement, methodology, and the kind of trust that can only be built through consistency and transparency over time.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.95 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-29">
                We believe that being reactive with people doesn't work. That it just makes the issues harder to deal with when they arrive. And they always arrive.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 2.0 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-30">
                We believe that for every person who resigns, burns out, or lodges a claim, there were a hundred signals that went unseen. We exist to see them.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 2.05 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-31">
                We believe the goal is not to manage people better. It is to make management itself unnecessary — to give individuals and teams the signal clarity to self-direct, self-correct, and self-improve, with guidance rather than supervision, and with data rather than guesswork.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 2.1 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-32">
                We believe great teams are trusted, open, data-driven, and aligned to something bigger than themselves. They do not happen by accident. They are built, signal by signal, insight by insight, improvement by improvement.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 2.15 }} className="text-base md:text-lg text-[#020617]/50 leading-relaxed" data-testid="text-manifesto-33">
                And we believe the instrument to build them, at scale, in real time, for every team in every organisation on the planet, is now possible.
              </motion.p>

              <motion.blockquote initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 2.2 }} className="border-l-2 border-[#6B8DD6]/40 pl-4 sm:pl-6 py-2 my-8 sm:my-12">
                <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#020617]/80 leading-relaxed italic" data-testid="text-manifesto-quote-2">
                  "We make it easy for people managers to manage people issues before they happen."
                </p>
              </motion.blockquote>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 2.25 }} className="text-lg md:text-xl text-[#020617]/80 font-medium leading-relaxed" data-testid="text-manifesto-closing">
                That is the work. We are only just beginning.
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 2.3 }} className="text-sm text-[#6B8DD6] font-medium" data-testid="text-manifesto-sign-off">
                Everperform — The most trusted technology to improve insights at work.
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SolutionChatPrompt() {
  const [question, setQuestion] = useState("");

  const navigate = useCallback((q: string) => {
    if (q.trim()) {
      window.location.href = `/eli/perform?q=${encodeURIComponent(q.trim())}`;
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(question);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mt-16 sm:mt-20 w-full max-w-md mx-auto"
      data-testid="coach-eli-chat-prompt"
    >
      <p className="text-[#020617]/50 text-sm sm:text-base text-center mb-4">ok Oscar, let's move....</p>
      <form onSubmit={handleSubmit} className="flex items-center gap-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="ask Eli anything..."
          className="flex-1 bg-[#020617]/5 border border-[#020617]/10 rounded-xl px-4 py-3 text-left text-[#020617] text-sm sm:text-base placeholder:text-[#020617]/25 focus:outline-none focus:border-[#020617]/15"
          data-testid="input-eli-question"
        />
        <button
          type="submit"
          className="w-10 h-10 rounded-lg bg-[#3EA8AE] flex items-center justify-center flex-shrink-0 hover:bg-[#3EA8AE]/80 transition-colors"
          data-testid="button-eli-question-send"
        >
          <Send className="h-4 w-4 text-[#020617]" />
        </button>
      </form>
      <div className="flex flex-wrap justify-center gap-2 mt-3">
        {["Can I train today", "Race preparation", "Travel readiness"].map((pill) => (
          <button
            key={pill}
            type="button"
            onClick={() => navigate(pill)}
            className="text-[#020617]/40 text-xs border border-white/15 rounded-full px-3 py-1 hover:bg-[#020617]/5 transition-colors cursor-pointer"
            data-testid={`pill-${pill.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {pill}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function ConvergenceCards() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleCard = (name: string) => {
    setExpandedCard(expandedCard === name ? null : name);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 items-stretch max-w-4xl mx-auto">
        {sources.map((source, i) => {
          const isActive = expandedCard === source.name;
          const iconMap: Record<string, any> = { "EVEDA": Activity, "Howden People Risk": Shield };
          const Icon = iconMap[source.name] || Activity;
          return (
            <div key={source.name} className="flex flex-col items-center">
              <motion.button
                onClick={() => toggleCard(source.name)}
                type="button"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 * i }}
                className={`relative rounded-2xl border bg-[#020617]/[0.03] backdrop-blur-sm overflow-hidden transition-colors duration-300 text-left flex flex-col w-full flex-1 ${isActive ? "border-[#6B8DD6]/30" : "border-[#020617]/10"}`}
                aria-label={`${source.name} — ${source.tagline}`}
                data-testid={`card-source-${source.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="aspect-[16/10] overflow-hidden relative flex-shrink-0">
                  <img
                    src={source.image!}
                    alt={source.name}
                    className="w-full h-full object-cover object-center brightness-125"
                    data-testid={`img-source-${source.name.toLowerCase().replace(/\s+/g, "-")}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                <div className="p-4 sm:p-6 flex-1 flex flex-col">
                  <h3 className="text-lg sm:text-xl font-semibold text-[#020617] mb-1" data-testid={`text-source-name-${source.name.toLowerCase().replace(/\s+/g, "-")}`}>{source.name}</h3>
                  <p className="text-sm font-medium mb-3 text-[#6B8DD6]">{source.tagline}</p>
                  <p className="text-sm text-[#020617]/40 leading-relaxed flex-1">{source.description}</p>
                </div>
              </motion.button>

              <motion.button
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                onClick={() => toggleCard(source.name)}
                className="flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full border border-[#020617]/10 bg-[#020617]/[0.03] hover:bg-[#020617]/[0.06] transition-colors duration-300"
                data-testid={`button-expand-${source.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <Icon className="w-4 h-4 text-[#6B8DD6]" />
                <span className="text-sm text-[#020617]/50">{source.name}</span>
                {isActive ? <ChevronUp className="w-3.5 h-3.5 text-[#020617]/35" /> : <ChevronDown className="w-3.5 h-3.5 text-[#020617]/35" />}
              </motion.button>
            </div>
          );
        })}
      </div>

      <EvedaBrochureContent expanded={expandedCard === "EVEDA"} onToggle={() => toggleCard("EVEDA")} />
      <HowdenBrochureContent expanded={expandedCard === "Howden People Risk"} onToggle={() => toggleCard("Howden People Risk")} />
    </>
  );
}

function EvedaBrochureContent({ expanded, onToggle }: { expanded: boolean; onToggle: () => void }) {
  const features = [
    { icon: Activity, title: "Portable", desc: "5.6kg clinical diagnostics unit deployable anywhere" },
    { icon: Clock, title: "Rapid", desc: "Results delivered in under 15 minutes. Finger-prick + urine sample" },
    { icon: Lightbulb, title: "Insightful", desc: "Measure the signals behind recovery, endurance and race readiness" },
    { icon: Settings, title: "Customisable", desc: "Tailored biomarker panels for elite performance" },
  ];

  const healthScreening = [
    "Cardiovascular & respiratory health",
    "Metabolic, liver & kidney function",
    "Diabetes & blood health",
    "Urine & nutritional indicators",
    "+ Tailored specialised suites for specific desired parameter monitoring",
  ];

  const biomarkers = [
    "Recovery and inflammation",
    "Hydration and electrolyte balance",
    "Hormonal health",
    "Nutritional and micronutrient status",
    "Stress and fatigue indicators",
  ];

  const steps = [
    { num: "1", title: "Sample Collection", desc: "Finger-prick blood and urine sample collected on site" },
    { num: "2", title: "Immediate Analysis", desc: "HubX processes multiple diagnostic inputs simultaneously" },
    { num: "3", title: "Instant Results", desc: "Measure the signals behind recovery, endurance and race readiness" },
    { num: "4", title: "Dashboard", desc: "Results delivered through the EVEDA platform" },
  ];

  const certifications = [
    "ISO 13485 — Medical device quality management",
    "ISO 9001 — Quality and operational standards",
    "ISO 27001 — Information security and data protection",
    "ARTG (Australia) — TGA listed Class IIb medical device",
    "MEDSAFE (New Zealand) — Approved for clinical use",
    "CE Mark (Europe) — EU health and safety compliance",
    "FDA (United States) — currently processing approval",
  ];

  return (
    <div>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-12 pt-8 border-t border-[#020617]/5 max-w-4xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
                <p className="text-sm uppercase tracking-[0.2em] text-[#6B8DD6] mb-4">The EVEDA Solution for High-Performance Sport</p>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#020617] mb-4">Real-time health diagnostics for elite performance environments</h3>
                <p className="text-sm text-[#020617]/35 mb-8">Clinical-grade testing delivered trackside in under 15 minutes</p>
                <p className="text-base text-[#020617]/50 leading-relaxed max-w-3xl mx-auto">
                  EVEDA is an Australian medical diagnostics platform delivering rapid, on-site health insights through a 5.6kg portable diagnostic device. In elite sport, small physiological changes can impact cognitive performance, reaction time, recovery and endurance. EVEDA enables race teams to measure those signals instantly, providing real-time data that can support performance optimisation, recovery management and early risk detection.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {features.map((f, i) => (
                  <div key={i} className="rounded-xl border border-[#020617]/10 bg-[#020617]/[0.03] p-4 text-center">
                    <f.icon className="w-6 h-6 text-[#6B8DD6] mx-auto mb-3" />
                    <h4 className="text-sm font-semibold text-[#020617] mb-2">{f.title}</h4>
                    <p className="text-xs text-[#020617]/40 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                <div className="rounded-xl border border-[#020617]/10 bg-[#020617]/[0.03] p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-8">
                    <div className="flex-1">
                      <p className="text-sm uppercase tracking-[0.15em] text-[#6B8DD6] mb-2">What EVEDA tests</p>
                      <h4 className="text-xl font-bold text-[#020617] mb-1">300+ Clinical parameters</h4>
                      <p className="text-sm text-[#020617]/40 mb-4">Screening across six vital organ systems</p>
                      <p className="text-sm text-[#020617]/35 mb-6">A comprehensive picture of physiological health</p>
                      <div className="flex items-center gap-6 text-xs text-[#020617]/35">
                        <span className="flex items-center gap-2"><Droplets className="w-3.5 h-3.5 text-[#6B8DD6]" /> Only 5 drops of blood</span>
                        <span className="flex items-center gap-2"><FlaskConical className="w-3.5 h-3.5 text-[#6B8DD6]" /> 1 urine sample</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#020617]/60 mb-3">Holistic Health Screening</p>
                      <div className="space-y-2.5">
                        {healthScreening.map((item, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-[#6B8DD6] mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-[#020617]/40">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
                <div className="rounded-xl border border-[#020617]/10 bg-[#020617]/[0.03] p-6 sm:p-8">
                  <p className="text-sm uppercase tracking-[0.15em] text-[#6B8DD6] mb-2">Tailored biomarker panels for elite sport</p>
                  <p className="text-sm text-[#020617]/50 mb-6 leading-relaxed">
                    EVEDA supports customisable diagnostic panels, allowing sports performance teams to monitor biomarkers relevant to elite athlete performance. These may include markers linked to:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {biomarkers.map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-[#6B8DD6] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-[#020617]/40">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
                <p className="text-center text-sm uppercase tracking-[0.15em] text-[#6B8DD6] mb-6">Simple, rapid testing — anywhere</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {steps.map((step) => (
                    <div key={step.num} className="rounded-xl border border-[#020617]/10 bg-[#020617]/[0.03] p-4 text-center">
                      <div className="w-8 h-8 rounded-full border border-[#6B8DD6]/30 bg-[#6B8DD6]/10 flex items-center justify-center mx-auto mb-3">
                        <span className="text-sm font-bold text-[#6B8DD6]">{step.num}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-[#020617] mb-2">{step.title}</h4>
                      <p className="text-xs text-[#020617]/40 leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-xl border border-[#020617]/10 bg-[#020617]/[0.03] p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <ShieldCheck className="w-5 h-5 text-[#6B8DD6]" />
                      <h4 className="text-base font-semibold text-[#020617]">Sovereign Data Security</h4>
                    </div>
                    <p className="text-sm text-[#020617]/40 leading-relaxed mb-4">
                      Employee data is securely hosted on an Australian-based platform. EVEDA employs automated security controls and is HIPAA-compliant, ensuring the protection of sensitive health information.
                    </p>
                    <h5 className="text-sm font-medium text-[#020617]/60 mb-2">EVEDA's accuracy</h5>
                    <p className="text-sm text-[#020617]/40 leading-relaxed">
                      EVEDA's technology exceeds industry benchmarks and is externally validated and regularly recalibrated for accuracy, including RANDOX ACUSERA and RIQAS quality assurance testing.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#020617]/10 bg-[#020617]/[0.03] p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Shield className="w-5 h-5 text-[#6B8DD6]" />
                      <h4 className="text-base font-semibold text-[#020617]">Global Certification & Compliance</h4>
                    </div>
                    <p className="text-sm text-[#020617]/40 leading-relaxed mb-4">
                      EVEDA meets international standards for medical device quality, safety and data security, enabling global deployment.
                    </p>
                    <div className="space-y-2">
                      {certifications.map((cert, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-3 h-3 text-[#6B8DD6] mt-1 flex-shrink-0" />
                          <span className="text-xs text-[#020617]/40">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="text-center pb-4">
                <a href="https://www.eveda.com.au/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-[#6B8DD6] hover:text-[#6B8DD6]/80 transition-colors">
                  www.eveda.com.au <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HowdenBrochureContent({ expanded, onToggle }: { expanded: boolean; onToggle: () => void }) {
  const services = [
    { icon: ShieldCheck, title: "Workers' Compensation", desc: "Review of insurance arrangements, premium forecasting, financial modelling, and insurer partnership management across all Australian jurisdictions" },
    { icon: Heart, title: "Wellbeing & Prevention", desc: "Wellbeing audits, programme development, risk assessments, health safety training, ergonomic solutions and manual handling training" },
    { icon: Activity, title: "Injury Management", desc: "Policy and procedure development, strategic claims advice, return to work planning, complex claims reviews, and operational reviews" },
    { icon: Users, title: "Employee Benefits", desc: "Needs analysis, benchmarking, insurer placement, programme management, education services, and cost mitigation strategies" },
  ];

  const capabilities = [
    "Insight — understanding risk drivers through data and analytics",
    "Prevention — proactive wellbeing and safety programmes",
    "Placement — optimised insurance and benefits arrangements",
    "Intervention — strategic injury and claims management",
  ];

  const stats = [
    { value: "70%", label: "of total business costs can relate to your workforce" },
    { value: "70%", label: "of total insurance spend typically relates to workforce" },
    { value: "20+", label: "years average experience across the specialist team" },
  ];

  return (
    <div>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-12 pt-8 border-t border-[#020617]/5 max-w-4xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
                <p className="text-sm uppercase tracking-[0.2em] text-[#6B8DD6] mb-4">Howden People Risk</p>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#020617] mb-4">Integrated people risk and wellbeing consultancy</h3>
                <p className="text-sm text-[#020617]/35 mb-8">Specialist partner for Australian businesses</p>
                <p className="text-base text-[#020617]/50 leading-relaxed max-w-3xl mx-auto">
                  Howden People Risk is a specialist division of Howden Australia, delivering an integrated and holistic model for managing workforce-related risk. They partner with clients to deeply understand people risk challenges, combining workers' compensation, employee benefits, wellness and safety under one offering. Their data-driven approach, powered by their Risk X analytics platform, provides real-time access to injury and risk trends for insightful decision making.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="rounded-xl border border-[#020617]/10 bg-[#020617]/[0.03] p-4 text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-[#6B8DD6] mb-2">{stat.value}</p>
                    <p className="text-xs text-[#020617]/40 leading-relaxed">{stat.label}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((s, i) => (
                  <div key={i} className="rounded-xl border border-[#020617]/10 bg-[#020617]/[0.03] p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <s.icon className="w-5 h-5 text-[#6B8DD6]" />
                      <h4 className="text-sm font-semibold text-[#020617]">{s.title}</h4>
                    </div>
                    <p className="text-sm text-[#020617]/40 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
                <div className="rounded-xl border border-[#020617]/10 bg-[#020617]/[0.03] p-6 sm:p-8">
                  <p className="text-sm uppercase tracking-[0.15em] text-[#6B8DD6] mb-2">The Infinity Model</p>
                  <p className="text-sm text-[#020617]/50 mb-6 leading-relaxed">
                    Howden's unique service model targets activities across the entire insurance and risk cycle, capturing data at each stage so that each stage informs the next.
                  </p>
                  <div className="space-y-2.5">
                    {capabilities.map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-[#6B8DD6] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-[#020617]/40">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="text-center pb-4">
                <a href="https://www.howdengroup.com/au-en/people-risk" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-[#6B8DD6] hover:text-[#6B8DD6]/80 transition-colors">
                  howdengroup.com/au-en/people-risk <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const foundationSources = [
  {
    name: "EVEDA",
    tagline: "Breakthrough Medical Diagnostics",
    description: "Next-generation diagnostic hardware capturing real-time biometric and medical data with clinical-grade accuracy. Medical diagnostic in 15 minutes, anywhere in the world.",
    image: evedaHubImg,
  },
  {
    name: "Everperform",
    tagline: "Performance × Wellbeing Matrix",
    description: "By plotting individual performance data against wellbeing sentiment, Everperform reveals four distinct population groups — each requiring a fundamentally different management approach.",
    image: eliBrainCircuitImg,
  },
];

function FoundationCards() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleCard = (name: string) => {
    setExpandedCard(expandedCard === name ? null : name);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 items-stretch max-w-4xl mx-auto">
        {foundationSources.map((source, i) => {
          const isActive = expandedCard === source.name;
          const iconMap: Record<string, any> = { "EVEDA": Activity, "Everperform": Target };
          const Icon = iconMap[source.name] || Activity;
          return (
            <div key={source.name} className="flex flex-col items-center">
              <motion.button
                onClick={() => toggleCard(source.name)}
                type="button"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 * i }}
                className={`relative rounded-2xl border bg-[#020617]/[0.03] backdrop-blur-sm overflow-hidden transition-colors duration-300 text-left flex flex-col w-full flex-1 ${isActive ? "border-[#6B8DD6]/30" : "border-[#020617]/10"}`}
                aria-label={`${source.name} — ${source.tagline}`}
                data-testid={`card-foundation-${source.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="aspect-[16/10] overflow-hidden relative flex-shrink-0">
                  <img
                    src={source.image}
                    alt={source.name}
                    className="w-full h-full object-cover object-center brightness-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                <div className="p-4 sm:p-6 flex-1 flex flex-col">
                  <h3 className="text-lg sm:text-xl font-semibold text-[#020617] mb-1">{source.name}</h3>
                  <p className="text-sm font-medium mb-3 text-[#6B8DD6]">{source.tagline}</p>
                  <p className="text-sm text-[#020617]/40 leading-relaxed flex-1">{source.description}</p>
                </div>
              </motion.button>

              <motion.button
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                onClick={() => toggleCard(source.name)}
                className="flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full border border-[#020617]/10 bg-[#020617]/[0.03] hover:bg-[#020617]/[0.06] transition-colors duration-300"
                data-testid={`button-foundation-expand-${source.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <Icon className="w-4 h-4 text-[#6B8DD6]" />
                <span className="text-sm text-[#020617]/50">{source.name}</span>
                {isActive ? <ChevronUp className="w-3.5 h-3.5 text-[#020617]/35" /> : <ChevronDown className="w-3.5 h-3.5 text-[#020617]/35" />}
              </motion.button>
            </div>
          );
        })}
      </div>

      <EvedaBrochureContent expanded={expandedCard === "EVEDA"} onToggle={() => toggleCard("EVEDA")} />
      <PerformanceWellbeingMatrixContent expanded={expandedCard === "Everperform"} onToggle={() => toggleCard("Everperform")} />
    </>
  );
}

function PerformanceWellbeingMatrixContent({ expanded, onToggle }: { expanded: boolean; onToggle: () => void }) {
  return (
    <div>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-12 pt-8 border-t border-[#020617]/5 max-w-5xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
                <p className="text-sm uppercase tracking-[0.2em] text-[#3EA8AE] mb-4">Performance × Wellbeing Matrix</p>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#020617] mb-4">Four quadrants. <span className="text-[#3EA8AE]">Four conversations.</span></h3>
                <p className="text-base text-[#020617]/50 leading-relaxed max-w-3xl mx-auto">
                  By plotting individual performance data against wellbeing sentiment, Everperform reveals four distinct population groups — each requiring a fundamentally different management approach.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="relative rounded-2xl border border-[#020617]/10 bg-[#f8f6f1] p-6 sm:p-10"
              >
                <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                  <div className="absolute left-8 top-0 bottom-8 w-px bg-[#020617]/10" />
                  <div className="absolute left-8 right-0 bottom-8 h-px bg-[#020617]/10" />
                  <div className="absolute left-[calc(50%+4px)] top-0 bottom-8 w-px bg-[#020617]/5" />
                  <div className="absolute left-8 right-0 top-[calc(50%-4px)] h-px bg-[#020617]/5" />

                  <div className="absolute left-0 top-0 text-[10px] text-[#020617]/30 uppercase tracking-widest" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>Wellbeing Score →</div>
                  <div className="absolute left-8 bottom-0 right-0 text-center text-[10px] text-[#020617]/30 uppercase tracking-widest">Performance Output →</div>
                  <div className="absolute left-9 top-1 text-[9px] text-[#020617]/20">High</div>
                  <div className="absolute left-9 bottom-9 text-[9px] text-[#020617]/20">Low</div>
                  <div className="absolute right-0 bottom-9 text-[9px] text-[#020617]/20">High</div>

                  <div className="absolute top-[15%] left-[15%] text-center w-[30%]">
                    <span className="text-2xl sm:text-3xl">⚡</span>
                    <p className="text-sm sm:text-base font-bold text-[#F59E0B] mt-1">Boredom Risk</p>
                    <p className="text-[10px] sm:text-xs text-[#020617]/40 mt-1 leading-relaxed hidden sm:block">High wellbeing, low output. Underutilised, role mismatch, or coasting. Need stretch & challenge.</p>
                  </div>

                  <div className="absolute top-[15%] right-[5%] text-center w-[30%]">
                    <span className="text-2xl sm:text-3xl">🔥</span>
                    <p className="text-sm sm:text-base font-bold text-[#EF4444] mt-1">Burnout Risk</p>
                    <p className="text-[10px] sm:text-xs text-[#020617]/40 mt-1 leading-relaxed hidden sm:block">High wellbeing + high output — but for how long? At-risk overperformers. Intervene before the crash.</p>
                  </div>

                  <div className="absolute bottom-[15%] left-[15%] text-center w-[30%]">
                    <span className="text-2xl sm:text-3xl">🚪</span>
                    <p className="text-sm sm:text-base font-bold text-[#DC2626] mt-1">Resignation Risk</p>
                    <p className="text-[10px] sm:text-xs text-[#020617]/40 mt-1 leading-relaxed hidden sm:block">Low wellbeing, low output. Disengaged, potentially job-searching. Urgent conversation needed.</p>
                  </div>

                  <div className="absolute bottom-[15%] right-[5%] text-center w-[30%]">
                    <span className="text-2xl sm:text-3xl">🎭</span>
                    <p className="text-sm sm:text-base font-bold text-[#8B5CF6] mt-1">Role Risk</p>
                    <p className="text-[10px] sm:text-xs text-[#020617]/40 mt-1 leading-relaxed hidden sm:block">Low wellbeing, high output. Performing through gritted teeth. Unsustainable. Likely to crash or quit suddenly.</p>
                  </div>

                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#3EA8AE] flex flex-col items-center justify-center text-white shadow-lg">
                    <p className="text-[8px] sm:text-[10px] uppercase tracking-widest opacity-70">Optimal</p>
                    <p className="text-xs sm:text-sm font-bold leading-tight text-center">Performance<br />Culture Zone</p>
                    <p className="text-xl sm:text-2xl font-bold mt-1">38%</p>
                  </div>

                  <div className="absolute top-[22%] left-[22%] w-2 h-2 rounded-full bg-[#F59E0B]/60" />
                  <div className="absolute top-[12%] left-[35%] w-2 h-2 rounded-full bg-[#F59E0B]/40" />
                  <div className="absolute top-[8%] right-[15%] w-2.5 h-2.5 rounded-full bg-[#EF4444]/60" />
                  <div className="absolute top-[12%] right-[22%] w-2 h-2 rounded-full bg-[#EF4444]/40" />
                  <div className="absolute top-[18%] right-[10%] w-2 h-2 rounded-full bg-[#EF4444]/50" />
                  <div className="absolute bottom-[22%] left-[22%] w-2 h-2 rounded-full bg-[#DC2626]/50" />
                  <div className="absolute bottom-[15%] left-[35%] w-2 h-2 rounded-full bg-[#DC2626]/40" />
                  <div className="absolute bottom-[22%] right-[15%] w-2.5 h-2.5 rounded-full bg-[#8B5CF6]/50" />
                  <div className="absolute bottom-[15%] right-[25%] w-2 h-2 rounded-full bg-[#8B5CF6]/40" />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-4 border-t border-[#020617]/5">
                  {[
                    { color: "#EF4444", label: "Burnout Risk" },
                    { color: "#F59E0B", label: "Boredom Risk" },
                    { color: "#DC2626", label: "Resignation Risk" },
                    { color: "#8B5CF6", label: "Role Risk" },
                    { color: "#3EA8AE", label: "Optimal" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-[#020617]/40">{item.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="rounded-2xl border border-[#3EA8AE]/20 bg-[#3EA8AE]/5 p-6 sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">💡</span>
                  <div>
                    <h4 className="text-base font-bold text-[#020617] mb-3">The Quadrant Insight</h4>
                    <p className="text-sm text-[#020617]/50 leading-relaxed">
                      The top-right quadrant is the most dangerous — and the most commonly missed. These are your highest performers who also report high wellbeing right now. But the trend data tells a different story: declining wellbeing scores week-on-week, increasing overtime, rising sick leave. Without Everperform's convergence of objective and subjective data, these individuals look like your best people. In reality, they're 8–12 weeks from burnout.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="text-center pb-4">
                <a href="https://www.everperform.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-[#6B8DD6] hover:text-[#6B8DD6]/80 transition-colors">
                  www.everperform.com <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AgentOrchestration() {
  const [activeAgent, setActiveAgent] = useState<string | null>(agentData[0].id);
  const [isHovering, setIsHovering] = useState(false);
  const radius = 240;
  const centerX = 300;
  const centerY = 300;

  useEffect(() => {
    if (isHovering) return;
    const interval = setInterval(() => {
      setActiveAgent((prev) => {
        const idx = agentData.findIndex((a) => a.id === prev);
        return agentData[(idx + 1) % agentData.length].id;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [isHovering]);

  return (
    <div className="relative">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[600px] aspect-square flex-shrink-0 mx-auto"
        >
          <svg viewBox="0 0 600 600" className="w-full h-full">
            {agentData.map((agent) => {
              const rad = (agent.angle * Math.PI) / 180;
              const ax = centerX + Math.cos(rad) * radius;
              const ay = centerY + Math.sin(rad) * radius;
              return (
                <g key={agent.id}>
                  <line
                    x1={centerX} y1={centerY} x2={ax} y2={ay}
                    stroke={agent.color}
                    strokeWidth={activeAgent === agent.id ? 1.5 : 0.6}
                    strokeOpacity={activeAgent === agent.id ? 0.5 : 0.15}
                    strokeDasharray={activeAgent === agent.id ? "none" : "4 4"}
                  />
                  {agentData.filter((a) => a.id !== agent.id).slice(0, 2).map((other) => {
                    const oRad = (other.angle * Math.PI) / 180;
                    const ox = centerX + Math.cos(oRad) * radius;
                    const oy = centerY + Math.sin(oRad) * radius;
                    return (
                      <line
                        key={`${agent.id}-${other.id}`}
                        x1={ax} y1={ay} x2={ox} y2={oy}
                        stroke="white"
                        strokeWidth={0.3}
                        strokeOpacity={0.04}
                      />
                    );
                  })}
                </g>
              );
            })}

            {agentData.map((agent) => {
              const rad = (agent.angle * Math.PI) / 180;
              const ax = centerX + Math.cos(rad) * radius;
              const ay = centerY + Math.sin(rad) * radius;
              const pulseRad = (agent.angle * Math.PI) / 180;
              const px = centerX + Math.cos(pulseRad) * (radius * 0.55);
              const py = centerY + Math.sin(pulseRad) * (radius * 0.55);
              return (
                <g key={`pulse-${agent.id}`}>
                  <circle cx={px} cy={py} r={2} fill={agent.color} fillOpacity={0.4}>
                    <animate attributeName="cx" values={`${ax};${centerX}`} dur="3s" repeatCount="indefinite" />
                    <animate attributeName="cy" values={`${ay};${centerY}`} dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0" dur="3s" repeatCount="indefinite" />
                  </circle>
                </g>
              );
            })}

            <circle cx={centerX} cy={centerY} r={58} fill="#635BFF" fillOpacity={0.04} />
            <circle cx={centerX} cy={centerY} r={48} fill="#635BFF" fillOpacity={0.08} stroke="#635BFF" strokeWidth={1} strokeOpacity={0.2} />
            <clipPath id="clip-eli-center">
              <circle cx={centerX} cy={centerY} r={42} />
            </clipPath>
            <image
              href={agentEli}
              x={centerX - 42}
              y={centerY - 42}
              width={84}
              height={84}
              clipPath="url(#clip-eli-center)"
            />
            <circle cx={centerX} cy={centerY} r={42} fill="transparent" stroke="#635BFF" strokeWidth={1.5} strokeOpacity={0.4} />
            <text x={centerX} y={centerY + 52} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize={14} fontWeight={700}>Eli</text>
            <text x={centerX} y={centerY + 63} textAnchor="middle" dominantBaseline="middle" fill="white" fillOpacity={0.3} fontSize={5} letterSpacing={1.5}>ORCHESTRATION</text>

            <defs>
              {agentData.map((agent) => {
                const rad = (agent.angle * Math.PI) / 180;
                const ax = centerX + Math.cos(rad) * radius;
                const ay = centerY + Math.sin(rad) * radius;
                return (
                  <clipPath key={`clip-${agent.id}`} id={`clip-${agent.id}`}>
                    <circle cx={ax} cy={ay} r={30} />
                  </clipPath>
                );
              })}
            </defs>

            {agentData.map((agent) => {
              const rad = (agent.angle * Math.PI) / 180;
              const ax = centerX + Math.cos(rad) * radius;
              const ay = centerY + Math.sin(rad) * radius;
              const isActive = activeAgent === agent.id;
              return (
                <g
                  key={`node-${agent.id}`}
                  onMouseEnter={() => { setIsHovering(true); setActiveAgent(agent.id); }}
                  onMouseLeave={() => { setIsHovering(false); }}
                  className="cursor-pointer"
                >
                  <circle cx={ax} cy={ay} r={isActive ? 38 : 34} fill={agent.color} fillOpacity={isActive ? 0.15 : 0.08} stroke={agent.color} strokeWidth={isActive ? 1.5 : 0.8} strokeOpacity={isActive ? 0.6 : 0.3} style={{ transition: "all 0.3s ease" }} />
                  <image
                    href={agent.avatar}
                    x={ax - 30}
                    y={ay - 30}
                    width={60}
                    height={60}
                    clipPath={`url(#clip-${agent.id})`}
                    style={{ transition: "all 0.3s ease" }}
                  />
                  <circle cx={ax} cy={ay} r={30} fill="transparent" stroke={agent.color} strokeWidth={isActive ? 1.5 : 0.5} strokeOpacity={isActive ? 0.6 : 0.2} style={{ transition: "all 0.3s ease" }} />
                  <text x={ax} y={ay + 38} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize={7} fontWeight={700}>{agent.name}</text>
                  <text x={ax} y={ay + 47} textAnchor="middle" dominantBaseline="middle" fill="white" fillOpacity={0.3} fontSize={4} letterSpacing={1}>{agent.label.replace(" Agent", "").toUpperCase()}</text>
                </g>
              );
            })}
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex-1 max-w-lg"
        >
          <div className="space-y-3">
            {agentData.map((agent) => {
              const Icon = agent.icon;
              const isActive = activeAgent === agent.id;
              return (
                <motion.div
                  key={agent.id}
                  onMouseEnter={() => { setIsHovering(true); setActiveAgent(agent.id); }}
                  onMouseLeave={() => { setIsHovering(false); }}
                  className={`flex items-start gap-3 rounded-xl border p-3 transition-all duration-300 cursor-default ${
                    isActive
                      ? "border-white/15 bg-white/[0.05]"
                      : "border-[#020617]/5 bg-transparent"
                  }`}
                  data-testid={`agent-card-${agent.id}`}
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 mt-0.5 border border-[#020617]/10" style={{ boxShadow: `0 0 12px ${agent.color}20` }}>
                    <img src={agent.avatar} alt={agent.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-xs font-bold text-[#020617]">{agent.name}</p>
                      <span className="text-[10px] text-[#020617]/25 uppercase tracking-wider">{agent.label}</span>
                    </div>
                    <p className="text-[11px] text-[#020617]/35 leading-relaxed">{agent.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const partnerLogos = [
  {
    name: "AFL",
    icon: (
      <svg viewBox="0 0 100 60" className="h-9 md:h-12 w-auto fill-[#020617]/40">
        <ellipse cx="50" cy="30" rx="28" ry="22" fill="none" stroke="currentColor" strokeWidth="4" className="stroke-[#020617]/40" />
        <text x="50" y="36" textAnchor="middle" fontSize="20" fontWeight="bold" className="fill-[#020617]/40">AFL</text>
      </svg>
    ),
  },
  {
    name: "Olympics",
    icon: (
      <svg viewBox="0 0 120 50" className="h-9 md:h-12 w-auto">
        <circle cx="20" cy="20" r="12" fill="none" strokeWidth="3" className="stroke-[#020617]/40" />
        <circle cx="45" cy="20" r="12" fill="none" strokeWidth="3" className="stroke-[#020617]/40" />
        <circle cx="70" cy="20" r="12" fill="none" strokeWidth="3" className="stroke-[#020617]/40" />
        <circle cx="32" cy="32" r="12" fill="none" strokeWidth="3" className="stroke-[#020617]/40" />
        <circle cx="57" cy="32" r="12" fill="none" strokeWidth="3" className="stroke-[#020617]/40" />
      </svg>
    ),
  },
  {
    name: "Formula 1",
    icon: (
      <SiF1 className="h-9 md:h-12 w-auto text-[#020617]/40" />
    ),
  },
  {
    name: "Microsoft",
    icon: (
      <svg viewBox="0 0 23 23" className="h-8 md:h-11 w-auto fill-[#020617]/40">
        <rect x="0" y="0" width="11" height="11" />
        <rect x="12" y="0" width="11" height="11" />
        <rect x="0" y="12" width="11" height="11" />
        <rect x="12" y="12" width="11" height="11" />
      </svg>
    ),
  },
  {
    name: "ANZ",
    icon: (
      <img src="/anz-logo.png" alt="ANZ" className="h-8 md:h-11 w-auto object-contain brightness-0 invert opacity-50" />
    ),
  },
  {
    name: "Google AI",
    icon: (
      <img src="/google-ai-logo.png" alt="Google AI" className="h-8 md:h-11 w-auto object-contain brightness-0 invert opacity-50" />
    ),
  },
  {
    name: "Airbus",
    icon: (
      <SiAirbus className="h-9 md:h-12 w-auto text-[#020617]/40" />
    ),
  },
  {
    name: "UCI",
    icon: (
      <svg viewBox="0 0 60 30" className="h-8 md:h-11 w-auto">
        <text x="0" y="24" fontSize="26" fontWeight="900" letterSpacing="3" className="fill-[#020617]/40" fontFamily="sans-serif">UCI</text>
      </svg>
    ),
  },
  {
    name: "VIS",
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 md:h-12 w-auto fill-[#020617]/40">
        <path d="M20 2 L24 18 L38 18 L27 27 L31 38 L20 31 L9 38 L13 27 L2 18 L16 18 Z" />
      </svg>
    ),
  },
  {
    name: "Carlton FC",
    icon: (
      <img src="/carlton-fc-logo.png" alt="Carlton FC" className="h-9 md:h-12 w-auto object-contain brightness-0 invert opacity-50" />
    ),
  },
  {
    name: "Tour de France",
    icon: (
      <img src="/tour-de-france-logo.png" alt="Tour de France" className="h-9 md:h-12 w-auto object-contain brightness-0 invert opacity-50" />
    ),
  },
  {
    name: "CommBank",
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 md:h-12 w-auto fill-[#020617]/40">
        <polygon points="20,2 38,20 20,38 2,20" />
      </svg>
    ),
  },
  {
    name: "Google AI",
    icon: (
      <img src="/google-ai-logo.png" alt="Google AI" className="h-8 md:h-11 w-auto object-contain brightness-0 invert opacity-50" />
    ),
  },
];

function EliCTASection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", company: "" });
  const [submitted, setSubmitted] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data: { name: string; email: string; company?: string }) => {
      const res = await apiRequest("POST", "/api/eli-waitlist", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({ title: "You're on the list", description: "We'll be in touch soon." });
    },
    onError: () => {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    mutation.mutate({ name: formData.name, email: formData.email, company: formData.company || undefined });
  };

  return (
    <section className="relative py-20 sm:py-32 md:py-40" data-testid="section-eli-cta">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#635BFF]/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-none mx-auto px-4 sm:px-6 text-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#020617]/25 mb-4">The Start</p>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-[#020617] mb-8 leading-[1.2]" data-testid="text-stealth-statement">
            Working in stealth, building together.<span className="block mt-3">For the best leaders, teams and brands whose sole focus is on a high performance culture.</span>
          </h2>

          <p className="text-lg md:text-xl text-[#6B8DD6] mb-6 font-medium">
            We make it easier to become a high performance culture.
          </p>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="py-8"
                data-testid="text-waitlist-success"
              >
                <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <p className="text-lg text-[#020617]/80 font-medium">You're on the list.</p>
                <p className="text-sm text-[#020617]/35 mt-2">We'll be in touch soon.</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                onSubmit={handleSubmit}
                className="w-full max-w-5xl mx-auto"
                data-testid="form-eli-waitlist"
              >
                <div className="flex flex-col md:flex-row gap-3 w-full">
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className="bg-white/[0.05] border-[#020617]/10 text-[#020617] placeholder:text-[#020617]/25 h-12 rounded-xl focus:border-[#635BFF]/50 focus:ring-[#635BFF]/20 flex-1"
                    data-testid="input-waitlist-name"
                  />
                  <Input
                    type="email"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    required
                    className="bg-white/[0.05] border-[#020617]/10 text-[#020617] placeholder:text-[#020617]/25 h-12 rounded-xl focus:border-[#635BFF]/50 focus:ring-[#635BFF]/20 flex-1"
                    data-testid="input-waitlist-email"
                  />
                  <Input
                    type="text"
                    placeholder="Company (optional)"
                    value={formData.company}
                    onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                    className="bg-white/[0.05] border-[#020617]/10 text-[#020617] placeholder:text-[#020617]/25 h-12 rounded-xl focus:border-[#635BFF]/50 focus:ring-[#635BFF]/20 flex-1"
                    data-testid="input-waitlist-company"
                  />
                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-12 h-12 rounded-lg bg-[#3EA8AE] flex items-center justify-center flex-shrink-0 hover:bg-[#3EA8AE]/80 transition-colors disabled:opacity-50"
                    data-testid="button-eli-cta"
                  >
                    <Send className="h-4 w-4 text-[#020617]" />
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-16 sm:mt-32 md:mt-40 mb-8 sm:mb-12 overflow-hidden pointer-events-none">
        <div className="flex animate-marquee" data-testid="marquee-logos">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex items-end gap-0 flex-shrink-0">
              {partnerLogos.map((partner, i) => (
                <div key={`${setIdx}-${i}`} className="flex flex-col items-center justify-end flex-shrink-0 w-28 md:w-36 mx-2 md:mx-4">
                  <div className="h-8 md:h-10 flex items-center justify-center mb-2">
                    {partner.icon}
                  </div>
                  <span className="text-[#020617]/15 text-[9px] md:text-[10px] font-medium tracking-[0.15em] uppercase whitespace-nowrap">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-16 sm:mb-32 md:mb-40 overflow-hidden pointer-events-none">
        <div className="flex animate-marquee-reverse" data-testid="marquee-accreditations">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex items-center gap-0 flex-shrink-0">
              {[
                "ISO 13485 — Medical device quality management",
                "ISO 9001 — Quality and operational standards",
                "ISO 27001 — Information security and data protection",
                "ARTG (Australia) — TGA listed Class IIb medical device",
                "MEDSAFE (New Zealand) — Approved for clinical use",
                "CE Mark (Europe) — EU health and safety compliance",
                "FDA (United States) — currently processing approval",
              ].map((cert, i) => (
                <div key={`${setIdx}-${i}`} className="flex items-center gap-2 flex-shrink-0 mx-2 md:mx-4">
                  <CheckCircle className="w-3.5 h-3.5 text-[#6B8DD6] flex-shrink-0" />
                  <span className="text-[#020617]/40 text-sm md:text-base font-medium whitespace-nowrap">
                    {cert}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type AccessCode = {
  id: string;
  code: string;
  label: string | null;
  isActive: boolean | null;
  createdAt: Date | null;
};

type AccessLogEntry = {
  id: string;
  codeId: string;
  codeValue: string;
  email: string;
  accessedAt: Date | null;
};

function EliAccessGate({ onUnlock }: { onUnlock: (isAdmin?: boolean) => void }) {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !code) {
      setError("Please enter both email and access code");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/eli-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, email }),
      });
      const data = await res.json();
      if (data.success && data.token) {
        localStorage.setItem("eli_access_token", data.token);
        onUnlock(data.isAdmin);
      } else {
        setError(data.error || "Invalid access code");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#ECF1FF] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-[#3EA8AE]/20 rounded-full blur-[120px]" />
        <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] bg-[#E8D5C4]/40 rounded-full blur-[100px]" />
        <div className="absolute bottom-[15%] left-[20%] w-[600px] h-[600px] bg-[#635BFF]/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[5%] right-[5%] w-[350px] h-[350px] bg-[#D4B896]/30 rounded-full blur-[100px]" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-2xl text-center"
      >
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold tracking-tight mb-0" data-testid="text-gate-title">
          <span className="bg-gradient-to-r from-[#020617] via-[#020617] to-[#020617]/60 bg-clip-text text-transparent">Eli</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl font-medium text-[#6B8DD6] -mt-2 mb-6 tracking-[0.15em] text-center" style={{ paddingLeft: '0.15em' }}>for teams</p>
        <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#020617]/40 mb-4 tracking-tight">Connected data. Instant insight. Sustainable performance.</p>
        <p className="text-[#020617]/30 text-sm mb-10">Enter your access code to continue</p>

        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-white/60 border border-[#020617]/10 rounded-xl px-4 py-3 text-[#020617] text-sm placeholder:text-[#020617]/30 focus:outline-none focus:border-[#3831FA]/40"
            data-testid="input-gate-email"
          />
          <input
            type="text"
            placeholder="Access code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 bg-white/60 border border-[#020617]/10 rounded-xl px-4 py-3 text-[#020617] text-sm placeholder:text-[#020617]/30 focus:outline-none focus:border-[#3831FA]/40"
            data-testid="input-gate-code"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-10 h-10 rounded-full bg-[#3831FA] flex items-center justify-center flex-shrink-0 hover:bg-[#3831FA]/80 transition-colors disabled:opacity-50"
            data-testid="button-gate-submit"
          >
            <Send className="h-4 w-4 text-[#020617]" />
          </button>
        </form>
        {error && <p className="text-red-500 text-xs mt-3 text-center" data-testid="text-gate-error">{error}</p>}
      </motion.div>
    </div>
  );
}

function EliAdminPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [masterPassword, setMasterPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [codes, setCodes] = useState<AccessCode[]>([]);
  const [logs, setLogs] = useState<AccessLogEntry[]>([]);
  const [newCode, setNewCode] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [waitlist, setWaitlist] = useState<{ id: string; name: string; email: string; company: string | null; createdAt: string | null }[]>([]);
  type WhgMeeting = {
    id: string;
    name: string;
    role: string;
    email: string;
    phone: string | null;
    preferredDates: string;
    notes: string | null;
    source: string | null;
    createdAt: string | null;
  };
  const [whgMeetings, setWhgMeetings] = useState<WhgMeeting[]>([]);
  const [whgSourceFilter, setWhgSourceFilter] = useState<"all" | "eveda" | "defence">("all");
  const [whgDateFrom, setWhgDateFrom] = useState("");
  const [whgDateTo, setWhgDateTo] = useState("");
  const [whgSearch, setWhgSearch] = useState("");

  const filterWhgMeetings = (rows: WhgMeeting[]) => {
    const fromMs = whgDateFrom ? new Date(whgDateFrom + "T00:00:00").getTime() : null;
    const toMs = whgDateTo ? new Date(whgDateTo + "T23:59:59.999").getTime() : null;
    const q = whgSearch.trim().toLowerCase();
    return rows.filter((m) => {
      if (whgSourceFilter !== "all" && (m.source ?? "eveda") !== whgSourceFilter) return false;
      if (fromMs !== null || toMs !== null) {
        const ts = m.createdAt ? new Date(m.createdAt).getTime() : NaN;
        if (Number.isNaN(ts)) return false;
        if (fromMs !== null && ts < fromMs) return false;
        if (toMs !== null && ts > toMs) return false;
      }
      if (q) {
        const hay = `${m.name ?? ""} ${m.role ?? ""} ${m.email ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const downloadWhgCsv = (rows: WhgMeeting[], filter: "all" | "eveda" | "defence") => {
    const escape = (val: unknown) => {
      let s = val === null || val === undefined ? "" : String(val);
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const headers = ["name", "role", "email", "phone", "source", "preferredDates", "notes", "createdAt"];
    const lines = [headers.join(",")];
    for (const m of rows) {
      lines.push([
        escape(m.name),
        escape(m.role),
        escape(m.email),
        escape(m.phone ?? ""),
        escape(m.source ?? "eveda"),
        escape(m.preferredDates),
        escape(m.notes ?? ""),
        escape(m.createdAt ?? ""),
      ].join(","));
    }
    const csv = lines.join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const ts = new Date().toISOString().replace(/[:.]/g, "-");
    a.href = url;
    a.download = `whg-meetings-${filter}-${ts}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const [activeTab, setActiveTab] = useState<"codes" | "logs" | "registrations" | "whg-meetings">("codes");

  const headers = { "Content-Type": "application/json", "x-master-password": masterPassword };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/eli-admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ masterPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        fetchCodes();
        fetchLogs();
        fetchWaitlist();
        fetchWhgMeetings();
      } else {
        setAuthError("Invalid master password");
      }
    } catch {
      setAuthError("Something went wrong");
    }
  };

  const fetchCodes = async () => {
    try {
      const res = await fetch("/api/eli-admin/codes", { headers });
      const data = await res.json();
      setCodes(data);
    } catch {}
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch("/api/eli-admin/logs", { headers });
      const data = await res.json();
      setLogs(data);
    } catch {}
  };

  const fetchWaitlist = async () => {
    try {
      const res = await fetch("/api/eli-admin/waitlist", { headers });
      const data = await res.json();
      setWaitlist(data);
    } catch {}
  };

  const fetchWhgMeetings = async () => {
    try {
      const res = await fetch("/api/eli-admin/whg-meetings", { headers });
      const data = await res.json();
      setWhgMeetings(Array.isArray(data) ? data : []);
    } catch {}
  };

  const handleAddCode = async () => {
    if (!newCode) return;
    try {
      await fetch("/api/eli-admin/codes", {
        method: "POST",
        headers,
        body: JSON.stringify({ code: newCode, label: newLabel || null }),
      });
      setNewCode("");
      setNewLabel("");
      fetchCodes();
    } catch {}
  };

  const handleToggleCode = async (id: string, isActive: boolean | null) => {
    try {
      await fetch(`/api/eli-admin/codes/${id}`, {
        method: "PUT",
        headers,
        body: JSON.stringify({ isActive: !isActive }),
      });
      fetchCodes();
    } catch {}
  };

  const handleDeleteCode = async (id: string) => {
    try {
      await fetch(`/api/eli-admin/codes/${id}`, { method: "DELETE", headers });
      fetchCodes();
    } catch {}
  };

  const handleClose = () => {
    setIsAuthenticated(false);
    setMasterPassword("");
    setAuthError("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#0a0a0a] border border-[#020617]/10 rounded-xl w-full max-w-lg max-h-[85vh] overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#020617]/10">
          <h2 className="text-white text-sm font-medium">Admin Panel</h2>
          <button onClick={handleClose} className="text-[#020617]/35 hover:text-[#020617]/60 transition-colors" data-testid="button-admin-close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {!isAuthenticated ? (
            <form onSubmit={handleAuth} className="space-y-3">
              <p className="text-[#020617]/35 text-xs mb-4">Enter master password to manage access codes</p>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Master password"
                  value={masterPassword}
                  onChange={(e) => setMasterPassword(e.target.value)}
                  className="w-full bg-[#020617]/5 border border-[#020617]/10 rounded-lg px-4 py-3 pr-10 text-[#020617] text-sm placeholder:text-[#020617]/25 focus:outline-none focus:border-[#020617]/15"
                  data-testid="input-admin-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#020617]/25 hover:text-[#020617]/40"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {authError && <p className="text-red-400 text-xs">{authError}</p>}
              <button
                type="submit"
                className="w-full bg-white/10 hover:bg-white/15 border border-[#020617]/10 rounded-lg px-4 py-2.5 text-[#020617] text-sm font-medium transition-colors"
                data-testid="button-admin-auth"
              >
                Authenticate
              </button>
            </form>
          ) : (
            <>
              <div className="flex gap-2 mb-5">
                <button
                  onClick={() => setActiveTab("codes")}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${activeTab === "codes" ? "bg-white/10 text-[#020617]" : "text-[#020617]/35 hover:text-[#020617]/50"}`}
                  data-testid="button-tab-codes"
                >
                  Access Codes ({codes.length}/5)
                </button>
                <button
                  onClick={() => { setActiveTab("logs"); fetchLogs(); }}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${activeTab === "logs" ? "bg-white/10 text-[#020617]" : "text-[#020617]/35 hover:text-[#020617]/50"}`}
                  data-testid="button-tab-logs"
                >
                  Access Log
                </button>
                <button
                  onClick={() => { setActiveTab("registrations"); fetchWaitlist(); }}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${activeTab === "registrations" ? "bg-white/10 text-[#020617]" : "text-[#020617]/35 hover:text-[#020617]/50"}`}
                  data-testid="button-tab-registrations"
                >
                  Registrations ({waitlist.length})
                </button>
                <button
                  onClick={() => { setActiveTab("whg-meetings"); fetchWhgMeetings(); }}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${activeTab === "whg-meetings" ? "bg-white/10 text-[#020617]" : "text-[#020617]/35 hover:text-[#020617]/50"}`}
                  data-testid="button-tab-whg-meetings"
                >
                  WHG Meetings ({whgMeetings.length})
                </button>
              </div>

              {activeTab === "codes" && (
                <div className="space-y-3">
                  {codes.map((c) => (
                    <div key={c.id} className="flex items-center gap-2 bg-[#020617]/5 border border-[#020617]/10 rounded-lg px-3 py-2.5" data-testid={`code-item-${c.id}`}>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-mono truncate">{c.code}</p>
                        {c.label && <p className="text-[#020617]/25 text-xs truncate">{c.label}</p>}
                      </div>
                      <button
                        onClick={() => handleToggleCode(c.id, c.isActive)}
                        className={`text-xs px-2 py-1 rounded transition-colors ${c.isActive ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}
                        data-testid={`button-toggle-${c.id}`}
                      >
                        {c.isActive ? "Active" : "Inactive"}
                      </button>
                      <button
                        onClick={() => handleDeleteCode(c.id)}
                        className="text-[#020617]/15 hover:text-red-400 transition-colors"
                        data-testid={`button-delete-${c.id}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}

                  {codes.length < 5 && (
                    <div className="border border-dashed border-[#020617]/10 rounded-lg p-3 space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="New code"
                          value={newCode}
                          onChange={(e) => setNewCode(e.target.value)}
                          className="flex-1 bg-[#020617]/5 border border-[#020617]/10 rounded-lg px-3 py-2 text-[#020617] text-xs placeholder:text-[#020617]/25 focus:outline-none focus:border-[#020617]/15"
                          data-testid="input-new-code"
                        />
                        <input
                          type="text"
                          placeholder="Label (optional)"
                          value={newLabel}
                          onChange={(e) => setNewLabel(e.target.value)}
                          className="flex-1 bg-[#020617]/5 border border-[#020617]/10 rounded-lg px-3 py-2 text-[#020617] text-xs placeholder:text-[#020617]/25 focus:outline-none focus:border-[#020617]/15"
                          data-testid="input-new-label"
                        />
                      </div>
                      <button
                        onClick={handleAddCode}
                        className="w-full flex items-center justify-center gap-1.5 bg-[#020617]/5 hover:bg-white/10 border border-[#020617]/10 rounded-lg px-3 py-2 text-[#020617]/40 text-xs transition-colors"
                        data-testid="button-add-code"
                      >
                        <Plus className="h-3 w-3" /> Add Code
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "logs" && (
                <div className="space-y-1">
                  {logs.length === 0 ? (
                    <p className="text-[#020617]/25 text-xs text-center py-8">No access logs yet</p>
                  ) : (
                    logs.map((log) => (
                      <div key={log.id} className="flex items-center justify-between bg-[#020617]/5 border border-[#020617]/10 rounded-lg px-3 py-2" data-testid={`log-item-${log.id}`}>
                        <div className="min-w-0">
                          <p className="text-white text-xs truncate">{log.email}</p>
                          <p className="text-[#020617]/25 text-[10px] font-mono">{log.codeValue}</p>
                        </div>
                        <p className="text-[#020617]/15 text-[10px] whitespace-nowrap ml-2">
                          {log.accessedAt ? new Date(log.accessedAt).toLocaleString() : "—"}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === "whg-meetings" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex gap-1" data-testid="whg-source-filter">
                      {(["all", "eveda", "defence"] as const).map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setWhgSourceFilter(opt)}
                          className={`text-[10px] px-2 py-1 rounded uppercase tracking-wider transition-colors ${whgSourceFilter === opt ? "bg-white/15 text-[#020617]" : "bg-[#020617]/5 text-[#020617]/40 hover:text-[#020617]/60"}`}
                          data-testid={`button-whg-filter-${opt}`}
                        >
                          {opt === "all" ? `All (${whgMeetings.length})` : `${opt} (${whgMeetings.filter((m) => (m.source ?? "eveda") === opt).length})`}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => downloadWhgCsv(filterWhgMeetings(whgMeetings), whgSourceFilter)}
                      disabled={filterWhgMeetings(whgMeetings).length === 0}
                      className="text-[10px] px-2 py-1 rounded uppercase tracking-wider transition-colors bg-[#3EA8AE]/15 text-[#3EA8AE] hover:bg-[#3EA8AE]/25 disabled:opacity-30 disabled:cursor-not-allowed"
                      data-testid="button-whg-download-csv"
                    >
                      Download CSV
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <input
                      type="date"
                      value={whgDateFrom}
                      onChange={(e) => setWhgDateFrom(e.target.value)}
                      className="bg-[#020617]/5 border border-[#020617]/10 rounded px-2 py-1 text-[10px] text-[#020617] focus:outline-none focus:border-[#020617]/15"
                      aria-label="Date from"
                      data-testid="input-whg-date-from"
                    />
                    <span className="text-[#020617]/25 text-[10px]">to</span>
                    <input
                      type="date"
                      value={whgDateTo}
                      onChange={(e) => setWhgDateTo(e.target.value)}
                      className="bg-[#020617]/5 border border-[#020617]/10 rounded px-2 py-1 text-[10px] text-[#020617] focus:outline-none focus:border-[#020617]/15"
                      aria-label="Date to"
                      data-testid="input-whg-date-to"
                    />
                    <input
                      type="text"
                      placeholder="Search name, role, email"
                      value={whgSearch}
                      onChange={(e) => setWhgSearch(e.target.value)}
                      className="flex-1 min-w-[140px] bg-[#020617]/5 border border-[#020617]/10 rounded px-2 py-1 text-[10px] text-[#020617] placeholder:text-[#020617]/25 focus:outline-none focus:border-[#020617]/15"
                      data-testid="input-whg-search"
                    />
                    {(whgDateFrom || whgDateTo || whgSearch) && (
                      <button
                        onClick={() => { setWhgDateFrom(""); setWhgDateTo(""); setWhgSearch(""); }}
                        className="text-[10px] px-2 py-1 rounded uppercase tracking-wider transition-colors bg-[#020617]/5 text-[#020617]/40 hover:text-[#020617]/60"
                        data-testid="button-whg-clear-filters"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  {(() => {
                    const filtered = filterWhgMeetings(whgMeetings);
                    if (filtered.length === 0) {
                      return <p className="text-[#020617]/25 text-xs text-center py-8" data-testid="text-whg-empty">No WHG meeting requests yet</p>;
                    }
                    return filtered.map((m) => {
                      const src = (m.source ?? "eveda") as string;
                      const isDefence = src === "defence";
                      return (
                        <div
                          key={m.id}
                          className="bg-[#020617]/5 border border-[#020617]/10 rounded-lg px-3 py-2.5"
                          data-testid={`whg-meeting-${m.id}`}
                        >
                          <div className="flex items-center justify-between mb-1 gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <p className="text-white text-xs font-medium truncate" data-testid={`text-whg-name-${m.id}`}>{m.name}</p>
                              <span
                                className={`text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded ${isDefence ? "bg-[#d4af37]/20 text-[#d4af37]" : "bg-[#3EA8AE]/20 text-[#3EA8AE]"}`}
                                data-testid={`badge-whg-source-${m.id}`}
                              >
                                {src}
                              </span>
                            </div>
                            <p className="text-[#020617]/15 text-[10px] whitespace-nowrap">
                              {m.createdAt ? new Date(m.createdAt).toLocaleString() : "—"}
                            </p>
                          </div>
                          <p className="text-[#020617]/40 text-[10px] mb-0.5">{m.role}</p>
                          <p className="text-[#3EA8AE] text-xs truncate">{m.email}</p>
                          {m.phone && <p className="text-[#020617]/30 text-[10px] mt-0.5">{m.phone}</p>}
                          <p className="text-[#020617]/35 text-[10px] mt-1"><span className="text-[#020617]/25">Preferred:</span> {m.preferredDates}</p>
                          {m.notes && <p className="text-[#020617]/30 text-[10px] mt-1 whitespace-pre-wrap break-words">{m.notes}</p>}
                        </div>
                      );
                    });
                  })()}
                </div>
              )}

              {activeTab === "registrations" && (
                <div className="space-y-1">
                  {waitlist.length === 0 ? (
                    <p className="text-[#020617]/25 text-xs text-center py-8">No registrations yet</p>
                  ) : (
                    waitlist.map((entry) => (
                      <div key={entry.id} className="bg-[#020617]/5 border border-[#020617]/10 rounded-lg px-3 py-2.5" data-testid={`waitlist-item-${entry.id}`}>
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-white text-xs font-medium truncate">{entry.name}</p>
                          <p className="text-[#020617]/15 text-[10px] whitespace-nowrap ml-2">
                            {entry.createdAt ? new Date(entry.createdAt).toLocaleString() : "—"}
                          </p>
                        </div>
                        <p className="text-[#3EA8AE] text-xs truncate">{entry.email}</p>
                        {entry.company && <p className="text-[#020617]/25 text-[10px] mt-0.5">{entry.company}</p>}
                      </div>
                    ))
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function EliTeams() {
  useEffect(() => {
    const root = document.documentElement;
    const hadDark = root.classList.contains("dark");
    root.classList.remove("dark");
    const prevBodyBg = document.body.style.backgroundColor;
    const prevRootBg = root.style.backgroundColor;
    document.body.style.backgroundColor = "#ECF1FF";
    root.style.backgroundColor = "#ECF1FF";
    return () => {
      if (hadDark) root.classList.add("dark");
      document.body.style.backgroundColor = prevBodyBg;
      root.style.backgroundColor = prevRootBg;
    };
  }, []);

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("eli_access_token");
    if (!token) {
      setIsChecking(false);
      return;
    }
    fetch("/api/eli-verify-token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.valid) {
          setIsUnlocked(true);
        } else {
          localStorage.removeItem("eli_access_token");
        }
      })
      .catch(() => {
        localStorage.removeItem("eli_access_token");
      })
      .finally(() => setIsChecking(false));
  }, []);

  if (isChecking) {
    return <div className="min-h-screen bg-[#ECF1FF]" />;
  }

  if (!isUnlocked) {
    return (
      <>
        <EliAccessGate onUnlock={(isAdmin) => { setIsUnlocked(true); if (isAdmin) setAdminOpen(true); }} />
        <div className="fixed top-4 right-4 z-50 flex items-center gap-3">
          <Link href="/eli/perform" className="text-[#020617]/10 hover:text-[#020617]/30 transition-colors" data-testid="link-eli-perform" aria-label="Perform">
            <Smartphone className="h-4 w-4" />
          </Link>
          <Link href="/eli" className="text-[#020617]/10 hover:text-[#020617]/30 transition-colors" data-testid="link-eli-main" aria-label="Eli">
            <User className="h-4 w-4" />
          </Link>
          <button
            onClick={() => setAdminOpen(true)}
            className="text-[#020617]/10 hover:text-[#020617]/30 transition-colors"
            data-testid="button-admin-key"
            aria-label="Admin"
          >
            <KeyRound className="h-4 w-4" />
          </button>
        </div>
        <EliAdminPanel isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#ECF1FF] text-[#020617] overflow-x-hidden relative">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-[#3EA8AE]/20 rounded-full blur-[120px]" />
        <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] bg-[#E8D5C4]/40 rounded-full blur-[100px]" />
        <div className="absolute bottom-[15%] left-[20%] w-[600px] h-[600px] bg-[#635BFF]/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[5%] right-[5%] w-[350px] h-[350px] bg-[#D4B896]/30 rounded-full blur-[100px]" />
        <div className="absolute top-[60%] left-[50%] w-[300px] h-[300px] bg-[#6B8DD6]/15 rounded-full blur-[100px]" />
      </div>
      <header className="fixed top-0 z-50 w-full bg-[#ECF1FF]/80 backdrop-blur-md border-b border-[#020617]/5">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 shrink-0" data-testid="link-eli-logo">
            <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
            <span className="text-xs font-normal tracking-[0.2em] text-[#020617]/40 uppercase">Everperform</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/eli/perform" className="text-[#020617]/20 hover:text-[#020617]/50 transition-colors" data-testid="link-eli-perform-main" aria-label="Perform">
              <Smartphone className="h-4 w-4" />
            </Link>
            <Link href="/eli" className="text-[#020617]/20 hover:text-[#020617]/50 transition-colors" data-testid="link-eli-main" aria-label="Eli">
              <User className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setAdminOpen(true)}
              className="text-[#020617]/20 hover:text-[#020617]/50 transition-colors"
              data-testid="button-admin-key-main"
              aria-label="Admin"
            >
              <KeyRound className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>
      <EliAdminPanel isOpen={adminOpen} onClose={() => setAdminOpen(false)} />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-eli-hero">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#635BFF]/8 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#3EA8AE]/6 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-[#6B8DD6]/6 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl sm:text-7xl md:text-9xl font-bold tracking-tight mb-6"
            data-testid="text-eli-heading"
          >
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#3B82F6] bg-clip-text text-transparent">
              Eli
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-base sm:text-lg md:text-xl font-medium text-[#6B8DD6] -mt-7 mb-6 tracking-[0.15em] text-center"
            style={{ paddingLeft: '0.15em' }}
            data-testid="text-eli-for-teams"
          >
            for teams
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg sm:text-xl md:text-2xl font-medium text-[#020617]/40 mb-4 tracking-tight"
            data-testid="text-eli-tagline"
          >
            Connected data. Instant insight. Sustainable performance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16 flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 rounded-full border-2 border-[#020617]/15 flex items-start justify-center pt-2"
            >
              <div className="w-1 h-2 rounded-full bg-white/40" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 sm:py-32 md:py-40 overflow-hidden" data-testid="section-eli-problem">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.2em] text-[#020617]/25 mb-4">
              The Problem
            </motion.p>
            <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#020617] mb-4 leading-tight">
              Compounding pressures cause stress and by the time the signals are obvious, the damage is done.
            </motion.h2>
            <p className="text-lg md:text-xl text-[#6B8DD6] font-medium mb-8">
              Keeping up with change and asking for more from your people creates risks.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 sm:py-32 md:py-40 overflow-hidden" data-testid="section-eli-convergence">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.2em] text-[#020617]/25 mb-4">
              The Foundation
            </motion.p>
            <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-[#020617] mb-6">
              Two worlds.<br />One intelligence.
            </motion.h2>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-lg text-[#020617]/40 max-w-xl mx-auto" data-testid="text-convergence-description">
              Eli is born from the convergence of medical diagnostics and performance intelligence.
            </motion.p>
          </motion.div>

          <FoundationCards />
        </div>
      </section>

      <section className="relative py-20 sm:py-32 md:py-40 overflow-hidden" data-testid="section-eli-partners">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.2em] text-[#020617]/25 mb-4">
              The Partners
            </motion.p>
            <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-[#020617] mb-6">
              Two worlds.<br />Expert services. One intelligence.
            </motion.h2>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-lg text-[#020617]/40 max-w-xl mx-auto" data-testid="text-partners-description">
              Eli&apos;s partners create the convergence of medical diagnostics and risk intelligence.
            </motion.p>
          </motion.div>

          <ConvergenceCards />

        </div>
      </section>

      <section className="relative py-20 sm:py-32 md:py-40" data-testid="section-eli-product">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#635BFF]/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.2em] text-[#020617]/25 mb-4">
              The Platform
            </motion.p>
            <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-[#020617] mb-6">
              Every signal. Every source. One view.
            </motion.h2>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-lg text-[#020617]/40 max-w-none w-full leading-relaxed" data-testid="text-platform-description">
              Eli connects wearables, diagnostics, sentiment, performance targets, and compliance data into a single intelligence layer — so you see the complete picture, instantly.
            </motion.p>
          </motion.div>

          <PhoneCarousel />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3 md:gap-4"
          >
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#020617]/10 bg-[#020617]/[0.03]"
                data-testid={`pill-capability-${cap.label.toLowerCase()}`}
              >
                <cap.icon className="h-3.5 w-3.5 text-[#020617]/40" />
                <span className="text-xs text-[#020617]/50 font-medium">{cap.label}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col items-center mt-16"
          >
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#635BFF]/30 bg-[#635BFF]/10 mb-6">
              <img src={agentEli} alt="Eli" className="w-5 h-5 rounded-full object-cover" />
              <span className="text-sm font-semibold text-[#020617]">AI Engine</span>
              <span className="text-xs text-[#020617]/35 ml-1">: Let Eli do the work for you</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl" data-testid="platform-agent-pills">
              {agentData.map((agent) => {
                const Icon = agent.icon;
                return (
                  <div
                    key={agent.id}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#020617]/10 bg-[#020617]/[0.03]"
                  >
                    <img src={agent.avatar} alt={agent.name} className="w-4 h-4 rounded-full object-cover" />
                    <span className="text-xs text-[#020617]/40">{agent.name}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 sm:py-32 md:py-40" data-testid="section-eli-manifesto">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#6B8DD6]/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-[#020617]/25 mb-4">
              The Manifesto
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-[#020617] mb-5">
              What is performance?
            </h2>
            <p className="text-lg md:text-xl text-[#020617]/35 leading-relaxed">
              24 years in the making. Over $12m dollars spent. 100+ years of experience converging to solve one problem.
            </p>
          </motion.div>

          <ManifestoContent />
        </div>
      </section>

      <section className="relative py-20 sm:py-32 md:py-40 overflow-hidden" data-testid="section-eli-landscape">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-[#020617]/25 mb-4">
              The Landscape
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#020617] mb-4 leading-tight">
              Wellbeing-Led. Performance-Driven.
            </h2>
            <p className="text-lg text-[#020617]/40 max-w-2xl mx-auto leading-relaxed">
              A structured framework for building high-performance cultures that are measurable, scalable, and built to survive AI-era disruption.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 mb-10"
          >
            {[
              { value: "+8–10%", label: "Profit from same headcount" },
              { value: "+20%", label: "Productivity increase" },
              { value: "–31%", label: "Reduction in critical risk signals" },
              { value: "+9%", label: "Engagement improvement" },
              { value: "300%", label: "Potential productivity uplift (3yr horizon)" },
              { value: "7%", label: "Overall safety signal decline" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-3 rounded-xl bg-[#1e293b] text-white">
                <p className="text-lg sm:text-xl font-bold text-[#6B8DD6]">{stat.value}</p>
                <p className="text-[10px] sm:text-xs text-white/50 leading-tight mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-[#020617]/10 bg-[#020617]/[0.03] p-5 sm:p-8"
            >
              <h3 className="text-lg font-bold text-[#020617] mb-2">The Headwinds</h3>
              <div className="space-y-4 mt-4">
                {[
                  { icon: "🤖", title: "AI Transition", desc: "30–50% of tasks face automation. Who do you keep, grow, or transition?" },
                  { icon: "🛡️", title: "Workforce Safety & Compliance", desc: "Risk signals are growing, auditable data is scarce." },
                  { icon: "🔥", title: "Manager Burnout", desc: "Key people are stretched. Retention is fragile without structured support." },
                  { icon: "📊", title: "Governance Gaps", desc: "Executive layers lack the tools and experience to lead through this transition." },
                  { icon: "😓", title: "Change Fatigue", desc: "Your people have absorbed too much. The next wave needs a better framework." },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.05 * i }}
                    className="flex items-start gap-3"
                  >
                    <span className="text-base flex-shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-[#020617]/70">{item.title}</p>
                      <p className="text-xs text-[#020617]/40 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-2xl border border-[#020617]/10 bg-[#020617]/[0.03] p-5 sm:p-8"
            >
              <h3 className="text-lg font-bold text-[#020617] mb-4">The Standards</h3>

              <div className="mb-5">
                <p className="text-xs uppercase tracking-wider text-[#6B8DD6] font-semibold mb-2">Compliance</p>
                <div className="space-y-1.5">
                  {["80%+ team participation rate (all people)", "80%+ actionable follow-up to signals weekly", "80%+ actionable conversations monthly", "100% of all risk signals auditable"].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-[#6B8DD6] text-xs mt-0.5">✓</span>
                      <p className="text-xs text-[#020617]/45 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <p className="text-xs uppercase tracking-wider text-[#635BFF] font-semibold mb-2">Wellbeing</p>
                <div className="space-y-1.5">
                  {["80%+ team health results", "80%+ engagement results", "80%+ psychological safety results", "80%+ transparency & trust results"].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-[#635BFF] text-xs mt-0.5">✓</span>
                      <p className="text-xs text-[#020617]/45 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <p className="text-xs uppercase tracking-wider text-[#3EA8AE] font-semibold mb-2">Performance</p>
                <div className="space-y-1.5">
                  {["80%+ people meeting targets", "103%+ targets achieved", "<30% variance spread in target-to-actuals", "100% of review conversations held quarterly"].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-[#3EA8AE] text-xs mt-0.5">✓</span>
                      <p className="text-xs text-[#020617]/45 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-[#D97706] font-semibold mb-2">Employee Experience</p>
                <div className="space-y-1.5">
                  {["80%+ positive employee results", "80%+ manager ability to administer results"].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-[#D97706] text-xs mt-0.5">✓</span>
                      <p className="text-xs text-[#020617]/45 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-2xl border border-[#020617]/10 bg-[#020617]/[0.03] p-5 sm:p-8"
            >
              <h3 className="text-lg font-bold text-[#020617] mb-4">The Employee Experience</h3>
              <p className="text-xs text-[#020617]/40 mb-4">When culture is working, every person in your organisation should be able to say:</p>
              <div className="space-y-3">
                {[
                  "My promotability is being actively worked on each week",
                  "My manager cares about the quality of my output",
                  "My manager cares about me as a person",
                  "My company is a great place to work",
                  "I trust my organisation to balance what's right for them and me",
                  "I have clear development goals and am supported in achieving them",
                  "My career pathway is clear and on track",
                  "I go out of my way to ensure my team comes first",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#635BFF]/15 border border-[#635BFF]/30 flex items-center justify-center text-[10px] font-bold text-[#020617]/60">{i + 1}</span>
                    <p className="text-xs text-[#020617]/50 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-[#020617]/10 bg-[#020617]/[0.03] p-5 sm:p-8 mb-16"
          >
            <h3 className="text-lg font-bold text-[#020617] mb-4">Why Most Companies Fail</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Can't distinguish utilisation from productivity",
                "Measure outputs, not controllable inputs",
                "Set targets as a standard, not a science",
                "Can't detect unbalanced teams or workloads",
                "Lack manager discipline for right conversations at the right time",
                "HR operates reactively, not proactively",
                "Data is fragmented and poorly timed",
                "L&D spend is spread wide, not personalised",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-[10px] font-bold text-red-500/70">{i + 1}</span>
                  <p className="text-xs text-[#020617]/45 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-lg md:text-xl text-[#6B8DD6] font-medium leading-relaxed max-w-3xl mx-auto">
              When trust is broken, boards and leaders carry significant invisible risk. Unfortunately most companies have little trust.
            </p>
          </motion.div>

        </div>
      </section>

      <section className="relative py-20 sm:py-32 md:py-40 overflow-hidden" data-testid="section-eli-solution">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="flex flex-col items-center"
          >
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.2em] text-[#020617]/25 mb-4">
              The Solution
            </motion.p>
            <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="flex items-center gap-4 mb-8">
              <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-white/20" />
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#6B8DD6]" />
                <div className="w-2 h-2 rounded-full bg-[#635BFF]" />
                <div className="w-2 h-2 rounded-full bg-[#3EA8AE]" />
              </div>
              <Layers className="h-5 w-5 text-[#020617]/25" />
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#6B8DD6]" />
                <div className="w-2 h-2 rounded-full bg-[#635BFF]" />
                <div className="w-2 h-2 rounded-full bg-[#3EA8AE]" />
              </div>
              <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-white/20" />
            </motion.div>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-sm text-[#020617]/25 uppercase tracking-[0.15em]">Converging the physical, mental and emotional elements of human performance</motion.p>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mt-4"><span className="bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#3B82F6] bg-clip-text text-transparent">Eli</span></motion.p>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-lg md:text-xl text-[#020617]/40 font-medium mt-4">Suggesting micro interventions to <span className="text-[#6B8DD6]">improve performance</span></motion.p>
          </motion.div>

          <SolutionChatPrompt />
        </div>
      </section>

      <section className="relative py-20 sm:py-32 md:py-40 overflow-hidden" data-testid="section-eli-graph">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#3EA8AE]/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-[#6B8DD6] mb-4">
              The Performance Graph
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-[#020617] mb-4">
              Data accuracy is essential.<br />Configuration is absolutely critical.
            </h2>
            <p className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-[#020617] mb-0 max-w-none">
              Interpretation is the difference between<br /><span className="text-[#6B8DD6]">risk</span> and <span className="text-[#6B8DD6]">opportunity</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <KnowledgeGraph />
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 sm:py-32 md:py-40 overflow-hidden" data-testid="section-eli-learning">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#635BFF]/5 rounded-full blur-[180px]" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-[#020617]/25 mb-4">
              The Learning
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-[#020617] mb-6">
              The perfect signal is learnt, not built.
            </h2>
            <p className="text-lg text-[#020617]/40 max-w-none mx-auto leading-relaxed mb-6" data-testid="text-learning-description">
              Eli is an orchestration intelligent agent — continuously learning from each domain expert, to deliver the most precise, personalised signal possible.
            </p>
          </motion.div>

          <AgentOrchestration />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm text-[#020617]/25 max-w-none mx-auto leading-relaxed italic text-center mt-16"
            data-testid="text-eli-meaning"
          >
            The name Eli (feminine) meaning "height," "ascended" — a name rooted in spiritual elevation and lofty aspiration. It represents the act of climbing higher, an exalted spirit reaching its peak. That is what Eli does: it lifts every signal, every insight, to its highest possible form.
          </motion.p>
        </div>
      </section>

      <section className="relative py-20 sm:py-32 md:py-40" data-testid="section-eli-products">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.2em] text-[#020617]/25 mb-4">
              The Product
            </motion.p>
            <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-[#020617] mb-6">
              Scale from self to system.
            </motion.h2>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-lg text-[#020617]/40 max-w-xl mx-auto" data-testid="text-products-description">
              One platform, three levels of intelligence. Start with you, extend to your team, transform your enterprise.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <StackedPhones />

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col justify-center h-auto lg:h-[580px] pl-0 lg:pl-8"
            >
              <ol className="space-y-10">
                <li className="flex items-start gap-5">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#635BFF]/15 border border-[#635BFF]/30 flex items-center justify-center text-sm font-bold text-[#020617]">1</span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#020617] mb-2">Get Connected</h3>
                    <p className="text-sm text-[#020617]/35 leading-relaxed">Link your data sources, wearables, and diagnostic tools into one unified platform.</p>
                  </div>
                </li>
                <li className="flex items-start gap-5">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#3EA8AE]/15 border border-[#3EA8AE]/30 flex items-center justify-center text-sm font-bold text-[#020617]">2</span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#020617] mb-2">Partner with us to configure the right signals</h3>
                    <p className="text-sm text-[#020617]/35 leading-relaxed">We work with you to identify which data points matter most for your performance goals.</p>
                  </div>
                </li>
                <li className="flex items-start gap-5">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#6B8DD6]/15 border border-[#6B8DD6]/30 flex items-center justify-center text-sm font-bold text-[#020617]">3</span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#020617] mb-2">Allow us to train your agent to interpret the right recommendation</h3>
                    <p className="text-sm text-[#020617]/35 leading-relaxed">Your personalised AI learns from your unique data to deliver actionable, tailored insights.</p>
                  </div>
                </li>
              </ol>
            </motion.div>
          </div>
        </div>
      </section>

      <EliCTASection />

      <Footer />
    </div>
  );
}
