import { motion, AnimatePresence } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useEffect, useState, useCallback } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/footer";
import logoIcon from "@assets/image_1770743595788.png";
import {
  ArrowRight,
  User,
  Users,
  Building2,
  Activity,
  Brain,
  Target,
  Shield,
  Heart,
  BarChart3,
  LineChart,
  TrendingUp,
  Layers,
} from "lucide-react";

import evedaHubImg from "@assets/Screenshot_2026-03-03_at_12.20.58_pm_1772500897023.png";
import eliDashboardImg from "@assets/screenshot-1772501270173.png";
import everperformImg from "@assets/screenshot-1772501265458.png";
import rplImg from "@assets/screenshot-1772501306007.png";

import phoneImg1 from "@assets/IMG_1773_1772504316419.PNG";
import phoneImg2 from "@assets/IMG_1774_1772504316426.PNG";
import phoneImg3 from "@assets/IMG_1775_1772504316427.PNG";
import phoneImg4 from "@assets/IMG_1776_1772504316427.PNG";
import phoneImg5 from "@assets/IMG_1777_1772504316427.PNG";
import phoneImg6 from "@assets/IMG_1778_1772504316427.PNG";
import phoneImg7 from "@assets/IMG_1779_1772504316428.PNG";
import phoneImg8 from "@assets/IMG_1780_1772504316428.PNG";

const phoneScreens = [
  { src: phoneImg1, label: "Settings" },
  { src: phoneImg2, label: "Dashboard" },
  { src: phoneImg3, label: "Sentiment" },
  { src: phoneImg4, label: "Targets" },
  { src: phoneImg5, label: "Performance" },
  { src: phoneImg6, label: "Learn" },
  { src: phoneImg7, label: "Predictions" },
  { src: phoneImg8, label: "Recovery" },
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
    description: "Next-generation diagnostic hardware capturing real-time biometric and medical data with clinical-grade accuracy.",
    image: evedaHubImg,
    url: "https://www.eveda.com.au/",
  },
  {
    name: "Everperform",
    tagline: "AI-Powered Workforce Intelligence",
    description: "Unified performance, wellbeing, and compliance intelligence platform. Creating the most trusted early warning signals to improve workplace performance.",
    image: everperformImg,
    url: "https://www.everperform.com",
  },
  {
    name: "Rolls Performance Lab",
    tagline: "Data & AI Performance Lab",
    description: "World-leading knowledge graph formula connecting data to reveal meaningful patterns that drive actionable change.",
    image: rplImg,
    url: "https://www.rollsperformancelab.com/",
  },
];

const products = [
  {
    tier: "Personalised",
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
    tier: "Team",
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
    tier: "Organisation",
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
  { icon: Brain, label: "AI Engine" },
  { icon: Heart, label: "Wellbeing" },
  { icon: Target, label: "Goals" },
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
                    ? "w-[200px] md:w-[260px] z-10"
                    : "w-[160px] md:w-[220px] z-0 hidden md:block"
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
          className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/40 hover:text-white/70 transition-colors"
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
          className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/40 hover:text-white/70 transition-colors"
          data-testid="button-phone-next"
          aria-label="Next screen"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <p className="text-center text-xs text-white/30 mt-4">
        {phoneScreens[activeIndex].label}
      </p>
    </motion.div>
  );
}

const graphCategories = [
  {
    id: "health",
    label: "Health",
    color: "#3EA8AE",
    x: 15, y: 20,
    items: ["Apple Health", "Google Fit", "Fitbit", "Garmin", "WHOOP", "Oura Ring", "Polar"],
  },
  {
    id: "medical",
    label: "Medical",
    color: "#6B8DD6",
    x: 85, y: 20,
    items: ["Full Blood Count", "Iron Studies", "Vitamin D", "Hormones", "Thyroid Panel", "Lipid Panel", "HbA1c"],
  },
  {
    id: "performance",
    label: "Performance",
    color: "#635BFF",
    x: 15, y: 80,
    items: ["Motor Racing", "Strength & Conditioning", "Recovery & Mobility", "Sport-Specific KPIs", "Telemetry"],
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    color: "#E879A8",
    x: 85, y: 80,
    items: ["Pulse Surveys", "Sentiment Analysis", "Mindset Score", "Energy & Vitality", "Social Connectedness"],
  },
  {
    id: "recovery",
    label: "Recovery",
    color: "#F59E0B",
    x: 5, y: 50,
    items: ["Ice Bath / Cold Plunge", "Massage Therapy", "Compression Therapy", "Infrared Sauna", "Float Tank", "Stretching & Yoga"],
  },
  {
    id: "targets",
    label: "Targets",
    color: "#10B981",
    x: 95, y: 50,
    items: ["Career Goals", "Sport Targets", "Training Load", "Competition Prep", "Benchmarks"],
  },
];

function KnowledgeGraph() {
  return (
    <div className="relative">
      <div className="relative min-h-[600px] md:min-h-[700px]">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {graphCategories.map((cat) => (
            <line
              key={cat.id}
              x1={`${cat.x}%`} y1={`${cat.y}%`}
              x2="50%" y2="50%"
              stroke={cat.color}
              strokeWidth="0.15"
              strokeOpacity="0.3"
            />
          ))}
          {graphCategories.map((cat, i) => {
            const next = graphCategories[(i + 1) % graphCategories.length];
            return (
              <line
                key={`${cat.id}-${next.id}`}
                x1={`${cat.x}%`} y1={`${cat.y}%`}
                x2={`${next.x}%`} y2={`${next.y}%`}
                stroke="white"
                strokeWidth="0.08"
                strokeOpacity="0.1"
              />
            );
          })}
        </svg>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-[#635BFF]/20 to-[#3EA8AE]/20 border border-white/20 flex items-center justify-center backdrop-blur-sm"
          >
            <div className="text-center">
              <span className="text-2xl md:text-3xl font-bold text-white block">Eli</span>
              <span className="text-[10px] text-white/40 uppercase tracking-wider">Knowledge Graph</span>
            </div>
          </motion.div>
        </div>

        {graphCategories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 * i }}
            className="absolute z-10"
            style={{
              left: `${cat.x}%`,
              top: `${cat.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            data-testid={`graph-node-${cat.id}`}
          >
            <div className="group relative">
              <div
                className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center border backdrop-blur-sm cursor-default"
                style={{
                  backgroundColor: `${cat.color}15`,
                  borderColor: `${cat.color}40`,
                }}
              >
                <span className="text-[10px] md:text-xs font-semibold text-white text-center leading-tight px-1">{cat.label}</span>
              </div>

              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-30">
                <div className="bg-black/90 border border-white/10 rounded-xl p-3 backdrop-blur-sm min-w-[160px]">
                  <p className="text-[10px] uppercase tracking-wider mb-2 font-medium" style={{ color: cat.color }}>{cat.label}</p>
                  <div className="space-y-1">
                    {cat.items.map((item) => (
                      <div key={item} className="flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
                        <span className="text-[11px] text-white/60">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        <div className="absolute inset-0 pointer-events-none">
          {graphCategories.flatMap((cat) =>
            cat.items.slice(0, 3).map((item, j) => {
              const angle = (Math.PI * 2 * j) / 3 + (graphCategories.indexOf(cat) * 1.1);
              const dist = 8 + j * 3;
              const ix = cat.x + Math.cos(angle) * dist;
              const iy = cat.y + Math.sin(angle) * dist;
              const clampedX = Math.max(2, Math.min(98, ix));
              const clampedY = Math.max(2, Math.min(98, iy));
              return (
                <motion.div
                  key={`${cat.id}-${item}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + j * 0.1 }}
                  className="absolute"
                  style={{
                    left: `${clampedX}%`,
                    top: `${clampedY}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div
                    className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full"
                    style={{ backgroundColor: cat.color, opacity: 0.25 }}
                  />
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-12">
        {graphCategories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 * i }}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
            data-testid={`graph-card-${cat.id}`}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
              <span className="text-xs font-semibold text-white">{cat.label}</span>
            </div>
            <div className="space-y-1">
              {cat.items.slice(0, 4).map((item) => (
                <p key={item} className="text-[11px] text-white/40 leading-relaxed">{item}</p>
              ))}
              {cat.items.length > 4 && (
                <p className="text-[10px] text-white/25">+{cat.items.length - 4} more</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Eli() {
  usePageMeta({
    title: "Eli — Connected Intelligence | Everperform",
    description: "Eli integrates disparate data into a connected, personalised high-performance insights and actions platform. From individual to organisation.",
    noIndex: true,
  });

  useEffect(() => {
    const root = document.documentElement;
    const hadDark = root.classList.contains("dark");
    root.classList.add("dark");
    return () => {
      if (!hadDark) root.classList.remove("dark");
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="fixed top-0 z-50 w-full bg-black border-b border-white/5">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 shrink-0" data-testid="link-eli-logo">
            <img src={logoIcon} alt="Everperform" className="h-7 w-7 opacity-60" />
            <span className="text-xs font-normal tracking-[0.2em] text-white/40 uppercase">Everperform</span>
          </Link>
        </div>
      </header>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-eli-hero">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#635BFF]/8 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#3EA8AE]/6 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-[#6B8DD6]/6 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-7xl md:text-9xl font-bold tracking-tight mb-6"
            data-testid="text-eli-heading"
          >
            <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
              Eli
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl font-medium text-white/80 mb-4 tracking-tight"
            data-testid="text-eli-tagline"
          >
            Connected data. Instant insight. Peak performance.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-base md:text-lg text-white/50 max-w-2xl mx-auto leading-relaxed"
            data-testid="text-eli-description"
          >
            A personalised high-performance platform that integrates disparate data into connected insights and actions — for performers and those who enable them.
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
              className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
            >
              <div className="w-1 h-2 rounded-full bg-white/40" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-32 md:py-40 overflow-hidden" data-testid="section-eli-convergence">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.2em] text-white/30 mb-4">
              The Foundation
            </motion.p>
            <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Three worlds.<br />One intelligence.
            </motion.h2>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-lg text-white/50 max-w-xl mx-auto" data-testid="text-convergence-description">
              Eli is born from the convergence of medical diagnostics, workforce intelligence, and performance science.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-20">
            {sources.map((source, i) => (
              <motion.a
                key={source.name}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 * i }}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm overflow-hidden transition-colors duration-300"
                aria-label={`${source.name} — ${source.tagline}`}
                data-testid={`card-source-${source.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={source.image}
                    alt={source.name}
                    className="w-full h-full object-cover object-top opacity-55"
                    data-testid={`img-source-${source.name.toLowerCase().replace(/\s+/g, "-")}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/15" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-1" data-testid={`text-source-name-${source.name.toLowerCase().replace(/\s+/g, "-")}`}>{source.name}</h3>
                  <p className="text-sm font-medium mb-3 text-[#6B8DD6]">{source.tagline}</p>
                  <p className="text-sm text-white/50 leading-relaxed">{source.description}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-white/20" />
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#6B8DD6]" />
                <div className="w-2 h-2 rounded-full bg-[#635BFF]" />
                <div className="w-2 h-2 rounded-full bg-[#3EA8AE]" />
              </div>
              <Layers className="h-5 w-5 text-white/30" />
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#6B8DD6]" />
                <div className="w-2 h-2 rounded-full bg-[#635BFF]" />
                <div className="w-2 h-2 rounded-full bg-[#3EA8AE]" />
              </div>
              <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-white/20" />
            </div>
            <p className="text-sm text-white/30 uppercase tracking-[0.15em]">Converging into</p>
            <p className="text-2xl font-bold text-white mt-2">Eli</p>
          </motion.div>
        </div>
      </section>

      <section className="relative py-32 md:py-40" data-testid="section-eli-manifesto">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#6B8DD6]/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-white/30 mb-4">
              The Manifesto
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
              What happened<br />to performance?
            </h2>
          </motion.div>

          <div className="space-y-8">
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-base md:text-lg text-white/60 leading-relaxed" data-testid="text-manifesto-1">
              For decades, we measured performance by its outputs. Goals hit. Revenue earned. Time elapsed. In sport, in medicine, in business — the scoreboard was the only instrument that mattered. But outputs arrive too late. By the time a target is missed, a person burns out, or a team fractures, the signals were already there. We just weren't reading them.
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-base md:text-lg text-white/60 leading-relaxed" data-testid="text-manifesto-2">
              Sport figured this out first. Coaches stopped watching the scoreboard and started watching the data upstream — heart rate variability, training load, recovery, fatigue under pressure. The game didn't change. The measurement of it did. And with better measurement came better coaching, better decisions, and dramatically better performance.
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-base md:text-lg text-white/60 leading-relaxed" data-testid="text-manifesto-3">
              Medicine followed. Diagnostics moved from reactive treatment to predictive monitoring — real-time biomarkers, continuous data capture, clinical-grade accuracy that could see a condition forming before the patient felt the first symptom. The breakthrough was not in the treatment. It was in the signal.
            </motion.p>

            <motion.blockquote initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="border-l-2 border-[#6B8DD6]/40 pl-6 py-2 my-12">
              <p className="text-xl md:text-2xl font-medium text-white/80 leading-relaxed italic" data-testid="text-manifesto-quote">
                "For every person who resigns, burns out, or breaks down, there were a hundred signals that went unseen. We exist to see them."
              </p>
            </motion.blockquote>

            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-base md:text-lg text-white/60 leading-relaxed" data-testid="text-manifesto-4">
              Business is thirty years behind. We have dashboards for pipeline, for product, for profit. We have optimised nearly every system in the organisation except the one that drives all the others — the people. Not because anyone decided they didn't matter, but because we have never had a reliable, real-time instrument to measure what is actually happening in the relationship between a person and their performance.
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-base md:text-lg text-white/60 leading-relaxed" data-testid="text-manifesto-5">
              The signals that precede a psychological injury, a resignation, a performance collapse — they are real, measurable, and present long before the event itself. Readiness. Recovery. Engagement. Workload relative to capacity. Sentiment. Biometric load. These are not soft observations. They are data. And like every other class of data in a well-run system, they can be collected, connected, and acted upon before the cost becomes irreversible.
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-base md:text-lg text-white/60 leading-relaxed" data-testid="text-manifesto-6">
              The problem has never been the data. It has been the disconnection. Medical diagnostics live in one system. Workforce intelligence lives in another. Wearable biometrics sit in an app nobody reads. Performance reviews reflect a period, not a person. An annual engagement survey captures a mood, not a trend. None of them were designed to see the whole picture — and none of them, alone, ever will.
            </motion.p>

            <motion.blockquote initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="border-l-2 border-[#6B8DD6]/40 pl-6 py-2 my-12">
              <p className="text-xl md:text-2xl font-medium text-white/80 leading-relaxed italic" data-testid="text-manifesto-quote-2">
                "The future of performance is not more management. It is better measurement — the right signal, in the right hands, at the right time."
              </p>
            </motion.blockquote>

            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-base md:text-lg text-white/60 leading-relaxed" data-testid="text-manifesto-7">
              Eli exists because the convergence is now possible. Medical-grade diagnostics that see what the body is telling us. Workforce intelligence that sees what the organisation is telling us. Performance science that connects the two into a single, living signal — from the individual to the team to the enterprise.
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-base md:text-lg text-white/60 leading-relaxed" data-testid="text-manifesto-8">
              We believe every person has performance worth understanding. Every team has a dynamic worth measuring. Every organisation has a relationship with its people that is either working or it isn't — and the data to know which is already there, waiting to be connected.
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-lg md:text-xl text-white/80 font-medium leading-relaxed" data-testid="text-manifesto-closing">
              We do not wait for the scoreboard. We read the signals before they become the score. That is the work. We are only just beginning.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="relative py-32 md:py-40 overflow-hidden" data-testid="section-eli-graph">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#3EA8AE]/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-white/30 mb-4">
              The Graph
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Data is critical.<br />Interpretation is essential.
            </h2>
            <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed" data-testid="text-graph-description">
              Having the data is critical. Having the right interpretation of the right data, at the right time, for the right person — that is what changes outcomes.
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

      <section className="relative py-32 md:py-40" data-testid="section-eli-product">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#635BFF]/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.2em] text-white/30 mb-4">
              The Platform
            </motion.p>
            <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Every signal. Every source.<br />One view.
            </motion.h2>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed" data-testid="text-platform-description">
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
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03]"
                data-testid={`pill-capability-${cap.label.toLowerCase()}`}
              >
                <cap.icon className="h-3.5 w-3.5 text-white/50" />
                <span className="text-xs text-white/60 font-medium">{cap.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative py-32 md:py-40" data-testid="section-eli-products">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.2em] text-white/30 mb-4">
              Three Products
            </motion.p>
            <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Scale from self to system.
            </motion.h2>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-lg text-white/50 max-w-xl mx-auto" data-testid="text-products-description">
              One platform, three levels of intelligence. Start with you, extend to your team, transform your organisation.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.tier}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 * i }}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-colors duration-300"
                data-testid={`card-product-${product.tier.toLowerCase()}`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/8">
                    <product.icon className="h-5 w-5 text-white/60" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-wider">Eli</p>
                    <h3 className="text-lg font-semibold text-white">{product.tier}</h3>
                  </div>
                </div>

                <p className="text-base font-medium text-white/80 mb-3" data-testid={`text-product-headline-${product.tier.toLowerCase()}`}>{product.headline}</p>
                <p className="text-sm text-white/50 leading-relaxed mb-6">{product.description}</p>

                <ul className="space-y-3">
                  {product.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-2.5" data-testid={`text-feature-${product.tier.toLowerCase()}-${j}`}>
                      <div className="mt-1.5 w-1 h-1 rounded-full bg-[#635BFF] flex-shrink-0" />
                      <span className="text-sm text-white/60">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 md:py-40" data-testid="section-eli-cta">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#635BFF]/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Ready to connect<br />your data?
            </motion.h2>
            <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-lg text-white/50 mb-10" data-testid="text-cta-description">
              Be among the first to experience Eli. Register your interest for early access.
            </motion.p>
            <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
              <Link href="/demo">
                <Button
                  size="lg"
                  className="gap-2 bg-white text-black border-0"
                  data-testid="button-eli-cta"
                >
                  Register Interest
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
