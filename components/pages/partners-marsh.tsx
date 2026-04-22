"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Cell,
} from "recharts";
import type { MarshContactProps } from "@/app/partners/marsh/page";

const MARSH_LOGO = "/assets/Marsh-Logo-New_1776853746786.png";
const MARSH_M = "/assets/Marsh_M_logo_1776853746787.png";
const EP_LOGO = "/assets/image_1770743595788.png";
const WADE_IMG = "/assets/team-wade.png";
const MATT_IMG = "/assets/team-matt.png";
const CLIFF_IMG = "/assets/cliff-edge_1776856074452.jpg";
const CROWD_IMG = "/assets/crowd-blur_1776857097819.jpg";
const LIGHTBULB_IMG = "/assets/lightbulb_1776858183786.jpg";

const NAVY = "#0a1628";
const MARSH_BLUE = "#0d1f5c";

// Animated canvas node network
function NodeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;
    const COUNT = 55;

    const nodes = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2.5 + 1,
      pulse: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W(), H());
      const w = W(), h = H();

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.025;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.3;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(99,180,255,${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        const glow = 0.6 + Math.sin(n.pulse) * 0.4;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(120,200,255,${glow})`;
        ctx.fill();
        // outer ring
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 3 * glow, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(99,160,255,${glow * 0.18})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.55 }}
    />
  );
}

// Count-up hook
function useCountUp(target: number, decimals = 0, trigger: boolean = true) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start: number | null = null;
    const dur = 1800;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(parseFloat((ease * target).toFixed(decimals)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, decimals, trigger]);
  return val;
}

const industryData = [
  { industry: "Financial Services", current: 42, projected: 71, color: "#3b82f6" },
  { industry: "Construction", current: 38, projected: 68, color: "#f59e0b" },
  { industry: "Healthcare", current: 55, projected: 89, color: "#10b981" },
  { industry: "Legal & Professional", current: 31, projected: 54, color: "#8b5cf6" },
  { industry: "Mining & Resources", current: 29, projected: 49, color: "#f97316" },
  { industry: "Technology", current: 24, projected: 43, color: "#06b6d4" },
];

const fwcData = [
  { year: "2018", claims: 18200 },
  { year: "2019", claims: 21400 },
  { year: "2020", claims: 24800 },
  { year: "2021", claims: 28300 },
  { year: "2022", claims: 32100 },
  { year: "2023", claims: 37800 },
  { year: "2024", claims: 44200 },
  { year: "2025", claims: 49600 },
  { year: "2026*", claims: 55000 },
];

const sections = [
  { id: "inflection", label: "The Inflection" },
  { id: "risk-atlas", label: "Risk by Industry" },
  { id: "claims-crisis", label: "Claims Crisis" },
  { id: "revolution", label: "Evolution vs Revolution" },
  { id: "framework", label: "Signal · Action · Trust" },
  { id: "partnership", label: "The Partnership" },
  { id: "opportunity", label: "The Opportunity" },
  { id: "contact", label: "Contact" },
];

export default function PartnersMarsh({ contact }: { contact: MarshContactProps }) {
  const [activeSection, setActiveSection] = useState("");
  const [navVisible, setNavVisible] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState(0);
  const [inflectionVisible, setInflectionVisible] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "", hp: "" });
  const [formState, setFormState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [journeyStage, setJourneyStage] = useState(0);
  const [journeyPaused, setJourneyPaused] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState(0);
  const [dominoVisible, setDominoVisible] = useState(false);
  const journeyReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (journeyPaused || journeyReducedMotion) return;
    const t = setInterval(() => setJourneyStage((s) => (s + 1) % 4), 5500);
    return () => clearInterval(t);
  }, [journeyPaused, journeyReducedMotion]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const obs = new IntersectionObserver(([e]) => setNavVisible(!e.isIntersecting), { threshold: 0.1 });
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActiveSection(id); },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const el = document.getElementById("inflection");
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInflectionVisible(true); }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const stat1 = useCountUp(344, 0, inflectionVisible);
  const stat2 = useCountUp(1.19, 2, inflectionVisible);
  const stat3 = useCountUp(70, 0, inflectionVisible);
  const stat4 = useCountUp(3, 1, inflectionVisible);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.hp) return;
    setFormState("sending");
    try {
      const res = await fetch("/api/marsh-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: formData.name, email: formData.email, source: "partners/marsh" }),
      });
      if (res.ok) setFormState("done");
      else setFormState("error");
    } catch {
      setFormState("error");
    }
  };

  return (
    <div className="min-h-screen font-sans antialiased" style={{ background: NAVY }}>

      {/* ── STICKY NAV ─────────────────────────────────────────── */}
      <AnimatePresence>
        {navVisible && (
          <motion.header
            initial={{ y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -64, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 border-b border-white/10"
            style={{ background: "rgba(10,22,40,0.94)", backdropFilter: "blur(12px)" }}
          >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
              <div className="flex items-center gap-3 shrink-0">
                <img src={MARSH_M} alt="Marsh" className="h-7 object-contain brightness-[2] invert" />
                <img src={MARSH_LOGO} alt="Marsh" className="h-6 object-contain brightness-[2] invert hidden lg:block" />
                <span className="text-white/20 text-xs mx-1">×</span>
                <img src={EP_LOGO} alt="Everperform" className="h-6 w-6" />
                <span className="text-white/70 text-xs font-semibold tracking-wide hidden lg:block">Everperform</span>
              </div>
              <nav className="hidden md:flex items-center gap-6">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className={`text-[12px] font-medium transition-colors no-underline ${activeSection === s.id ? "text-blue-300" : "text-white/50 hover:text-white/80"}`}
                  >
                    {s.label}
                  </a>
                ))}
              </nav>
              <a
                href="#contact"
                className="bg-blue-500 hover:bg-blue-400 text-white text-[12px] font-bold px-4 py-2 rounded-full no-underline transition-colors"
              >
                Get in touch
              </a>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden px-6"
        style={{ background: `linear-gradient(145deg, #03091a 0%, ${MARSH_BLUE} 40%, #0a1a3c 70%, #06101f 100%)` }}
      >
        <NodeCanvas />

        {/* top bar */}
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 md:px-12 py-7">
          <div className="flex items-center gap-5">
            <img src={MARSH_M} alt="Marsh" className="h-16 md:h-20 object-contain brightness-[3] invert" />
            <img src={MARSH_LOGO} alt="Marsh" className="h-12 md:h-16 object-contain brightness-[3] invert hidden sm:block" />
          </div>
          <div className="flex items-center gap-3">
            <img src={EP_LOGO} alt="Everperform" className="h-10 w-10 md:h-12 md:w-12" />
            <span className="text-white/85 text-base md:text-lg font-bold tracking-widest uppercase">Everperform</span>
          </div>
        </div>

        {/* hero content — 2-col on desktop, stacked on mobile */}
        <div className="relative z-10 max-w-7xl w-full mx-auto pt-32 md:pt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Text column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-blue-300 text-xs font-bold tracking-[0.22em] uppercase mb-6"
            >
              Strictly Confidential · Presented by Everperform
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="text-white font-extrabold leading-[1.04] tracking-[-0.03em] mb-6"
              style={{ fontSize: "clamp(40px, 5.6vw, 76px)" }}
            >
              The People Risk<br />
              <span
                style={{
                  background: "linear-gradient(90deg, #93c5fd 0%, #60a5fa 45%, #3b82f6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >Intelligence Layer</span><br />
              Your Clients Are Missing.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="text-white/65 text-base md:text-lg leading-[1.7] max-w-2xl mx-auto lg:mx-0 mb-10"
            >
              Psychosocial risk is now the fastest-growing liability in corporate Australia. Everperform
              provides the predictive intelligence infrastructure to diagnose, mitigate and defend
              against it — turning people risk from an exposure into a competitive advantage.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#inflection"
                className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-8 py-4 rounded-full text-sm no-underline transition-colors"
              >
                See the Briefing ↓
              </a>
              <a
                href="#contact"
                className="border border-white/25 text-white/80 hover:border-white/60 hover:text-white font-medium px-8 py-4 rounded-full text-sm no-underline transition-colors"
              >
                Speak with Wade or Matt
              </a>
            </motion.div>
          </div>

          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/[0.10] aspect-[3/4] shadow-2xl shadow-black/70">
              <img
                src={CROWD_IMG}
                alt="A blurred crowd of people moving through a city — the unseen workforce signal that risk and intelligence platforms are failing to capture."
                className="absolute inset-0 w-full h-full object-cover"
                style={{ filter: "saturate(0.6) brightness(0.92) contrast(1.05)" }}
                loading="eager"
                data-testid="img-hero-crowd"
              />
              {/* blue colour-grade — neutralises greens, unifies with hero palette */}
              <div className="absolute inset-0 bg-[#1d4ed8] mix-blend-color opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/25 via-blue-600/10 to-[#0a1628]/40 mix-blend-overlay" />
              {/* bottom legibility gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#06101f] via-[#06101f]/40 to-transparent" />

              {/* caption */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-px w-8 bg-blue-300/80" />
                  <p className="text-blue-300 text-[10px] font-bold tracking-[0.22em] uppercase">The Workforce</p>
                </div>
                <p className="text-white text-sm md:text-base font-semibold leading-[1.45] max-w-[26ch]">
                  Beneath every premium and policy sits the signal almost no one can see.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Marsh logos at bottom of hero */}
        <div className="absolute bottom-6 left-0 right-0 z-10 flex items-center justify-center gap-6 opacity-30 pointer-events-none">
          <img src={MARSH_LOGO} alt="" className="h-5 object-contain brightness-[3] invert" />
          <div className="w-px h-4 bg-white/40" />
          <img src={EP_LOGO} alt="" className="h-5 w-5 object-contain" />
        </div>
      </section>

      {/* ── THE INFLECTION ─────────────────────────────────────── */}
      <section id="inflection" className="relative overflow-hidden px-6 md:px-16 py-24"
        style={{ background: "linear-gradient(180deg, #06101f 0%, #080e1d 100%)" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-blue-400 text-xs font-bold tracking-[0.18em] uppercase mb-3">The Inflection Point</p>
            <h2 className="text-white font-extrabold text-4xl md:text-5xl leading-[1.1] tracking-tight mb-4 max-w-2xl">
              Corporate Australia is at a <span className="text-rose-200">people risk</span> crisis.
            </h2>
            <p className="text-white/55 text-base leading-[1.8] max-w-2xl">
              Psychosocial injury claims are rising faster than any other liability class. The regulatory
              environment has shifted decisively — and organisations without a defensible people intelligence
              strategy are acutely exposed.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {[
              {
                val: `$${stat1}M`,
                label: "Annual psychosocial claim costs",
                sub: "Comcare reported liability, FY2024",
                color: "from-blue-600/30 to-blue-800/10",
                border: "border-blue-500/30",
                textColor: "text-blue-300",
              },
              {
                val: `$${stat2}B`,
                label: "Total workforce risk exposure",
                sub: "Broader people risk cost pool, AUS",
                color: "from-violet-600/30 to-violet-800/10",
                border: "border-violet-500/30",
                textColor: "text-violet-300",
              },
              {
                val: `+${stat3}%`,
                label: "Increase in psychosocial claims",
                sub: "5-year compound growth rate",
                color: "from-rose-600/30 to-rose-800/10",
                border: "border-rose-500/30",
                textColor: "text-rose-300",
              },
              {
                val: `${stat4}×`,
                label: "Higher per-claim cost vs physical",
                sub: "Psychosocial vs physical injury avg",
                color: "from-amber-600/25 to-amber-800/10",
                border: "border-amber-500/30",
                textColor: "text-amber-300",
              },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`relative bg-gradient-to-br ${s.color} border ${s.border} rounded-2xl p-7 cursor-default`}
              >
                <div className={`text-[48px] font-extrabold leading-none tracking-[-0.04em] mb-2 ${s.textColor}`}>
                  {s.val}
                </div>
                <p className="text-white text-sm font-bold mb-1 leading-snug">{s.label}</p>
                <p className="text-white/40 text-[11px] leading-snug">{s.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Pull quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-l-4 border-blue-400 pl-8 py-2"
          >
            <p className="text-white/80 text-xl md:text-2xl font-medium italic leading-[1.6] mb-3">
              "The Commission is increasingly concerned by the sophistication of AI-assisted
              psychological injury claims — many of which lack any contemporaneous evidence base
              and are proving extraordinarily difficult to dispute."
            </p>
            <cite className="text-blue-300 text-sm font-semibold not-italic">
              — Deputy President Hatcher, Fair Work Commission, March 2026{" "}
              <a
                href="https://www.fwc.gov.au"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 underline text-xs ml-1"
              >
                fwc.gov.au ↗
              </a>
            </cite>
          </motion.blockquote>
        </div>
      </section>

      {/* ── INDUSTRY RISK ATLAS ────────────────────────────────── */}
      <section id="risk-atlas" className="px-6 md:px-16 py-24 border-t border-white/[0.06]"
        style={{ background: "#070c1a" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="text-blue-400 text-xs font-bold tracking-[0.18em] uppercase mb-3">Industry Risk Atlas</p>
            <h2 className="text-white font-extrabold text-4xl md:text-5xl leading-[1.1] tracking-tight mb-4">
              No industry is immune.<br />
              <span className="text-white/50">Some are already past the tipping point.</span>
            </h2>
            <p className="text-white/55 text-base leading-[1.8] max-w-2xl">
              Psychosocial claim costs per 1,000 employees — current FY2024 actuals vs projected FY2027
              trajectory. Healthcare, Financial Services, and Construction are the highest-exposure sectors
              for Marsh's client portfolio.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-10">
            {industryData.map((ind, i) => (
              <motion.button
                key={ind.industry}
                onClick={() => setSelectedIndustry(i)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                whileHover={{ scale: 1.03 }}
                className={`text-left rounded-xl p-5 border transition-all duration-200 ${selectedIndustry === i ? "border-blue-400/60 bg-blue-500/10" : "border-white/10 bg-white/[0.03] hover:border-white/20"}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white text-sm font-bold">{ind.industry}</span>
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ background: ind.color }}
                  />
                </div>
                <div className="flex items-end gap-4">
                  <div>
                    <p className="text-[10px] text-white/40 mb-1">FY24 Cost/1k</p>
                    <p className="text-2xl font-extrabold" style={{ color: ind.color }}>${ind.current}K</p>
                  </div>
                  <div className="text-white/30 text-sm mb-1">→</div>
                  <div>
                    <p className="text-[10px] text-white/40 mb-1">FY27 Projected</p>
                    <p className="text-2xl font-extrabold text-white/80">${ind.projected}K</p>
                  </div>
                </div>
                <div className="mt-3 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: ind.color, width: `${(ind.current / 89) * 100}%` }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                  />
                </div>
              </motion.button>
            ))}
          </div>

          {/* ── Trajectory Rails — interactive 3-yr cost-per-1k visualisation ── */}
          {(() => {
            const rawMax = Math.max(...industryData.map((d) => d.projected));
            const rawMin = Math.min(...industryData.map((d) => d.current));
            const domainMin = Math.max(0, Math.floor((rawMin - 5) / 5) * 5);
            const domainMax = Math.ceil((rawMax + 3) / 5) * 5;
            const span = domainMax - domainMin;
            const scale = (v: number) => ((v - domainMin) / span) * 100;
            const sorted = [...industryData]
              .map((d, originalIdx) => ({ ...d, originalIdx, delta: Math.round(((d.projected - d.current) / d.current) * 100) }))
              .sort((a, b) => b.projected - a.projected);

            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="relative bg-white/[0.025] border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden"
              >
                {/* Header strip */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
                  <div>
                    <p className="text-white/60 text-xs font-bold uppercase tracking-[0.18em] mb-1">
                      Cost trajectory · per 1,000 employees
                    </p>
                    <p className="text-white/40 text-[12px]">
                      Each rail traces the journey from <span className="text-white/70 font-semibold">FY24 actual</span> →
                      <span className="text-white/70 font-semibold"> FY27 projected</span>. Click any row to deep-dive.
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/30 border border-white/40" />
                      <span className="text-white/55">FY24</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.6)]" />
                      <span className="text-white/55">FY27</span>
                    </div>
                  </div>
                </div>

                {/* Rails */}
                <div className="space-y-3">
                  {sorted.map((d, idx) => {
                    const isSelected = selectedIndustry === d.originalIdx;
                    const currentPct = scale(d.current);
                    const projectedPct = scale(d.projected);
                    return (
                      <motion.button
                        key={d.industry}
                        type="button"
                        onClick={() => setSelectedIndustry(d.originalIdx)}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.5, delay: idx * 0.08 }}
                        data-testid={`rail-${d.industry.toLowerCase().replace(/[^a-z]/g, "-")}`}
                        aria-pressed={isSelected}
                        className={`group w-full text-left rounded-xl px-5 py-5 md:py-6 border transition-all duration-300 ${
                          isSelected
                            ? "border-white/25 bg-white/[0.05] shadow-[0_0_0_1px_rgba(255,255,255,0.05)]"
                            : "border-white/[0.06] bg-transparent hover:border-white/15 hover:bg-white/[0.02]"
                        }`}
                      >
                        <div className="grid grid-cols-12 items-center gap-4 md:gap-6">
                          {/* Industry label */}
                          <div className="col-span-12 md:col-span-3 flex items-center gap-3">
                            <span
                              className="w-3 h-3 rounded-full shrink-0 transition-all"
                              style={{
                                background: d.color,
                                boxShadow: isSelected ? `0 0 14px ${d.color}` : "none",
                              }}
                            />
                            <div className="min-w-0">
                              <div
                                className={`text-[15px] md:text-base font-bold leading-tight transition-colors ${
                                  isSelected ? "text-white" : "text-white/85 group-hover:text-white"
                                }`}
                              >
                                {d.industry}
                              </div>
                              <div className="text-white/40 text-[11px] mt-1 font-medium">Rank #{idx + 1} · FY27 exposure</div>
                            </div>
                          </div>

                          {/* The rail */}
                          <div className="col-span-12 md:col-span-7">
                            <div className="relative h-14">
                              {/* baseline */}
                              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-white/[0.08]" />

                              {/* trajectory line (current → projected) */}
                              <motion.div
                                className="absolute top-1/2 -translate-y-1/2 h-[5px] rounded-full"
                                style={{
                                  left: `${currentPct}%`,
                                  background: `linear-gradient(90deg, ${d.color}55 0%, ${d.color} 100%)`,
                                  boxShadow: isSelected ? `0 0 12px ${d.color}` : `0 0 6px ${d.color}50`,
                                }}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${projectedPct - currentPct}%` }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 1.1, delay: 0.2 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                              />

                              {/* current marker (FY24) */}
                              <motion.div
                                className="absolute top-1/2 -translate-y-1/2"
                                style={{ left: `${currentPct}%` }}
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
                              >
                                <div className="-translate-x-1/2 flex flex-col items-center gap-1.5">
                                  <div
                                    className="w-4 h-4 rounded-full border-[2.5px]"
                                    style={{
                                      borderColor: d.color,
                                      background: "#070c1a",
                                    }}
                                  />
                                  <div
                                    className={`text-[12px] font-mono font-bold transition-colors whitespace-nowrap ${
                                      isSelected ? "text-white" : "text-white/65"
                                    }`}
                                  >
                                    ${d.current}K
                                  </div>
                                </div>
                              </motion.div>

                              {/* projected marker (FY27) — pulsing when selected */}
                              <motion.div
                                className="absolute top-1/2 -translate-y-1/2"
                                style={{ left: `${projectedPct}%` }}
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.45, delay: 0.9 + idx * 0.08, type: "spring", stiffness: 220 }}
                              >
                                <div className="-translate-x-1/2 flex flex-col items-center gap-1.5">
                                  <div className="relative">
                                    {isSelected && (
                                      <motion.div
                                        className="absolute inset-0 rounded-full"
                                        style={{ background: d.color }}
                                        animate={{ scale: [1, 2.1, 1], opacity: [0.55, 0, 0.55] }}
                                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                                      />
                                    )}
                                    <div
                                      className="relative w-5 h-5 rounded-full"
                                      style={{
                                        background: d.color,
                                        boxShadow: `0 0 ${isSelected ? 22 : 12}px ${d.color}`,
                                      }}
                                    />
                                  </div>
                                  <div
                                    className="text-[13px] font-mono font-extrabold whitespace-nowrap"
                                    style={{ color: d.color }}
                                  >
                                    ${d.projected}K
                                  </div>
                                </div>
                              </motion.div>
                            </div>
                          </div>

                          {/* Delta pill */}
                          <div className="col-span-12 md:col-span-2 flex md:justify-end">
                            <motion.div
                              initial={{ opacity: 0, scale: 0.85 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true, margin: "-40px" }}
                              transition={{ duration: 0.4, delay: 1.1 + idx * 0.08 }}
                              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[14px] font-extrabold border transition-all ${
                                isSelected ? "border-white/30 bg-white/[0.08]" : "border-white/[0.12] bg-white/[0.03]"
                              }`}
                            >
                              <svg width="12" height="12" viewBox="0 0 10 10" fill="none">
                                <path d="M5 1 L9 6 L1 6 Z" fill={d.color} />
                              </svg>
                              <span style={{ color: d.color }}>+{d.delta}%</span>
                              <span className="text-white/45 text-[11px] font-mono font-semibold">3yr</span>
                            </motion.div>
                          </div>
                        </div>

                        {/* Expanded narrative — only when selected */}
                        <AnimatePresence initial={false}>
                          {isSelected && (
                            <motion.div
                              key="expanded"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-5 pt-5 border-t border-white/[0.06]">
                                <div>
                                  <p className="text-white/35 text-[10px] font-bold tracking-[0.18em] uppercase mb-1">
                                    Per-1k spread
                                  </p>
                                  <p className="text-white text-base font-bold font-mono">
                                    +${d.projected - d.current}K
                                  </p>
                                </div>
                                <div>
                                  <p className="text-white/35 text-[10px] font-bold tracking-[0.18em] uppercase mb-1">
                                    @ 5,000 staff
                                  </p>
                                  <p className="text-white text-base font-bold font-mono">
                                    ${((d.projected - d.current) * 5).toLocaleString()}K
                                  </p>
                                </div>
                                <div>
                                  <p className="text-white/35 text-[10px] font-bold tracking-[0.18em] uppercase mb-1">
                                    Annualised CAGR
                                  </p>
                                  <p className="text-white text-base font-bold font-mono">
                                    {(((d.projected / d.current) ** (1 / 3) - 1) * 100).toFixed(1)}%
                                  </p>
                                </div>
                                <div>
                                  <p className="text-white/35 text-[10px] font-bold tracking-[0.18em] uppercase mb-1">
                                    Trajectory band
                                  </p>
                                  <p
                                    className="text-base font-bold"
                                    style={{ color: d.color }}
                                  >
                                    {d.delta >= 65 ? "Critical" : d.delta >= 55 ? "Severe" : "Material"}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Footer scale axis */}
                <div className="hidden md:grid grid-cols-12 gap-6 mt-5 pt-4 border-t border-white/[0.06]">
                  <div className="col-span-3" />
                  <div className="col-span-7">
                    <div className="flex justify-between text-[12px] font-mono font-semibold text-white/45">
                      <span>${domainMin}K</span>
                      <span>${Math.round(domainMin + span * 0.25)}K</span>
                      <span>${Math.round(domainMin + span * 0.5)}K</span>
                      <span>${Math.round(domainMin + span * 0.75)}K</span>
                      <span>${domainMax}K</span>
                    </div>
                  </div>
                  <div className="col-span-2" />
                </div>

                <p className="text-white/25 text-[10px] mt-5">
                  Sources: Safe Work Australia, Comcare Annual Report 2024, Everperform analysis.
                </p>
              </motion.div>
            );
          })()}
        </div>
      </section>

      {/* ── AI CLAIMS CRISIS ──────────────────────────────────── */}
      <section id="claims-crisis" className="px-6 md:px-16 py-24 border-t border-white/[0.06]"
        style={{ background: "linear-gradient(180deg, #07101f 0%, #06080f 100%)" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="text-amber-400 text-xs font-bold tracking-[0.18em] uppercase mb-3">The AI-Generated Claims Crisis</p>
            <h2 className="text-white font-extrabold text-4xl md:text-5xl leading-[1.1] tracking-tight mb-4">
              Claims are rising.<br />
              <span className="text-amber-300">The evidence is shrinking.</span>
            </h2>
            <p className="text-white/55 text-base leading-[1.8] max-w-2xl">
              Fair Work Commission data shows psychological injury claims have grown 202% since 2018.
              Critically, in March 2026, Deputy President Hatcher flagged a new and acute threat:
              AI-generated claims with no contemporaneous evidence base — which existing employer
              systems cannot detect or refute.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
            <div className="lg:col-span-3 bg-white/[0.03] border border-white/10 rounded-2xl p-6">
              <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-5">FWC Psychological Injury Claims — Australia</p>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={fwcData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="year" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ background: "#0d1a30", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "#fff" }}
                    formatter={(v: number) => [v.toLocaleString(), "Claims lodged"]}
                    labelStyle={{ color: "rgba(255,255,255,0.7)" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="claims"
                    stroke="#f59e0b"
                    strokeWidth={2.5}
                    dot={{ fill: "#f59e0b", r: 3 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
              <p className="text-white/25 text-[10px] mt-3">* 2026 projected. Source: Fair Work Commission Annual Reports 2018–2025.</p>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-5">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-6 flex-1"
              >
                <p className="text-amber-300 text-[48px] font-extrabold leading-none tracking-tight mb-1">+202%</p>
                <p className="text-white text-sm font-bold mb-1">Claims growth since 2018</p>
                <p className="text-white/45 text-[12px] leading-relaxed">Fastest-growing liability class in Australian employment law — now outpacing all physical injury categories combined.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-6"
              >
                <p className="text-rose-300 text-xs font-bold uppercase tracking-widest mb-2">New in 2026</p>
                <p className="text-white text-sm font-semibold leading-snug">AI-assisted claims lack contemporaneous evidence — making employer defence nearly impossible under current documentation standards.</p>
                <a href="https://www.fwc.gov.au" target="_blank" rel="noopener noreferrer" className="text-rose-400 text-xs underline mt-2 block">Fair Work Commission, Mar 2026 ↗</a>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="bg-gradient-to-r from-amber-900/30 to-amber-800/10 border border-amber-500/25 rounded-2xl p-7"
          >
            <p className="text-amber-300 text-xs font-bold uppercase tracking-widest mb-3">Why existing platforms cannot help</p>
            <p className="text-white/75 text-base leading-[1.75]">
              Every major employee engagement platform — Gallup, Culture Amp, Peakon, Workday — is
              built on <strong className="text-white">anonymous data</strong>. Anonymity was designed
              to encourage honesty. It has instead created the single biggest vulnerability in modern
              employer defence: <strong className="text-white">no contemporaneous, attributed record
              of employer action</strong>. When a claim is lodged, the employer has aggregated trends
              — but nothing that speaks to an individual's experience or the specific interventions taken.
              Everperform is the only platform that creates a real-time, attributed evidence chain
              from signal to action — at the individual and team level.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── EVOLUTION vs REVOLUTION (the thesis) ──────────────── */}
      <section
        id="revolution"
        className="relative overflow-hidden px-6 md:px-16 py-28 border-t border-white/[0.06]"
        style={{ background: "radial-gradient(ellipse at 50% 0%, #0a1428 0%, #04060d 65%)" }}
      >
        {/* faint horizon line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="max-w-6xl mx-auto relative">
          {/* Header */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="md:col-span-7"
            >
              <p className="text-amber-300/90 text-xs font-bold tracking-[0.22em] uppercase mb-4">The Thesis</p>
              <h2 className="text-white font-extrabold text-4xl md:text-6xl leading-[1.05] tracking-tight mb-6">
                Thirty years of evolution.<br />
                <span className="text-white/40">Zero revolution.</span>
              </h2>
              <p className="text-white/60 text-base md:text-lg leading-[1.75]">
                We have spent three decades evolving how organisations engage their people — anonymous feedback platforms,
                top‑down corporate theatre, and ever more disconnected data. The system is broken. And almost everyone is
                still trying to <span className="text-white/85 italic">evolve</span> it.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="md:col-span-5"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] aspect-[3/4] md:aspect-[4/5] shadow-2xl shadow-black/60">
                <img
                  src={CLIFF_IMG}
                  alt="A lone figure stepping off the edge of a cliff into open sky — a metaphor for the moment organisations face when the old engagement model fails."
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  data-testid="img-cliff-edge"
                />
                {/* tonal overlays to integrate with section palette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#04060d] via-[#04060d]/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.06] via-transparent to-blue-500/[0.08] mix-blend-overlay" />

                {/* caption */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-px w-8 bg-amber-300/70" />
                    <p className="text-amber-300/90 text-[10px] font-bold tracking-[0.22em] uppercase">The edge</p>
                  </div>
                  <p className="text-white text-sm md:text-base font-semibold leading-[1.45] max-w-[24ch]">
                    Every organisation eventually arrives here. Few see it coming.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── 1. THE BROKEN EVOLUTION ─────────────────────────── */}
          <div className="mb-16">
            <p className="text-white/35 text-[11px] font-bold tracking-[0.22em] uppercase mb-6">
              30 years of trying — and the same answers
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  era: "1995 →",
                  label: "Anonymous feedback",
                  body: "Engagement surveys, pulse tools and whistle-blower lines that promise candour but deliver aggregate noise. No accountability, no follow-through, no signal.",
                },
                {
                  era: "2005 →",
                  label: "Top-down corporate theatre",
                  body: "Town halls, leadership road-shows and culture decks. A performance of listening — not the practice of it. Trust is asserted, never built.",
                },
                {
                  era: "2015 →",
                  label: "Disconnected data",
                  body: "Separate systems for HRIS, LMS, EAP, WHS, performance and risk. Dashboards everywhere, decisions nowhere. The signal is buried by the time anyone sees it.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  data-testid={`broken-${idx}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 overflow-hidden"
                >
                  {/* "broken" stamp */}
                  <div className="absolute top-3 right-3 text-[10px] font-extrabold tracking-[0.22em] uppercase text-rose-300 bg-rose-500/15 border border-rose-400/50 rounded px-2 py-1">
                    Broken
                  </div>
                  <div className="text-white/45 text-[11px] font-mono font-semibold tracking-wider mb-3">{item.era}</div>
                  <div className="text-white text-xl md:text-[22px] font-extrabold leading-[1.2] tracking-tight mb-4 line-through decoration-rose-400 decoration-[3px] underline-offset-[6px] decoration-clone">
                    {item.label}
                  </div>
                  <p className="text-white/65 text-[13.5px] leading-[1.7]">{item.body}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── 2. THE RESULT ───────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mb-20"
          >
            <p className="text-white/35 text-[11px] font-bold tracking-[0.22em] uppercase mb-6">The result</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06]">
              {[
                {
                  big: "Worst",
                  small: "labour productivity in a generation — flat or declining across most OECD economies.",
                  tone: "rose",
                },
                {
                  big: "Crisis",
                  small: "of workplace mental health — burnout, attrition and psychological injury claims at record highs.",
                  tone: "amber",
                },
                {
                  big: "Knee-jerk",
                  small: "regulation — psychosocial codes of practice imposed because employers failed to lead.",
                  tone: "violet",
                },
              ].map((r, idx) => (
                <div
                  key={idx}
                  data-testid={`result-${idx}`}
                  className="bg-[#04060d] p-7 md:p-9"
                >
                  <div
                    className={`text-3xl md:text-4xl font-extrabold mb-3 ${
                      r.tone === "rose" ? "text-rose-300" : r.tone === "amber" ? "text-amber-300" : "text-violet-300"
                    }`}
                  >
                    {r.big}
                  </div>
                  <p className="text-white/65 text-[13.5px] leading-[1.7]">{r.small}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── 3. THE PIVOT — REVOLUTION ───────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative mb-20 rounded-3xl overflow-hidden border border-white/[0.1]"
            style={{
              background:
                "linear-gradient(135deg, rgba(245,158,11,0.10) 0%, rgba(59,130,246,0.08) 50%, rgba(139,92,246,0.10) 100%)",
            }}
          >
            <div className="relative grid grid-cols-1 md:grid-cols-12 gap-0 items-stretch">
              {/* Lightbulb image — left */}
              <div className="md:col-span-5 relative min-h-[280px] md:min-h-0">
                <img
                  src={LIGHTBULB_IMG}
                  alt="A glowing tungsten lightbulb against pure black — the spark of a new operating model."
                  className="absolute inset-0 w-full h-full object-cover"
                  data-testid="img-revolution-lightbulb"
                />
                {/* fade into the gradient panel on the right */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a1628]/30 md:to-[#0a1628]/60" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#04060d]/40 md:hidden" />
              </div>

              {/* Copy — right */}
              <div className="md:col-span-7 relative px-8 md:px-12 lg:px-16 py-12 md:py-16 lg:py-20 flex flex-col justify-center">
                <p className="text-amber-300/90 text-xs font-bold tracking-[0.28em] uppercase mb-5">
                  What is required
                </p>
                <h3 className="text-white font-extrabold text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight mb-5">
                  Revolution.<br />
                  <span className="text-white/45 text-3xl md:text-4xl lg:text-5xl font-bold">Not another version of the same.</span>
                </h3>
                <p className="text-white/65 text-base md:text-lg leading-[1.75] max-w-2xl">
                  A different operating model — one that connects compliance, wellbeing and performance into a single signal,
                  drives confident action at the people-manager level, and compounds trust over time.
                </p>
              </div>
            </div>
          </motion.div>

          {/* ── 4. EVERPERFORM CUTS THROUGH ─────────────────────── */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <p className="text-blue-400 text-xs font-bold tracking-[0.22em] uppercase mb-3">Everperform cuts through</p>
              <h3 className="text-white font-extrabold text-3xl md:text-4xl leading-[1.1] tracking-tight max-w-3xl">
                One platform. Three connected disciplines. A continuous loop of signal, action and trust.
              </h3>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  word: "Signal",
                  num: "01",
                  body: "The right indicator surfaces at the right moment — attributed, contextual, never anonymous.",
                  accent: "blue",
                },
                {
                  word: "Action",
                  num: "02",
                  body: "Confident, supported decisions by the people-manager — backed by compliance, wellbeing and performance evidence.",
                  accent: "emerald",
                },
                {
                  word: "Trust",
                  num: "03",
                  body: "Compounds with every cycle. The individual is seen and heard. The organisation earns its licence to operate.",
                  accent: "violet",
                },
              ].map((s, idx) => (
                <motion.div
                  key={s.word}
                  data-testid={`sat-${s.word.toLowerCase()}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-7 overflow-hidden"
                >
                  <div className="flex items-baseline justify-between mb-4">
                    <div
                      className={`text-2xl font-extrabold tracking-tight ${
                        s.accent === "blue" ? "text-blue-300" : s.accent === "emerald" ? "text-emerald-300" : "text-violet-300"
                      }`}
                    >
                      {s.word}
                    </div>
                    <div className="text-white/25 text-xs font-mono">{s.num}</div>
                  </div>
                  <p className="text-white/65 text-[13.5px] leading-[1.7]">{s.body}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── 5. THE MANIFESTO CARD ───────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl border border-white/[0.1] p-8 md:p-12 overflow-hidden"
            style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.01) 100%)" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7">
                <p className="text-white/35 text-[11px] font-bold tracking-[0.22em] uppercase mb-4">The manifesto</p>
                <p className="text-white text-2xl md:text-3xl font-bold leading-[1.3] tracking-tight mb-5">
                  Not grand gestures.
                  <span className="text-white/55"> Calm, consistent, deliberate action.</span>
                </p>
                <p className="text-white/60 text-base md:text-lg leading-[1.75]">
                  Efficient. Effective. No noise. This is not an HR problem to be managed —
                  <span className="text-white/90 font-semibold"> it is a strategic advantage to be operated.</span>
                </p>
              </div>
              <div className="md:col-span-5">
                <div className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.04] p-6">
                  <p className="text-amber-300/90 text-[11px] font-bold tracking-[0.22em] uppercase mb-3">
                    The category shift
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="text-rose-300/70 text-sm font-mono mt-0.5 line-through">From</div>
                      <div className="text-white/70 text-sm leading-[1.6]">
                        HR programme · engagement survey · wellbeing initiative
                      </div>
                    </div>
                    <div className="h-px bg-white/[0.08]" />
                    <div className="flex items-start gap-3">
                      <div className="text-emerald-300 text-sm font-mono mt-0.5 font-bold">To</div>
                      <div className="text-white text-sm leading-[1.6] font-semibold">
                        Workforce intelligence as the operating system of the enterprise
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SIGNAL · ACTION · TRUST FRAMEWORK ─────────────────── */}
      <section id="framework" className="px-6 md:px-16 py-24 border-t border-white/[0.06]"
        style={{ background: "#050a14" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-blue-400 text-xs font-bold tracking-[0.18em] uppercase mb-3">The Everperform Architecture</p>
            <h2 className="text-white font-extrabold text-4xl md:text-5xl leading-[1.1] tracking-tight mb-4">
              Signal. Action. Trust.<br />
              <span className="text-white/45">From every level of the organisation.</span>
            </h2>
            <p className="text-white/55 text-base leading-[1.8] max-w-2xl">
              Unlike anonymous platforms that aggregate data into meaningless trends, Everperform's
              <span className="text-white/85 font-semibold"> Transparent Pulse </span>
              methodology runs a continuous listening rhythm across three themes —
              <span className="text-blue-300"> Compliance</span>,
              <span className="text-emerald-300"> Wellbeing</span> and
              <span className="text-violet-300"> Performance</span> —
              surfacing early warning signals straight to the people manager so the individual is seen, heard and supported in time.
            </p>
          </motion.div>

          {/* ── Interactive Journey Map ─────────────────────────── */}
          {(() => {
            const journeyStages = [
              {
                n: "01",
                label: "Listen",
                headline: "Continuous, transparent pulse — never anonymous.",
                body: "Every employee is invited into a transparent listening rhythm across three themes: Compliance, Wellbeing and Performance. Signals are attributed, not aggregated, so the right risk surfaces at the right moment.",
                chips: ["Compliance", "Wellbeing", "Performance"],
                accent: "blue" as const,
              },
              {
                n: "02",
                label: "Seen & Heard",
                headline: "The employee is seen and heard.",
                body: "Pulse signals flow directly to the people manager — not a faceless HR queue. Themes coalesce into early-warning signals tied to the individual, the team and the moment.",
                chips: ["Direct to manager", "Early warning", "Attributed signal"],
                accent: "violet" as const,
              },
              {
                n: "03",
                label: "Act",
                headline: "The manager acts directly.",
                body: "Coaching prompts and acknowledgement loops empower the manager to support the individual on the spot. No tickets, no delay, no \u2018send it to HR\u2019 — just timely, documented care.",
                chips: ["1:1 coaching", "Acknowledgement loop", "Documented action"],
                accent: "emerald" as const,
              },
              {
                n: "04",
                label: "Trust",
                headline: "Trust compounds across the organisation.",
                body: "Continuous listening + attributed action becomes organisational infrastructure. Reactive crisis mode disappears. Every layer — Individual, Manager, Leader, Board — sees the same evidence trail of proactive care.",
                chips: ["EP Score", "Defensible record", "Organisational trust"],
                accent: "sky" as const,
              },
            ];

            const accent: Record<string, { ring: string; text: string; bg: string; border: string; glow: string; chip: string }> = {
              blue:    { ring: "ring-blue-400/60",    text: "text-blue-300",    bg: "bg-blue-500",    border: "border-blue-400/50",    glow: "rgba(59,130,246,0.55)",  chip: "bg-blue-500/15 text-blue-200 border-blue-400/30" },
              violet:  { ring: "ring-violet-400/60",  text: "text-violet-300",  bg: "bg-violet-500",  border: "border-violet-400/50",  glow: "rgba(139,92,246,0.55)", chip: "bg-violet-500/15 text-violet-200 border-violet-400/30" },
              emerald: { ring: "ring-emerald-400/60", text: "text-emerald-300", bg: "bg-emerald-500", border: "border-emerald-400/50", glow: "rgba(16,185,129,0.55)", chip: "bg-emerald-500/15 text-emerald-200 border-emerald-400/30" },
              sky:     { ring: "ring-sky-400/60",     text: "text-sky-300",     bg: "bg-sky-500",     border: "border-sky-400/50",     glow: "rgba(14,165,233,0.55)", chip: "bg-sky-500/15 text-sky-200 border-sky-400/30" },
            };

            const stage = journeyStages[journeyStage];
            const a = accent[stage.accent];

            return (
              <div
                className="mb-14"
                onMouseEnter={() => setJourneyPaused(true)}
                onMouseLeave={() => setJourneyPaused(false)}
              >
                {/* Stage selector */}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <p className="text-white/45 text-xs font-semibold tracking-wider uppercase">The continuous trust loop</p>
                  <button
                    type="button"
                    onClick={() => setJourneyPaused((p) => !p)}
                    aria-pressed={journeyPaused}
                    data-testid="button-journey-playpause"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/25 text-white/70 text-[11px] font-semibold tracking-wider transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
                  >
                    {journeyPaused ? (
                      <><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg> PLAY</>
                    ) : (
                      <><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg> PAUSE</>
                    )}
                  </button>
                </div>
                <div role="tablist" aria-label="Trust loop stages" className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                  {journeyStages.map((s, i) => {
                    const active = i === journeyStage;
                    const past = i < journeyStage;
                    const sa = accent[s.accent];
                    return (
                      <button
                        key={s.n}
                        role="tab"
                        aria-selected={active}
                        aria-current={active ? "step" : undefined}
                        onClick={() => { setJourneyStage(i); setJourneyPaused(true); }}
                        data-testid={`button-journey-stage-${i}`}
                        className={`text-left rounded-xl border px-4 py-3 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60 ${
                          active
                            ? `${sa.border} bg-white/[0.04]`
                            : "border-white/10 bg-white/[0.015] hover:bg-white/[0.03] hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[10px] font-bold tracking-wider ${active ? sa.text : "text-white/35"}`}>
                            {s.n}
                          </span>
                          <span className={`text-xs font-semibold ${active ? "text-white" : "text-white/55"}`}>
                            {s.label}
                          </span>
                        </div>
                        <div className="h-[3px] rounded-full bg-white/8 overflow-hidden">
                          <motion.div
                            initial={false}
                            animate={{ width: active ? "100%" : past ? "100%" : "0%" }}
                            transition={{ duration: active && !journeyPaused && !journeyReducedMotion ? 5.4 : 0.4, ease: "linear" }}
                            className={`h-full ${active || past ? sa.bg : ""}`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Journey scene */}
                <div
                  className="relative rounded-3xl border border-white/10 overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #07112a 0%, #0a1730 100%)", height: 460 }}
                >
                  {/* Subtle backdrop grid */}
                  <div
                    className="absolute inset-0 opacity-[0.18]"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                      backgroundSize: "44px 44px",
                    }}
                  />

                  {/* Stage label badge */}
                  <div className="absolute top-5 left-5 flex items-center gap-2 z-10">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider ${a.chip} border`}>
                      STAGE {stage.n} · {stage.label.toUpperCase()}
                    </span>
                  </div>

                  {/* Pause indicator */}
                  {journeyPaused && (
                    <div className="absolute top-5 right-5 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider bg-white/10 text-white/60 border border-white/15">
                      PAUSED
                    </div>
                  )}

                  {/* Three actors: Employee · Manager · Organisation */}
                  <div className="absolute inset-0 flex items-center justify-around px-8 md:px-12 pt-8">
                    {/* EMPLOYEE */}
                    <div className="relative flex flex-col items-center" style={{ width: 200 }}>
                      {/* Pulse rings (stage 0) */}
                      {!journeyReducedMotion && journeyStage === 0 && [0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="absolute rounded-full border border-blue-400/40"
                          style={{ width: 90, height: 90, top: 25, left: "50%", x: "-50%" }}
                          initial={{ scale: 0.6, opacity: 0.7 }}
                          animate={{ scale: 2.4, opacity: 0 }}
                          transition={{ duration: 2.6, delay: i * 0.85, repeat: Infinity, ease: "easeOut" }}
                        />
                      ))}
                      <motion.div
                        animate={{ boxShadow: journeyStage === 0 ? `0 0 60px ${accent.blue.glow}` : "0 0 0 rgba(0,0,0,0)" }}
                        transition={{ duration: 0.6 }}
                        className="relative w-[90px] h-[90px] rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-bold text-2xl ring-4 ring-blue-500/20"
                      >
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" /></svg>
                      </motion.div>
                      <div className="mt-3 text-center">
                        <div className="text-white font-bold text-sm">Individual</div>
                        <div className="text-white/45 text-[11px]">Employee</div>
                      </div>
                      {/* Theme pills (visible always, animated on stage 0) */}
                      <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                        {[
                          { label: "Compliance", c: "bg-blue-500/20 text-blue-200 border-blue-400/30" },
                          { label: "Wellbeing", c: "bg-emerald-500/20 text-emerald-200 border-emerald-400/30" },
                          { label: "Performance", c: "bg-violet-500/20 text-violet-200 border-violet-400/30" },
                        ].map((t, i) => (
                          <motion.span
                            key={t.label}
                            animate={{
                              scale: journeyStage === 0 && !journeyReducedMotion ? [1, 1.08, 1] : 1,
                              opacity: journeyStage === 0 ? 1 : 0.55,
                            }}
                            transition={{ duration: 1.6, repeat: journeyStage === 0 ? Infinity : 0, delay: i * 0.4 }}
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${t.c}`}
                          >
                            {t.label}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* MANAGER */}
                    <div className="relative flex flex-col items-center" style={{ width: 200 }}>
                      <motion.div
                        animate={{
                          boxShadow: journeyStage >= 1 && journeyStage <= 2 ? `0 0 60px ${accent[stage.accent].glow}` : "0 0 0 rgba(0,0,0,0)",
                          scale: journeyStage === 1 ? [1, 1.05, 1] : 1,
                        }}
                        transition={{ duration: journeyStage === 1 ? 1.4 : 0.6, repeat: journeyStage === 1 ? Infinity : 0 }}
                        className={`w-[90px] h-[90px] rounded-2xl bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center text-white ring-4 ${journeyStage >= 1 ? "ring-violet-500/30" : "ring-white/5"}`}
                      >
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" /></svg>
                      </motion.div>
                      <div className="mt-3 text-center">
                        <div className="text-white font-bold text-sm">People Manager</div>
                        <div className="text-white/45 text-[11px]">Sees · Hears · Acts</div>
                      </div>
                      {/* Action badge (stage 2) */}
                      <AnimatePresence>
                        {journeyStage === 2 && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="mt-3 flex flex-wrap justify-center gap-1.5"
                          >
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-emerald-500/20 text-emerald-200 border-emerald-400/30">1:1 Conversation</span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-emerald-500/20 text-emerald-200 border-emerald-400/30">Acknowledged</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* ORGANISATION */}
                    <div className="relative flex flex-col items-center" style={{ width: 200 }}>
                      <motion.div
                        animate={{ boxShadow: journeyStage === 3 ? `0 0 70px ${accent.sky.glow}` : "0 0 0 rgba(0,0,0,0)" }}
                        transition={{ duration: 0.6 }}
                        className={`relative w-[110px] h-[90px] rounded-2xl bg-gradient-to-br from-sky-500/30 to-blue-700/30 border ${journeyStage === 3 ? "border-sky-400/60" : "border-white/15"} flex items-center justify-center`}
                      >
                        {/* Mini hierarchy nodes */}
                        <svg width="80" height="60" viewBox="0 0 80 60">
                          <circle cx="40" cy="10" r="6" fill={journeyStage === 3 ? "#38bdf8" : "rgba(255,255,255,0.35)"} />
                          <circle cx="20" cy="32" r="5" fill={journeyStage === 3 ? "#a78bfa" : "rgba(255,255,255,0.3)"} />
                          <circle cx="60" cy="32" r="5" fill={journeyStage === 3 ? "#a78bfa" : "rgba(255,255,255,0.3)"} />
                          <circle cx="14" cy="52" r="4" fill={journeyStage === 3 ? "#34d399" : "rgba(255,255,255,0.25)"} />
                          <circle cx="34" cy="52" r="4" fill={journeyStage === 3 ? "#34d399" : "rgba(255,255,255,0.25)"} />
                          <circle cx="54" cy="52" r="4" fill={journeyStage === 3 ? "#34d399" : "rgba(255,255,255,0.25)"} />
                          <circle cx="70" cy="52" r="4" fill={journeyStage === 3 ? "#34d399" : "rgba(255,255,255,0.25)"} />
                          <line x1="40" y1="16" x2="20" y2="27" stroke={journeyStage === 3 ? "#38bdf8" : "rgba(255,255,255,0.18)"} strokeWidth="1.2" />
                          <line x1="40" y1="16" x2="60" y2="27" stroke={journeyStage === 3 ? "#38bdf8" : "rgba(255,255,255,0.18)"} strokeWidth="1.2" />
                          <line x1="20" y1="37" x2="14" y2="48" stroke={journeyStage === 3 ? "#a78bfa" : "rgba(255,255,255,0.18)"} strokeWidth="1.2" />
                          <line x1="20" y1="37" x2="34" y2="48" stroke={journeyStage === 3 ? "#a78bfa" : "rgba(255,255,255,0.18)"} strokeWidth="1.2" />
                          <line x1="60" y1="37" x2="54" y2="48" stroke={journeyStage === 3 ? "#a78bfa" : "rgba(255,255,255,0.18)"} strokeWidth="1.2" />
                          <line x1="60" y1="37" x2="70" y2="48" stroke={journeyStage === 3 ? "#a78bfa" : "rgba(255,255,255,0.18)"} strokeWidth="1.2" />
                        </svg>
                      </motion.div>
                      <div className="mt-3 text-center">
                        <div className="text-white font-bold text-sm">Organisation</div>
                        <div className="text-white/45 text-[11px]">Board · Leaders · Teams</div>
                      </div>
                      <AnimatePresence>
                        {journeyStage === 3 && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="mt-3 px-3 py-1 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/40 text-[10px] font-bold tracking-wider"
                          >
                            ✓ EP SCORE · TRUST RECORD
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Connecting flow lines (SVG overlay) */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="flowGradStage1" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(59,130,246,0)" />
                        <stop offset="50%" stopColor="rgba(139,92,246,0.9)" />
                        <stop offset="100%" stopColor="rgba(139,92,246,0)" />
                      </linearGradient>
                      <linearGradient id="flowGradStage2" x1="100%" y1="0%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="rgba(16,185,129,0)" />
                        <stop offset="50%" stopColor="rgba(16,185,129,0.9)" />
                        <stop offset="100%" stopColor="rgba(16,185,129,0)" />
                      </linearGradient>
                      <linearGradient id="flowGradStage3" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(139,92,246,0)" />
                        <stop offset="50%" stopColor="rgba(56,189,248,0.9)" />
                        <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                      </linearGradient>
                    </defs>

                    {/* Static dimmed connectors */}
                    <line x1="22%" y1="50%" x2="48%" y2="50%" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" strokeDasharray="4 6" />
                    <line x1="52%" y1="50%" x2="78%" y2="50%" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" strokeDasharray="4 6" />

                    {/* Animated active flow */}
                    {journeyStage === 1 && (
                      <motion.line
                        x1="22%" y1="50%" x2="48%" y2="50%"
                        stroke="url(#flowGradStage1)" strokeWidth="3"
                        initial={{ pathLength: 0, opacity: 0.2 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.2, repeat: Infinity, repeatType: "loop" }}
                      />
                    )}
                    {journeyStage === 2 && (
                      <motion.line
                        x1="48%" y1="50%" x2="22%" y2="50%"
                        stroke="url(#flowGradStage2)" strokeWidth="3"
                        initial={{ pathLength: 0, opacity: 0.2 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.2, repeat: Infinity, repeatType: "loop" }}
                      />
                    )}
                    {journeyStage === 3 && (
                      <>
                        <motion.line
                          x1="22%" y1="50%" x2="78%" y2="50%"
                          stroke="url(#flowGradStage3)" strokeWidth="3"
                          initial={{ pathLength: 0, opacity: 0.2 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 1.4, repeat: Infinity }}
                        />
                      </>
                    )}
                  </svg>

                  {/* Crossed-out HR queue (stage 2) — emphasises NOT sending to HR */}
                  <AnimatePresence>
                    {journeyStage === 2 && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-400/30"
                      >
                        <span className="text-rose-300/90 text-[11px] font-semibold line-through decoration-rose-400/70">
                          Reactive crisis ticket → HR queue
                        </span>
                        <span className="text-emerald-300 text-[11px] font-bold">Replaced by direct manager support</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Stage detail panel */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage.n}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
                    className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
                  >
                    <div className="md:col-span-2">
                      <h3 className={`text-2xl md:text-3xl font-extrabold leading-tight mb-3 ${a.text}`}>
                        {stage.headline}
                      </h3>
                      <p className="text-white/70 text-[15px] leading-[1.7]">{stage.body}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 md:justify-end">
                      {stage.chips.map((c) => (
                        <span key={c} className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${a.chip}`}>
                          {c}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Reactive vs Continuous comparison */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-rose-500/25 bg-rose-500/[0.04] p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-rose-300 text-[10px] font-bold tracking-[0.18em]">THE OLD MODEL</span>
                    </div>
                    <h4 className="text-white font-bold text-lg mb-2">Reactive crisis mode</h4>
                    <p className="text-white/60 text-sm leading-[1.7]">
                      Annual surveys. Anonymous trends. Problems escalate silently until they land on HR's desk
                      as a complaint, a claim, or a resignation. By then, evidence of care does not exist.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {["Annual cadence", "Anonymous data", "HR-led triage", "Late intervention"].map((c) => (
                        <span key={c} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/5 text-white/45 border border-white/10 line-through decoration-rose-400/60">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.05] p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-emerald-300 text-[10px] font-bold tracking-[0.18em]">EVERPERFORM</span>
                    </div>
                    <h4 className="text-white font-bold text-lg mb-2">Continuous trust loop</h4>
                    <p className="text-white/60 text-sm leading-[1.7]">
                      Transparent pulse. Attributed signal. Manager-led action. Every interaction strengthens
                      the trust record — turning people risk into a compounding organisational asset.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {["Continuous listening", "Attributed signal", "Manager acts", "Documented care"].map((c) => (
                        <span key={c} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-200 border border-emerald-400/30">
                          ✓ {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Comparison table */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-2xl border border-white/10"
          >
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "#0d1a2e" }}>
                  <th className="text-left py-4 px-6 text-white/40 text-xs font-bold uppercase tracking-wider border-b border-white/10">Capability</th>
                  <th className="text-center py-4 px-4 text-white/40 text-xs font-bold uppercase tracking-wider border-b border-white/10">Anonymous Platforms</th>
                  <th className="text-center py-4 px-4 text-blue-300 text-xs font-bold uppercase tracking-wider border-b border-white/10 bg-blue-500/10">Everperform</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Individual-level risk signals", false, true],
                  ["Attributed action records", false, true],
                  ["Psychosocial hazard mapping (17 categories)", false, true],
                  ["Defensible evidence for WHS/FWC claims", false, true],
                  ["Real-time manager coaching prompts", false, true],
                  ["M&A people risk diagnostic", false, true],
                  ["AI-signal detection & anomaly flags", false, true],
                  ["Anonymous trend aggregation only", true, false],
                ].map(([cap, anon, ep], i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent" }}>
                    <td className="py-3.5 px-6 text-white/70 border-b border-white/[0.06]">{cap as string}</td>
                    <td className="py-3.5 px-4 text-center border-b border-white/[0.06]">
                      {anon ? <span className="text-white/30 text-base">✓</span> : <span className="text-white/15 text-base">—</span>}
                    </td>
                    <td className="py-3.5 px-4 text-center border-b border-white/[0.06] bg-blue-500/[0.04]">
                      {ep ? <span className="text-blue-400 text-base">✓</span> : <span className="text-rose-400/50 text-base">✗</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ── THE PARTNERSHIP (Evidence + Multi-level + Domino) ─────────────────────────── */}
      <section id="partnership" className="relative overflow-hidden px-6 md:px-16 py-24 border-t border-white/[0.06]"
        style={{ background: "linear-gradient(180deg, #050a14 0%, #07112a 60%, #0a1730 100%)" }}
      >
        {/* Backdrop grid */}
        <div
          className="absolute inset-0 opacity-[0.10] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="relative max-w-6xl mx-auto">
          {/* ── In-presentation co-brand banner ───────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mb-12 rounded-3xl border border-white/[0.10] overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(13,31,92,0.35) 0%, rgba(7,17,42,0.6) 50%, rgba(59,130,246,0.18) 100%)",
            }}
            data-testid="cobrand-banner"
          >
            <div className="px-8 md:px-12 py-10 md:py-12 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14">
              {/* Marsh side */}
              <div className="flex items-center gap-5">
                <img src={MARSH_M} alt="Marsh" className="h-20 md:h-28 object-contain brightness-[3] invert" />
                <img src={MARSH_LOGO} alt="Marsh" className="h-14 md:h-20 object-contain brightness-[3] invert" />
              </div>

              {/* divider × */}
              <div className="flex flex-col items-center gap-2">
                <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
                <span className="text-white/40 text-2xl md:text-3xl font-light">×</span>
                <div className="hidden md:block w-px h-16 bg-gradient-to-b from-white/30 via-transparent to-transparent" />
              </div>

              {/* Everperform side */}
              <div className="flex items-center gap-4">
                <img src={EP_LOGO} alt="Everperform" className="h-16 w-16 md:h-20 md:w-20 object-contain" />
                <span className="text-white text-2xl md:text-4xl font-extrabold tracking-tight">Everperform</span>
              </div>
            </div>
            <div className="border-t border-white/[0.08] px-8 md:px-12 py-4 text-center">
              <p className="text-white/55 text-[11px] md:text-xs font-bold tracking-[0.28em] uppercase">
                A People-Risk Intelligence Partnership for Marsh Pacific
              </p>
            </div>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 max-w-3xl"
          >
            <p className="text-blue-400 text-xs font-bold tracking-[0.18em] uppercase mb-3">Marsh × Everperform · The Partnership</p>
            <h2 className="text-white font-extrabold text-4xl md:text-5xl leading-[1.1] tracking-tight mb-5">
              A data-driven workforce intelligence partnership.<br />
              <span className="text-white/45">Evidence at every level. Certainty across the book.</span>
            </h2>
            <p className="text-white/65 text-base leading-[1.8]">
              Together, Marsh and Everperform form the first people-risk partnership that operates at every level of risk —
              from the individual employee to the entire industry — backed by decades of organisational science. The result is
              measurable certainty for investment, insurance, partnership and productivity decisions.
            </p>
          </motion.div>

          {/* ── 1. FOUR LEVELS OF PEOPLE RISK ───────────────────────── */}
          {(() => {
            const levels = [
              {
                key: "individual",
                label: "Individual",
                short: "01 · Individual",
                tag: "Person-level signal",
                accent: "blue",
                description:
                  "Every employee has a real-time wellbeing, performance and psychosocial-safety signal. Risk is visible and attributable before it becomes a claim, an exit, or a complaint.",
                signal: "Personal pulse, manager connection, psychosocial hazard exposure",
                advisory: "Coaching prompts, acknowledgement loops, individual care record",
                outcome: "Reduces regrettable attrition and FWC psychosocial claims at source",
                stat: { value: "23%", label: "lift in productivity for engaged individuals", source: "Gallup Q12, 2024" },
              },
              {
                key: "team",
                label: "Team",
                short: "02 · Team",
                tag: "Manager-led intelligence",
                accent: "violet",
                description:
                  "The team is where culture is made or broken. Manager-team connection signals reveal where psychological safety, trust and performance are compounding — and where they are eroding.",
                signal: "Team connection score, manager effectiveness, psychosocial cluster heatmap",
                advisory: "Targeted manager coaching, real-time intervention, peer-team benchmark",
                outcome: "Lifts team performance and prevents toxic-culture cascade",
                stat: { value: "#1", label: "predictor of high-performing teams: psychological safety", source: "Google · Project Aristotle, 2015" },
              },
              {
                key: "organisation",
                label: "Organisation",
                short: "03 · Organisation",
                tag: "Whole-of-enterprise risk",
                accent: "emerald",
                description:
                  "An aggregated, attributed evidence trail across every layer — Board, Executive, Leaders, Managers, Individuals. The EP Score becomes the organisation's living people-risk balance sheet.",
                signal: "EP Score trend, division wellbeing, compliance posture, hazard heatmap",
                advisory: "Board-grade reporting, M&A diagnostic, defensible WHS evidence",
                outcome: "Drops attrition, reduces premium volatility, hardens defensibility",
                stat: { value: "10.4×", label: "stronger predictor of attrition: toxic culture vs pay", source: "MIT Sloan · Sull, 2022" },
              },
              {
                key: "industry",
                label: "Industry",
                short: "04 · Industry",
                tag: "Portfolio benchmark",
                accent: "sky",
                description:
                  "Anonymised, sector-level intelligence creates the first true industry benchmark for people risk — enabling Marsh to price, advise and underwrite with portfolio-grade insight no broker can match.",
                signal: "Sector EP Score distribution, hazard prevalence, claims-leading indicators",
                advisory: "Sector benchmark, underwriting intelligence, portfolio reinsurance signal",
                outcome: "Gives Marsh a defensible category position in people risk advisory",
                stat: { value: "$1T", label: "lost globally each year to anxiety and depression", source: "WHO · World Mental Health Report, 2022" },
              },
            ];

            const levelAccent: Record<string, { text: string; bg: string; border: string; chipBg: string }> = {
              blue:    { text: "text-blue-300",    bg: "bg-blue-500",    border: "border-blue-400/50",    chipBg: "bg-blue-500/15 text-blue-200 border-blue-400/30" },
              violet:  { text: "text-violet-300",  bg: "bg-violet-500",  border: "border-violet-400/50",  chipBg: "bg-violet-500/15 text-violet-200 border-violet-400/30" },
              emerald: { text: "text-emerald-300", bg: "bg-emerald-500", border: "border-emerald-400/50", chipBg: "bg-emerald-500/15 text-emerald-200 border-emerald-400/30" },
              sky:     { text: "text-sky-300",     bg: "bg-sky-500",     border: "border-sky-400/50",     chipBg: "bg-sky-500/15 text-sky-200 border-sky-400/30" },
            };

            const lvl = levels[selectedLevel];
            const la = levelAccent[lvl.accent];

            // Schematic node counts per level
            const schematic = (key: string) => {
              if (key === "individual") return [{ x: 50, y: 50, r: 22 }];
              if (key === "team") return [
                { x: 50, y: 30, r: 12 }, { x: 25, y: 65, r: 12 }, { x: 50, y: 65, r: 12 }, { x: 75, y: 65, r: 12 },
              ];
              if (key === "organisation") return [
                { x: 50, y: 18, r: 9 },
                { x: 25, y: 42, r: 8 }, { x: 75, y: 42, r: 8 },
                { x: 14, y: 70, r: 6 }, { x: 36, y: 70, r: 6 }, { x: 64, y: 70, r: 6 }, { x: 86, y: 70, r: 6 },
              ];
              return Array.from({ length: 14 }, (_, i) => ({
                x: 12 + (i % 7) * 13, y: 28 + Math.floor(i / 7) * 28, r: 5,
              }));
            };

            return (
              <div className="mb-24">
                <p className="text-white/45 text-xs font-semibold tracking-wider uppercase mb-4">Four levels of people risk</p>

                {/* Tabs */}
                <div role="tablist" aria-label="People risk levels" className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                  {levels.map((l, i) => {
                    const active = i === selectedLevel;
                    const a = levelAccent[l.accent];
                    return (
                      <button
                        key={l.key}
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedLevel(i)}
                        data-testid={`button-level-${l.key}`}
                        className={`text-left rounded-xl border px-4 py-3 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60 ${
                          active ? `${a.border} bg-white/[0.05]` : "border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20"
                        }`}
                      >
                        <div className={`text-[10px] font-bold tracking-wider mb-1 ${active ? a.text : "text-white/35"}`}>{l.short}</div>
                        <div className={`text-sm font-semibold ${active ? "text-white" : "text-white/55"}`}>{l.tag}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Detail panel */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={lvl.key}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45 }}
                    className="grid grid-cols-1 md:grid-cols-5 gap-6 rounded-3xl border border-white/10 p-6 md:p-8"
                    style={{ background: "linear-gradient(135deg, rgba(13,31,92,0.18) 0%, rgba(7,17,42,0.6) 100%)" }}
                  >
                    {/* Schematic */}
                    <div className="md:col-span-2 relative rounded-2xl border border-white/10 bg-black/20 overflow-hidden" style={{ minHeight: 240 }}>
                      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                        {/* Connection lines for hierarchy levels */}
                        {lvl.key === "team" && (
                          <>
                            <line x1="50" y1="30" x2="25" y2="65" stroke="rgba(167,139,250,0.55)" strokeWidth="0.6" />
                            <line x1="50" y1="30" x2="50" y2="65" stroke="rgba(167,139,250,0.55)" strokeWidth="0.6" />
                            <line x1="50" y1="30" x2="75" y2="65" stroke="rgba(167,139,250,0.55)" strokeWidth="0.6" />
                          </>
                        )}
                        {lvl.key === "organisation" && (
                          <>
                            <line x1="50" y1="18" x2="25" y2="42" stroke="rgba(16,185,129,0.5)" strokeWidth="0.6" />
                            <line x1="50" y1="18" x2="75" y2="42" stroke="rgba(16,185,129,0.5)" strokeWidth="0.6" />
                            <line x1="25" y1="42" x2="14" y2="70" stroke="rgba(16,185,129,0.4)" strokeWidth="0.5" />
                            <line x1="25" y1="42" x2="36" y2="70" stroke="rgba(16,185,129,0.4)" strokeWidth="0.5" />
                            <line x1="75" y1="42" x2="64" y2="70" stroke="rgba(16,185,129,0.4)" strokeWidth="0.5" />
                            <line x1="75" y1="42" x2="86" y2="70" stroke="rgba(16,185,129,0.4)" strokeWidth="0.5" />
                          </>
                        )}
                        {schematic(lvl.key).map((n, i) => (
                          <motion.circle
                            key={i}
                            cx={n.x}
                            cy={n.y}
                            r={n.r * 0.4}
                            fill={
                              lvl.accent === "blue" ? "#60a5fa" :
                              lvl.accent === "violet" ? "#a78bfa" :
                              lvl.accent === "emerald" ? "#34d399" : "#38bdf8"
                            }
                            initial={{ scale: 0.4, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                          />
                        ))}
                        {/* Connecting mesh for industry */}
                        {lvl.key === "industry" && schematic("industry").slice(0, 13).map((n, i) => {
                          const arr = schematic("industry");
                          return (
                            <line
                              key={`ln-${i}`}
                              x1={n.x} y1={n.y} x2={arr[i + 1].x} y2={arr[i + 1].y}
                              stroke="rgba(56,189,248,0.25)" strokeWidth="0.4"
                            />
                          );
                        })}
                      </svg>
                      <div className="absolute bottom-3 left-4">
                        <div className={`text-[10px] font-bold tracking-wider ${la.text}`}>{lvl.short}</div>
                        <div className="text-white text-lg font-bold">{lvl.label} level</div>
                      </div>
                    </div>

                    {/* Detail */}
                    <div className="md:col-span-3 flex flex-col">
                      <p className="text-white/80 text-base leading-[1.8] mb-5">{lvl.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                        <div className="rounded-xl border border-white/10 p-3.5 bg-white/[0.02]">
                          <p className="text-[9px] font-bold tracking-wider text-white/40 mb-1.5">SIGNAL</p>
                          <p className="text-white/80 text-[12.5px] leading-snug">{lvl.signal}</p>
                        </div>
                        <div className="rounded-xl border border-white/10 p-3.5 bg-white/[0.02]">
                          <p className="text-[9px] font-bold tracking-wider text-white/40 mb-1.5">MARSH ADVISORY</p>
                          <p className="text-white/80 text-[12.5px] leading-snug">{lvl.advisory}</p>
                        </div>
                        <div className="rounded-xl border border-white/10 p-3.5 bg-white/[0.02]">
                          <p className="text-[9px] font-bold tracking-wider text-white/40 mb-1.5">OUTCOME</p>
                          <p className="text-white/80 text-[12.5px] leading-snug">{lvl.outcome}</p>
                        </div>
                      </div>
                      <div className={`mt-auto rounded-xl border ${la.border} px-4 py-3 flex items-center gap-4`} style={{ background: "rgba(255,255,255,0.025)" }}>
                        <div className={`text-3xl md:text-4xl font-extrabold ${la.text} leading-none`}>{lvl.stat.value}</div>
                        <div className="flex-1">
                          <div className="text-white/80 text-[13px] leading-snug">{lvl.stat.label}</div>
                          <div className="text-white/40 text-[10px] mt-0.5">— {lvl.stat.source}</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            );
          })()}

          {/* ── 2. THE EVIDENCE (Research grid) ───────────────────────── */}
          <div className="mb-24">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-8 max-w-3xl"
            >
              <p className="text-emerald-300 text-xs font-bold tracking-[0.18em] uppercase mb-3">The evidence</p>
              <h3 className="text-white font-bold text-3xl md:text-4xl leading-[1.15] tracking-tight mb-3">
                Safe, supported people perform better.
              </h3>
              <p className="text-white/60 text-[15px] leading-[1.8]">
                Half a century of organisational research draws a direct line from psychological safety, wellbeing,
                engagement and manager–employee connection to performance, retention and productivity. The case is
                no longer debated — only acted on, or not.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  source: "Gallup",
                  pub: "Q12 Meta-Analysis · 2024",
                  stat: "23%",
                  label: "more profitable",
                  body: "Engaged business units are 23% more profitable, 18% more productive in sales, and have 81% lower absenteeism than disengaged peers.",
                  accent: "blue",
                },
                {
                  source: "Edmondson · Harvard Business School",
                  pub: "Administrative Science Quarterly · 1999; The Fearless Organization · 2018",
                  stat: "#1",
                  label: "predictor of team learning",
                  body: "Across two decades of peer-reviewed research, psychological safety is consistently the strongest documented predictor of team learning, innovation and sustained performance.",
                  accent: "violet",
                },
                {
                  source: "Google · Project Aristotle",
                  pub: "re:Work · 2015",
                  stat: "5",
                  label: "traits of high-performing teams",
                  body: "Of five traits identified in Google's two-year study of 180+ teams, psychological safety was 'far and away the most important'.",
                  accent: "sky",
                },
                {
                  source: "MIT Sloan · Donald Sull",
                  pub: "Toxic Culture & the Great Resignation · 2022",
                  stat: "10.4×",
                  label: "stronger than pay in predicting attrition",
                  body: "A toxic corporate culture is 10.4 times more powerful than compensation in predicting voluntary turnover — the dominant driver of regrettable departures.",
                  accent: "rose",
                },
                {
                  source: "Deloitte UK · Mental Health & Employers",
                  pub: "Refreshing the case for investment · 2022",
                  stat: "$5.30",
                  label: "average return per $1 invested",
                  body: "Deloitte's longitudinal study of UK employers found an average return of £5.30 (≈ $5 USD) for every £1 invested in workplace mental health interventions — driven by reduced absence, presenteeism and turnover.",
                  accent: "emerald",
                },
                {
                  source: "WHO · World Mental Health Report",
                  pub: "World Health Organization · 2022",
                  stat: "$1T",
                  label: "lost annually to anxiety & depression",
                  body: "Globally, depression and anxiety cost the economy an estimated US$1 trillion every year in lost productivity — a tax on every untreated workforce.",
                  accent: "amber",
                },
              ].map((r, i) => {
                const cardAccent: Record<string, string> = {
                  blue: "text-blue-300", violet: "text-violet-300", sky: "text-sky-300",
                  rose: "text-rose-300", emerald: "text-emerald-300", amber: "text-amber-300",
                };
                return (
                  <motion.div
                    key={r.source}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                    data-testid={`card-research-${i}`}
                    className="rounded-2xl border border-white/10 p-6 hover:border-white/25 hover:bg-white/[0.03] transition"
                    style={{ background: "rgba(255,255,255,0.018)" }}
                  >
                    <div className={`text-4xl md:text-5xl font-extrabold leading-none mb-1 ${cardAccent[r.accent]}`}>{r.stat}</div>
                    <div className="text-white/55 text-xs font-semibold mb-4">{r.label}</div>
                    <p className="text-white/75 text-[13.5px] leading-[1.65] mb-4">{r.body}</p>
                    <div className="pt-3 border-t border-white/[0.07]">
                      <div className="text-white text-[12.5px] font-semibold">{r.source}</div>
                      <div className="text-white/35 text-[11px]">{r.pub}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <p className="text-white/35 text-[11px] mt-5 leading-relaxed max-w-3xl">
              Sources cited are publicly available peer-reviewed studies, organisational meta-analyses and government statistics.
              Full bibliographic references provided on request to Marsh Pacific leadership.
            </p>
          </div>

          {/* ── 3. THE DOMINO EFFECT ───────────────────────────────── */}
          <div className="mb-24">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-8 max-w-3xl"
            >
              <p className="text-rose-300 text-xs font-bold tracking-[0.18em] uppercase mb-3">The cost of inaction</p>
              <h3 className="text-white font-bold text-3xl md:text-4xl leading-[1.15] tracking-tight mb-3">
                The domino effect of unmanaged people risk.
              </h3>
              <p className="text-white/60 text-[15px] leading-[1.8]">
                When wellbeing, engagement and trust go unmeasured, the consequences cascade — quietly, then catastrophically.
                Each tile is a multiplier on the next.
              </p>
            </motion.div>

            <motion.div
              onViewportEnter={() => setDominoVisible(true)}
              viewport={{ once: true, margin: "-100px" }}
              className="relative rounded-3xl border border-rose-500/15 p-6 md:p-8"
              style={{ background: "linear-gradient(135deg, rgba(244,63,94,0.04) 0%, rgba(7,17,42,0.6) 100%)" }}
            >
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
                {[
                  { stage: "01", title: "Disengagement", stat: "$8.8T", caption: "lost globally to disengagement", source: "Gallup, 2023" },
                  { stage: "02", title: "Burnout & absence", stat: "+37%", caption: "rise in serious mental health claims (AU, 2017-22)", source: "Safe Work Australia · AWCS 2024" },
                  { stage: "03", title: "Regrettable departures", stat: "50–200%", caption: "of salary to replace each leaver", source: "SHRM" },
                  { stage: "04", title: "Psychosocial claims", stat: "3×", caption: "higher cost than physical injury claims", source: "Comcare" },
                  { stage: "05", title: "Premium uplift", stat: "+70%", caption: "growth in psychological injury claim volume", source: "FWC" },
                  { stage: "06", title: "Cultural collapse", stat: "10.4×", caption: "toxic culture vs pay drives attrition", source: "MIT Sloan" },
                ].map((d, i) => (
                  <motion.div
                    key={d.stage}
                    initial={{ opacity: 0, y: 30, rotateZ: -4 }}
                    animate={dominoVisible ? { opacity: 1, y: 0, rotateZ: 0 } : {}}
                    transition={{ duration: 0.55, delay: i * 0.18, ease: "easeOut" }}
                    data-testid={`domino-${d.stage}`}
                    className="relative rounded-xl border border-rose-400/25 p-4"
                    style={{ background: "linear-gradient(180deg, rgba(244,63,94,0.08) 0%, rgba(244,63,94,0.02) 100%)" }}
                  >
                    {/* Arrow connector — show on md+ between cards */}
                    {i < 5 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={dominoVisible ? { opacity: 1 } : {}}
                        transition={{ duration: 0.3, delay: i * 0.18 + 0.45 }}
                        className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-3 items-center justify-center text-rose-400/60 text-lg z-10"
                      >
                        ›
                      </motion.div>
                    )}
                    <div className="text-rose-300/80 text-[10px] font-bold tracking-wider mb-1">STAGE {d.stage}</div>
                    <div className="text-white text-sm font-bold mb-2 leading-tight">{d.title}</div>
                    <div className="text-rose-200 text-xl font-extrabold leading-none mb-1.5">{d.stat}</div>
                    <div className="text-white/55 text-[11px] leading-snug mb-1.5">{d.caption}</div>
                    <div className="text-white/30 text-[10px]">— {d.source}</div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <p className="text-white/55 text-sm leading-relaxed">
                  Each domino is preventable. Each is detectable in the pulse signal — months, sometimes years, before it becomes a claim.
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── 4. FOUR CERTAINTY OUTCOMES ─────────────────────────── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-8 max-w-3xl"
            >
              <p className="text-blue-300 text-xs font-bold tracking-[0.18em] uppercase mb-3">What the partnership unlocks</p>
              <h3 className="text-white font-bold text-3xl md:text-4xl leading-[1.15] tracking-tight mb-3">
                Four domains of certainty for Marsh clients.
              </h3>
              <p className="text-white/60 text-[15px] leading-[1.8]">
                People risk has been the single largest unmeasured exposure in corporate Australia.
                The Marsh × Everperform partnership turns it into a quantifiable advantage.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  num: "I",
                  title: "Investment certainty",
                  body: "M&A and capital deployment decisions backed by people-risk diagnostics — surfacing culture, leadership and psychosocial exposure that financial due diligence misses.",
                  bullets: ["Pre-deal diagnostic", "100-day integration risk map", "Post-close trust telemetry"],
                  accent: "blue",
                },
                {
                  num: "II",
                  title: "Insurance certainty",
                  body: "Underwriting intelligence and a defensible evidence trail for workers' compensation, D&O and management liability — pricing risk on what's actually happening, not on lagging surveys.",
                  bullets: ["EP Score for underwriting", "Real-time hazard signal", "FWC-ready defence record"],
                  accent: "violet",
                },
                {
                  num: "III",
                  title: "Partnership certainty",
                  body: "Continuous due diligence on JV partners, key suppliers and portfolio companies — replacing point-in-time audits with a living risk telemetry between organisations.",
                  bullets: ["Counterparty trust score", "Supplier psychosocial monitor", "Portfolio benchmark"],
                  accent: "emerald",
                },
                {
                  num: "IV",
                  title: "Productivity certainty",
                  body: "When people are seen, heard and supported — engagement rises, attrition falls, performance compounds. The economic upside is the largest, and the most underclaimed.",
                  bullets: ["Engagement uplift", "Manager effectiveness", "Retention compounding"],
                  accent: "sky",
                },
              ].map((c, i) => {
                const a: Record<string, { text: string; border: string; pillBg: string }> = {
                  blue:    { text: "text-blue-300",    border: "border-blue-400/30",    pillBg: "bg-blue-500/15 text-blue-200" },
                  violet:  { text: "text-violet-300",  border: "border-violet-400/30",  pillBg: "bg-violet-500/15 text-violet-200" },
                  emerald: { text: "text-emerald-300", border: "border-emerald-400/30", pillBg: "bg-emerald-500/15 text-emerald-200" },
                  sky:     { text: "text-sky-300",     border: "border-sky-400/30",     pillBg: "bg-sky-500/15 text-sky-200" },
                }[c.accent];
                return (
                  <motion.div
                    key={c.num}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                    data-testid={`certainty-${c.title.toLowerCase().split(' ')[0]}`}
                    className={`rounded-2xl border ${a.border} p-6 md:p-7 hover:bg-white/[0.04] transition`}
                    style={{ background: "rgba(255,255,255,0.022)" }}
                  >
                    <div className="flex items-start gap-4 mb-3">
                      <div className={`flex-shrink-0 w-12 h-12 rounded-xl border ${a.border} flex items-center justify-center font-extrabold ${a.text}`}>
                        {c.num}
                      </div>
                      <h4 className="text-white text-xl font-bold leading-tight pt-1.5">{c.title}</h4>
                    </div>
                    <p className="text-white/70 text-sm leading-[1.7] mb-4">{c.body}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {c.bullets.map((b) => (
                        <span key={b} className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${a.pillBg}`}>{b}</span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Closing thesis */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-10 rounded-2xl border border-blue-400/30 p-6 md:p-7 text-center"
              style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.10) 0%, rgba(139,92,246,0.08) 100%)" }}
            >
              <p className="text-white text-lg md:text-xl font-semibold leading-snug max-w-3xl mx-auto">
                Safe, supported people perform better. Marsh + Everperform is the partnership that
                makes that truth measurable, defensible and bankable — at every level of the organisation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── THE OPPORTUNITY ────────────────────────────────────── */}
      <section id="opportunity" className="px-6 md:px-16 py-24 border-t border-white/[0.06]"
        style={{ background: "linear-gradient(180deg, #060c1a 0%, #0a1628 100%)" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-blue-400 text-xs font-bold tracking-[0.18em] uppercase mb-3">The Marsh × Everperform Opportunity</p>
            <h2 className="text-white font-extrabold text-4xl md:text-5xl leading-[1.1] tracking-tight mb-4 max-w-3xl">
              A workforce intelligence strategy embedded in every client relationship.
            </h2>
            <p className="text-white/55 text-base leading-[1.8] max-w-2xl">
              Everperform is the category-defining system of record for people risk. The partnership
              opportunity for Marsh is to embed this intelligence layer across your book of business —
              creating a proactive people risk advisory capability that no other broker in the market can match.
            </p>
          </motion.div>

          {/* Use case cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
            {[
              {
                num: "01",
                icon: "🛡️",
                title: "Claims Defensibility",
                desc: "Everperform creates the only real-time, attributed documentation chain that can demonstrate a pattern of proactive employer care — the single most important factor in defending psychological injury claims at the FWC.",
                tag: "Reduces claim success rate",
                color: "border-blue-500/30 bg-blue-500/[0.06]",
                tagColor: "bg-blue-500/20 text-blue-300",
              },
              {
                num: "02",
                icon: "🔬",
                title: "M&A People Risk Diagnostic",
                desc: "Before a transaction closes, Everperform can run a deep psychosocial due diligence on the target — surfacing hidden culture risk, leadership disconnection, and latent claims exposure that financial due diligence systematically misses.",
                tag: "M&A risk mitigation",
                color: "border-violet-500/30 bg-violet-500/[0.06]",
                tagColor: "bg-violet-500/20 text-violet-300",
              },
              {
                num: "03",
                icon: "📊",
                title: "Underwriting Intelligence",
                desc: "Everperform's EP Score provides underwriters with a dynamic, real-time psychosocial risk rating for any insured organisation — enabling more accurate pricing and portfolio management for workers' compensation and D&O lines.",
                tag: "Smarter underwriting",
                color: "border-emerald-500/30 bg-emerald-500/[0.06]",
                tagColor: "bg-emerald-500/20 text-emerald-300",
              },
              {
                num: "04",
                icon: "💡",
                title: "Proactive Risk Advisory",
                desc: "Before issues become claims, Everperform detects the early warning signals — declining engagement, rising psychosocial hazard scores, leadership disconnection — and enables Marsh to offer a people risk advisory service that creates stickiness and genuinely reduces client loss ratios.",
                tag: "Predictive intervention",
                color: "border-amber-500/30 bg-amber-500/[0.06]",
                tagColor: "bg-amber-500/20 text-amber-300",
              },
            ].map((card, i) => (
              <motion.div
                key={card.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`border rounded-2xl p-7 cursor-default ${card.color}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white/20 text-4xl font-extrabold tracking-tight">{card.num}</span>
                  <span className="text-2xl">{card.icon}</span>
                </div>
                <h3 className="text-white text-lg font-bold mb-3 leading-snug">{card.title}</h3>
                <p className="text-white/55 text-sm leading-[1.7] mb-4">{card.desc}</p>
                <span className={`inline-block text-[10px] font-bold tracking-wide px-3 py-1.5 rounded-full ${card.tagColor}`}>{card.tag}</span>
              </motion.div>
            ))}
          </div>

          {/* Why now */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-900/30 to-violet-900/20 border border-blue-500/20 rounded-2xl p-9"
          >
            <p className="text-blue-300 text-xs font-bold tracking-[0.18em] uppercase mb-5">Why Now</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {[
                {
                  n: "1",
                  title: "Regulatory moment",
                  body: "The Work Health and Safety (Psychosocial) Regulations are now enforceable across all Australian jurisdictions. Regulators are actively prosecuting. The window for proactive compliance positioning is closing.",
                },
                {
                  n: "2",
                  title: "Category is being defined now",
                  body: "People risk intelligence is an emerging category. The broker who embeds Everperform into their advisory model now will define the standard — and own the client relationships — for the next decade.",
                },
                {
                  n: "3",
                  title: "AI is accelerating the threat",
                  body: "AI-generated claims and AI-assisted evidence fabrication are already appearing at the FWC. The only defence is a more sophisticated, real-time evidence infrastructure — and Everperform is the only platform built for this.",
                },
              ].map((item) => (
                <div key={item.n} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5">
                    {item.n}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm mb-2">{item.title}</p>
                    <p className="text-white/50 text-sm leading-[1.7]">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ────────────────────────────────────────────── */}
      <section id="contact" className="px-6 md:px-16 py-24 border-t border-white/[0.06]"
        style={{ background: "#030710" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-blue-400 text-xs font-bold tracking-[0.18em] uppercase mb-3">Start the Conversation</p>
            <h2 className="text-white font-extrabold text-4xl md:text-5xl leading-[1.1] tracking-tight mb-4">
              This is the right moment.<br />
              <span className="text-white/40">Let's build it together.</span>
            </h2>
            <p className="text-white/50 text-base leading-[1.8] max-w-xl mx-auto">
              Wade and Matt are presenting this directly. We'd like to understand how Everperform fits
              within your people risk strategy — and show you the platform in action.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Presenter cards */}
            <div className="flex flex-col gap-5">
              {[
                {
                  name: "Wade Keenan",
                  title: "Founder, Co-CEO (Product)",
                  img: WADE_IMG,
                  email: contact.wadeEmail,
                  mobile: contact.wadeMobile,
                  linkedin: contact.wadeLinkedin,
                },
                {
                  name: "Matt Von der Muhll",
                  title: "Co-CEO (Commercial & Operations)",
                  img: MATT_IMG,
                  email: contact.mattEmail,
                  mobile: contact.mattMobile,
                  linkedin: contact.mattLinkedin,
                },
              ].map((person) => (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55 }}
                  whileHover={{ scale: 1.01 }}
                  className="flex items-center gap-5 bg-white/[0.04] border border-white/10 rounded-2xl p-6"
                >
                  <img
                    src={person.img}
                    alt={person.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0 border border-white/10"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-bold text-base mb-0.5">{person.name}</p>
                    <p className="text-white/45 text-xs mb-3">{person.title} · Everperform</p>
                    <div className="flex flex-col gap-1.5">
                      {person.email && (
                        <a href={`mailto:${person.email}`} className="flex items-center gap-2 text-blue-300 hover:text-blue-200 text-xs font-medium no-underline transition-colors min-w-0">
                          <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                          <span className="truncate">{person.email}</span>
                        </a>
                      )}
                      {person.mobile && (
                        <a href={`tel:${person.mobile}`} className="flex items-center gap-2 text-white/55 hover:text-white/80 text-xs font-medium no-underline transition-colors">
                          <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                          <span>{person.mobile}</span>
                        </a>
                      )}
                      {person.linkedin && (
                        <a href={person.linkedin.startsWith("http") ? person.linkedin : `https://linkedin.com/in/${person.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-xs font-medium no-underline transition-colors">
                          <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                          <span>LinkedIn</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-blue-500/10 border border-blue-500/25 rounded-xl p-5"
              >
                <p className="text-blue-300 text-xs font-bold uppercase tracking-widest mb-2">What happens next</p>
                <ol className="space-y-2 text-white/60 text-sm">
                  <li className="flex gap-2"><span className="text-blue-400 font-bold shrink-0">1.</span> 30-minute discovery call to understand your people risk advisory strategy</li>
                  <li className="flex gap-2"><span className="text-blue-400 font-bold shrink-0">2.</span> Live Everperform platform demonstration with a relevant client scenario</li>
                  <li className="flex gap-2"><span className="text-blue-400 font-bold shrink-0">3.</span> Scoped partnership proposal with commercial framework</li>
                </ol>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/[0.04] border border-white/10 rounded-2xl p-8"
            >
              {formState === "done" ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 rounded-full bg-blue-500/20 border border-blue-400/40 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-7 h-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <p className="text-white font-bold text-lg mb-2">Message received.</p>
                  <p className="text-white/45 text-sm">Wade or Matt will be in touch within one business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <p className="text-white font-bold text-lg mb-1">Request a briefing</p>
                  <p className="text-white/40 text-sm mb-2">No commitment. We'll respond within one business day.</p>

                  <input type="text" style={{ display: "none" }} value={formData.hp} onChange={(e) => setFormData({ ...formData, hp: e.target.value })} tabIndex={-1} autoComplete="off" />

                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/50 text-xs font-semibold tracking-wide">Your name <span className="text-rose-400">*</span></label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Paul Whitbread"
                      className="bg-white/[0.06] border border-white/15 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/25 outline-none focus:border-blue-400/60 focus:ring-2 focus:ring-blue-400/10 transition-all"
                      data-testid="input-contact-name"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/50 text-xs font-semibold tracking-wide">Work email <span className="text-rose-400">*</span></label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@marsh.com"
                      className="bg-white/[0.06] border border-white/15 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/25 outline-none focus:border-blue-400/60 focus:ring-2 focus:ring-blue-400/10 transition-all"
                      data-testid="input-contact-email"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/50 text-xs font-semibold tracking-wide">Message (optional)</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your people risk priorities…"
                      className="bg-white/[0.06] border border-white/15 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/25 outline-none focus:border-blue-400/60 focus:ring-2 focus:ring-blue-400/10 transition-all resize-none"
                      data-testid="textarea-contact-message"
                    />
                  </div>

                  {formState === "error" && (
                    <p className="text-rose-400 text-sm">Something went wrong — please email Wade directly.</p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={!formData.name || !formData.email || formState === "sending"}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-2 bg-blue-500 hover:bg-blue-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
                    data-testid="button-contact-submit"
                  >
                    {formState === "sending" ? "Sending…" : "Request a Briefing →"}
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.06] px-6 md:px-16 py-7 flex flex-col md:flex-row items-center justify-between gap-3"
        style={{ background: "#020509" }}
      >
        <div className="flex items-center gap-4">
          <img src={MARSH_M} alt="Marsh" className="h-5 object-contain brightness-[2] invert opacity-60" />
          <img src={MARSH_LOGO} alt="Marsh" className="h-4 object-contain brightness-[2] invert opacity-40 hidden sm:block" />
          <div className="w-px h-4 bg-white/15" />
          <img src={EP_LOGO} alt="Everperform" className="h-5 w-5 opacity-60" />
          <span className="text-white/30 text-xs font-semibold tracking-wide">Everperform</span>
        </div>
        <span className="text-white/20 text-[11px]">
          © 2026 Everperform. Strictly confidential — for Marsh Pacific leadership only.
        </span>
      </footer>
    </div>
  );
}
