"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Cell,
} from "recharts";
import type { Marsh2ContactProps } from "@/app/partners/marsh2/page";

const MARSH_LOGO = "/assets/Marsh-Logo-New_1776853746786.png";
const MARSH_M = "/assets/Marsh_M_logo_1776853746787.png";
const EP_LOGO = "/assets/image_1770743595788.png";
const WADE_IMG = "/assets/team-wade.png";
const MATT_IMG = "/assets/team-matt.png";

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
  { id: "framework", label: "Signal · Action · Trust" },
  { id: "opportunity", label: "The Opportunity" },
  { id: "contact", label: "Contact" },
];

export default function PartnersMarsh2({ contact }: { contact: Marsh2ContactProps }) {
  const [activeSection, setActiveSection] = useState("");
  const [navVisible, setNavVisible] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState(0);
  const [inflectionVisible, setInflectionVisible] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "", hp: "" });
  const [formState, setFormState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const heroRef = useRef<HTMLDivElement>(null);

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
        body: JSON.stringify({ fullName: formData.name, email: formData.email, source: "partners/marsh2" }),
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
              <div className="flex items-center gap-4">
                <img src={MARSH_M} alt="Marsh" className="h-6 object-contain brightness-[2] invert" />
                <img src={MARSH_LOGO} alt="Marsh" className="h-5 object-contain brightness-[2] invert hidden sm:block" />
                <span className="text-white/20 text-xs">×</span>
                <img src={EP_LOGO} alt="Everperform" className="h-5 w-5" />
                <span className="text-white/60 text-xs font-semibold tracking-wide hidden md:block">Everperform</span>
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
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-5">
          <div className="flex items-center gap-4">
            <img src={MARSH_M} alt="Marsh" className="h-9 object-contain brightness-[3] invert" />
            <img src={MARSH_LOGO} alt="Marsh" className="h-7 object-contain brightness-[3] invert hidden sm:block" />
          </div>
          <div className="flex items-center gap-2">
            <img src={EP_LOGO} alt="Everperform" className="h-7 w-7" />
            <span className="text-white/70 text-sm font-bold tracking-widest uppercase">Everperform</span>
          </div>
        </div>

        {/* hero content */}
        <div className="relative z-10 text-center max-w-5xl mx-auto pt-24">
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
            style={{ fontSize: "clamp(46px, 7vw, 88px)" }}
          >
            The People Risk<br />
            <span style={{ color: "#60a5fa" }}>Intelligence Layer</span><br />
            Your Clients Are Missing.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="text-white/65 text-lg md:text-xl leading-[1.7] max-w-3xl mx-auto mb-10"
          >
            Psychosocial risk is now the fastest-growing liability in corporate Australia. Everperform
            provides the predictive intelligence infrastructure to diagnose, mitigate and defend
            against it — turning people risk from an exposure into a competitive advantage.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-4"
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

        {/* Marsh logos at bottom of hero */}
        <div className="absolute bottom-10 left-0 right-0 z-10 flex items-center justify-center gap-8 opacity-25">
          <img src={MARSH_LOGO} alt="" className="h-6 object-contain brightness-[3] invert" />
          <div className="w-px h-5 bg-white/40" />
          <img src={EP_LOGO} alt="" className="h-6 w-6 object-contain" />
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
              Corporate Australia is at a people risk crisis.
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-6"
          >
            <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-5">
              Psychosocial claim cost per 1,000 employees — Current vs Projected (A$)
            </p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={industryData} margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="industry" tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}K`} />
                <Tooltip
                  contentStyle={{ background: "#0d1a30", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "#fff" }}
                  formatter={(v: number) => [`$${v}K per 1,000 employees`]}
                  labelStyle={{ color: "rgba(255,255,255,0.7)" }}
                />
                <Legend wrapperStyle={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }} />
                <Bar dataKey="current" name="FY24 Actual" radius={[4, 4, 0, 0]}>
                  {industryData.map((d, i) => <Cell key={i} fill={d.color} fillOpacity={0.7} />)}
                </Bar>
                <Bar dataKey="projected" name="FY27 Projected" radius={[4, 4, 0, 0]}>
                  {industryData.map((d, i) => <Cell key={i} fill={d.color} fillOpacity={0.3} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-white/25 text-[10px] mt-4">Sources: Safe Work Australia, Comcare Annual Report 2024, Everperform analysis.</p>
          </motion.div>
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
              Unlike anonymous platforms that aggregate data into meaningless trends, Everperform
              creates a living, attributed evidence trail across the full organisational hierarchy —
              enabling proactive risk mitigation and defensible documentation at every level.
            </p>
          </motion.div>

          {/* Org hierarchy visualisation */}
          <div className="mb-14">
            <div className="flex flex-col items-center gap-0">
              {[
                {
                  level: "Board & Executive",
                  color: "bg-blue-600",
                  border: "border-blue-500/50",
                  glow: "rgba(59,130,246,0.15)",
                  signal: "Strategic risk posture, compliance exposure, EP Score trend",
                  action: "Governance decisions, policy reform, resource allocation",
                  w: "max-w-xl",
                },
                {
                  level: "Senior Leaders",
                  color: "bg-violet-600",
                  border: "border-violet-500/50",
                  glow: "rgba(139,92,246,0.15)",
                  signal: "Division wellbeing trends, psychosocial hazard clusters",
                  action: "Targeted coaching deployment, systemic remediation plans",
                  w: "max-w-2xl",
                },
                {
                  level: "People Managers",
                  color: "bg-emerald-600",
                  border: "border-emerald-500/50",
                  glow: "rgba(16,185,129,0.15)",
                  signal: "Team-level connection signals, individual risk flags",
                  action: "Proactive 1:1 conversations, documented support actions",
                  w: "max-w-3xl",
                },
                {
                  level: "Individual Contributors",
                  color: "bg-sky-500",
                  border: "border-sky-500/50",
                  glow: "rgba(14,165,233,0.15)",
                  signal: "Personal wellbeing, engagement, psychosocial safety",
                  action: "Guided self-reporting, acknowledgement loop, trust signal",
                  w: "max-w-full",
                },
              ].map((row, i) => (
                <motion.div
                  key={row.level}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className={`w-full ${row.w}`}
                >
                  {i > 0 && (
                    <div className="flex justify-center">
                      <div className="w-px h-6 bg-white/15" />
                    </div>
                  )}
                  <div
                    className={`border ${row.border} rounded-xl p-5`}
                    style={{ background: row.glow }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                      <div className={`${row.color} text-white text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap self-start md:self-auto`}>
                        {row.level}
                      </div>
                      <div className="flex flex-col md:flex-row gap-4 flex-1">
                        <div className="flex-1">
                          <p className="text-[10px] text-white/35 font-bold uppercase tracking-wider mb-1">Signal Received</p>
                          <p className="text-white/75 text-sm leading-snug">{row.signal}</p>
                        </div>
                        <div className="w-px bg-white/10 hidden md:block" />
                        <div className="flex-1">
                          <p className="text-[10px] text-white/35 font-bold uppercase tracking-wider mb-1">Action Recorded</p>
                          <p className="text-white/75 text-sm leading-snug">{row.action}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              <div className="flex justify-center mt-0">
                <div className="w-px h-6 bg-white/15" />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-gradient-to-r from-blue-600/30 to-violet-600/20 border border-blue-400/40 rounded-xl px-8 py-4 text-center"
              >
                <p className="text-blue-200 text-sm font-bold tracking-wide">
                  ✓ TRUST — A complete, attributed, defensible record of organisational care
                </p>
              </motion.div>
            </div>
          </div>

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
                    <div className="flex flex-wrap gap-2">
                      {person.email && (
                        <a href={`mailto:${person.email}`} className="flex items-center gap-1.5 text-blue-300 hover:text-blue-200 text-xs font-medium no-underline transition-colors">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                          {person.email}
                        </a>
                      )}
                      {person.mobile && (
                        <a href={`tel:${person.mobile}`} className="flex items-center gap-1.5 text-white/50 hover:text-white/80 text-xs font-medium no-underline transition-colors">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                          {person.mobile}
                        </a>
                      )}
                      {person.linkedin && (
                        <a href={person.linkedin.startsWith("http") ? person.linkedin : `https://linkedin.com/in/${person.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-xs font-medium no-underline transition-colors">
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                          LinkedIn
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
