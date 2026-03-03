import { motion } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useEffect } from "react";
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
import eliPerformImg from "@assets/Screenshot_2026-03-03_at_1.09.19_pm_1772503763272.png";
import everperformImg from "@assets/screenshot-1772501265458.png";
import rplImg from "@assets/screenshot-1772501306007.png";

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

          <div className="flex justify-center gap-6 md:gap-10 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: -2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-[240px] md:w-[280px] flex-shrink-0"
            >
              <div className="relative rounded-[2.5rem] border-[6px] border-white/15 bg-black overflow-hidden shadow-2xl shadow-black/50">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-2xl z-20" />
                <div className="aspect-[9/19.5] overflow-hidden">
                  <img
                    src={eliDashboardImg}
                    alt="Eli Dashboard"
                    className="w-full h-full object-cover object-top"
                    data-testid="img-eli-phone-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
              <div className="mt-4 text-center">
                <span className="text-xs text-white/30">Eli Dashboard</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative w-[240px] md:w-[280px] flex-shrink-0"
            >
              <div className="relative rounded-[2.5rem] border-[6px] border-white/15 bg-black overflow-hidden shadow-2xl shadow-black/50">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-2xl z-20" />
                <div className="aspect-[9/19.5] overflow-hidden bg-[#0a0f14] p-3 pt-8 text-left" data-testid="img-eli-phone-2">
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="w-4 h-4 rounded-full bg-[#635BFF] flex items-center justify-center">
                      <span className="text-[5px] font-bold text-white">EP</span>
                    </div>
                    <span className="text-[7px] font-medium text-white/80">Eli Perform</span>
                    <span className="text-[6px] text-white/30 ml-auto">Oscar Piastri</span>
                  </div>

                  <div className="rounded-lg bg-white/5 border border-white/10 p-2 mb-2">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[6px] uppercase tracking-wider text-white/40">Motor Racing Targets</span>
                      <span className="text-[5px] px-1 py-0.5 rounded bg-emerald-500/20 text-emerald-400">On Track</span>
                    </div>
                    <div className="space-y-1.5">
                      {[
                        { label: "Race Pace", value: "1:18.4", target: "1:18.0", pct: 92, color: "bg-emerald-400" },
                        { label: "Qualifying", value: "P3", target: "Top 5", pct: 100, color: "bg-emerald-400" },
                        { label: "Tyre Mgmt", value: "87%", target: "85%", pct: 95, color: "bg-emerald-400" },
                        { label: "Reaction Time", value: "0.28s", target: "0.25s", pct: 78, color: "bg-amber-400" },
                        { label: "Consistency", value: "79%", target: "90%", pct: 68, color: "bg-amber-400" },
                      ].map((t) => (
                        <div key={t.label}>
                          <div className="flex justify-between mb-0.5">
                            <span className="text-[6px] text-white/60">{t.label}</span>
                            <span className="text-[6px] text-white/80 font-medium">{t.value} <span className="text-white/30">/ {t.target}</span></span>
                          </div>
                          <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                            <div className={`h-full rounded-full ${t.color}`} style={{ width: `${t.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg bg-white/5 border border-white/10 p-2 mb-2">
                    <span className="text-[6px] uppercase tracking-wider text-white/40 block mb-1.5">Session Readiness</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { label: "Physical", score: "85", color: "text-emerald-400", ring: "border-emerald-400/60" },
                        { label: "Mental", score: "78", color: "text-amber-400", ring: "border-amber-400/60" },
                        { label: "Recovery", score: "91", color: "text-emerald-400", ring: "border-emerald-400/60" },
                      ].map((s) => (
                        <div key={s.label} className="flex flex-col items-center">
                          <div className={`w-7 h-7 rounded-full border-2 ${s.ring} flex items-center justify-center mb-0.5`}>
                            <span className={`text-[7px] font-bold ${s.color}`}>{s.score}</span>
                          </div>
                          <span className="text-[5px] text-white/40">{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg bg-white/5 border border-white/10 p-2 mb-2">
                    <span className="text-[6px] uppercase tracking-wider text-white/40 block mb-1">Recent Sessions</span>
                    {[
                      { session: "FP2 — Bahrain", time: "1:18.42", delta: "-0.3s", pos: "P2" },
                      { session: "FP1 — Bahrain", time: "1:19.01", delta: "-0.1s", pos: "P4" },
                      { session: "Qualifying — Jeddah", time: "1:27.88", delta: "+0.2s", pos: "P5" },
                    ].map((s) => (
                      <div key={s.session} className="flex items-center justify-between py-1 border-t border-white/5 first:border-0">
                        <div>
                          <span className="text-[6px] text-white/70 block">{s.session}</span>
                          <span className="text-[5px] text-white/30">{s.time}</span>
                        </div>
                        <div className="text-right">
                          <span className={`text-[6px] font-medium ${s.delta.startsWith("-") ? "text-emerald-400" : "text-rose-400"}`}>{s.delta}</span>
                          <span className="text-[6px] text-white/50 block">{s.pos}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg bg-[#635BFF]/10 border border-[#635BFF]/20 p-2">
                    <span className="text-[6px] text-[#635BFF] font-medium block mb-0.5">AI Insight</span>
                    <span className="text-[5px] text-white/50 leading-relaxed block">Reaction time trending 12% slower post-break. Recommend simulator sessions to rebuild reflex baseline before next GP.</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <span className="text-xs text-white/30">Eli Perform — Targets</span>
              </div>
            </motion.div>
          </div>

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
