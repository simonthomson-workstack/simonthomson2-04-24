"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
const logoIcon = "/assets/image_1770743595788.png";

const EP_PURPLE = "#6C47FF";
const EP_PURPLE_LIGHT = "#7B5CF5";
const EP_TEAL = "#00B8AD";
const EP_AMBER = "#E8950A";
const EP_RED = "#E53E5A";
const EP_GREEN = "#0DC48A";
const TEXT_PRIMARY = "#1A1D2E";
const TEXT_SECONDARY = "#5A607A";
const TEXT_MUTED = "#9298B0";
const BORDER = "rgba(0,0,0,0.07)";
const BORDER_LIGHT = "rgba(0,0,0,0.1)";

function useCountUp(target: number, duration: number, active: boolean, suffix = "", resetKey = 0) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    setVal(0);
    const start = performance.now();
    const update = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }, [active, target, duration, resetKey]);
  return val + suffix;
}

const sparklineData: Record<string, { points: number[]; trend: "up" | "down" | "flat" }> = {
  "EP Score": { points: [62, 65, 64, 68, 71, 70, 74, 76, 79], trend: "up" },
  "Safety": { points: [80, 82, 81, 84, 85, 84, 86, 87, 88], trend: "up" },
  "Wellbeing": { points: [82, 81, 83, 80, 79, 80, 78, 78, 77], trend: "down" },
  "Engagement": { points: [78, 79, 80, 81, 82, 81, 82, 82, 82], trend: "flat" },
  "Compliance": { points: [85, 86, 87, 88, 89, 88, 90, 90, 91], trend: "up" },
  "People at Risk": { points: [8, 7, 6, 7, 5, 5, 4, 4, 4], trend: "down" },
};

function MiniSparkline({ points, color, active, resetKey = 0 }: { points: number[]; color: string; active: boolean; resetKey?: number }) {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    if (!active) return;
    setDrawn(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setDrawn(true)));
  }, [active, resetKey]);

  const w = 83, h = 28;
  const min = Math.min(...points), max = Math.max(...points);
  const range = max - min || 1;
  const coords = points.map((v, i) => ({
    x: (i / (points.length - 1)) * w,
    y: h - ((v - min) / range) * (h - 4) - 2,
  }));
  const d = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const areaD = d + ` L${w},${h} L0,${h} Z`;
  const pathLen = 200;

  return (
    <svg width={w} height={h} style={{ flexShrink: 0 }}>
      <path d={areaD} fill={`${color}10`} />
      <path d={d} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={pathLen} strokeDashoffset={drawn ? 0 : pathLen}
        style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)" }} />
      {drawn && (
        <circle cx={coords[coords.length - 1].x} cy={coords[coords.length - 1].y} r={2.5} fill={color}>
          <animate attributeName="opacity" values="0;1" dur="0.3s" begin="1.2s" fill="freeze" />
        </circle>
      )}
    </svg>
  );
}

function ScoreCell({ label, target, color, badge, badgeClass, duration = 1400, active, resetKey = 0 }: {
  label: string; target: number; color?: string; badge: string; badgeClass: string; duration?: number; active: boolean; resetKey?: number;
}) {
  const display = useCountUp(target, duration, active, "", resetKey);
  const cellColor = color || TEXT_PRIMARY;
  const spark = sparklineData[label];
  return (
    <div style={{ background: "#fff", padding: "16px 24px", display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 5 }}>
        <div style={{ fontSize: 12, color: TEXT_MUTED, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>{label}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, color: cellColor }}>{display}</div>
          <span className={badgeClass} style={{ display: "inline-flex", alignItems: "center", gap: 3, fontFamily: "'DM Mono', monospace", fontSize: 10, padding: "2px 7px", borderRadius: 100, whiteSpace: "nowrap" }}>{badge}</span>
        </div>
      </div>
      {spark && <MiniSparkline points={spark.points} color={cellColor} active={active} resetKey={resetKey} />}
    </div>
  );
}

function EPRing({ value, active, resetKey = 0 }: { value: number; active: boolean; resetKey?: number }) {
  const circumference = 201;
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    if (!active) return;
    setAnimate(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
  }, [active, resetKey]);
  const offset = animate ? circumference - (circumference * value / 100) : circumference;
  const display = useCountUp(value, 1400, active, "", resetKey);
  return (
    <div style={{ position: "relative", flexShrink: 0 }}>
      <svg viewBox="0 0 80 80" style={{ width: 160, height: 160, transform: "rotate(-90deg)" }}>
        <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth={4} />
        <circle cx="40" cy="40" r="32" fill="none" stroke="url(#epGradHero)" strokeWidth={4} strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(0.4,0,0.2,1)" }} />
        <defs>
          <linearGradient id="epGradHero" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={EP_PURPLE} />
            <stop offset="100%" stopColor={EP_TEAL} />
          </linearGradient>
        </defs>
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <strong style={{ fontSize: 40, fontWeight: 700, lineHeight: 1, color: TEXT_PRIMARY }}>{display}</strong>
        <span style={{ fontSize: 11, color: TEXT_MUTED, fontWeight: 400, letterSpacing: "0.06em", textTransform: "uppercase", marginTop: 2 }}>EP Score</span>
      </div>
    </div>
  );
}

function BarRow({ label, color, pct, active, valDisplay, resetKey = 0 }: { label: string; color: string; pct: number; active: boolean; valDisplay: string; resetKey?: number }) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    if (!active) return;
    setAnimate(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
  }, [active, resetKey]);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
      <div style={{ fontSize: 11, color: TEXT_MUTED, width: 108, flexShrink: 0 }}>{label}</div>
      <div style={{ flex: 1, height: 5, background: "rgba(0,0,0,0.07)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: 2, background: color, width: animate ? `${pct}%` : "0%", transition: "width 1.6s cubic-bezier(0.4,0,0.2,1)" }} />
      </div>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: TEXT_PRIMARY, width: 32, textAlign: "right" }}>{animate ? valDisplay : "0"}</div>
    </div>
  );
}

function SignalRow({ label, color, pct, score, active, resetKey = 0 }: { label: string; color: string; pct: number; score: string; active: boolean; resetKey?: number }) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    if (!active) return;
    setAnimate(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
  }, [active, resetKey]);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ fontSize: 12, color: TEXT_SECONDARY, width: 108, flexShrink: 0 }}>{label}</div>
      <div style={{ flex: 1, height: 6, background: "rgba(0,0,0,0.07)", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: 3, background: color, width: animate ? `${pct}%` : "0%", transition: "width 1.4s cubic-bezier(0.4,0,0.2,1)" }} />
      </div>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: TEXT_PRIMARY, width: 32, textAlign: "right" }}>{score}</div>
    </div>
  );
}

const tickerItems = [
  { text: "Wellbeing score", team: "Ops Team", change: "↓ 8pts", cls: "dn" },
  { text: "Pulse completed", team: "Engineering", change: "↑ 94%", cls: "up" },
  { text: "Psychosocial flag raised", team: "Ops", change: "! Workload", cls: "wn" },
  { text: "Action resolved", team: "Digital Experience", change: "✓ Done", cls: "up" },
  { text: "Code quality", team: "Dev", change: "↑ 5%", cls: "up" },
  { text: "High risk employee", team: "Finance", change: "⚑ Alert", cls: "dn" },
  { text: "EP Score updated", team: "Company", change: "79 (+3)", cls: "up" },
  { text: "Skills gap detected", team: "Backend", change: "! Review", cls: "wn" },
  { text: "Performance signals", team: "Sales", change: "265 total", cls: "up" },
  { text: "Compliance score", team: "All Teams", change: "↑ 91", cls: "up" },
];

const alertCards = [
  { color: EP_RED, bgColor: "rgba(255,77,106,0.07)", borderColor: "rgba(255,77,106,0.2)", title: "Declining Wellbeing · 4 employees", sub: "Scores dropped >10pts over 3 check-ins — Team Ops" },
  { color: EP_RED, bgColor: "rgba(255,77,106,0.07)", borderColor: "rgba(255,77,106,0.2)", title: "Psychosocial Hazard Flagged", sub: "Workload & Role Clarity · SafeWork threshold breached" },
  { color: EP_AMBER, bgColor: "rgba(245,166,35,0.07)", borderColor: "rgba(245,166,35,0.2)", title: "Skill Gap Detected · Backend", sub: "Capacity constraint · Sprint delivery at risk" },
  { color: EP_AMBER, bgColor: "rgba(245,166,35,0.07)", borderColor: "rgba(245,166,35,0.2)", title: "3 Members on Leave Next Week", sub: "No cover assigned · Engagement Ops team" },
  { color: EP_PURPLE_LIGHT, bgColor: "rgba(108,71,255,0.07)", borderColor: "rgba(108,71,255,0.2)", title: "Positive Trend · Code Quality ↑5%", sub: "Digital Experience team · 3rd consecutive week" },
];

const actionItems = [
  { status: "done", text: "Check-in with declining wellbeing cohort", owner: "Sarah J" },
  { status: "done", text: "Redistribute backend workload — sprint 42", owner: "Dev Team" },
  { status: "urgent", text: "Address psychosocial flags · Ops team", owner: "Overdue" },
  { status: "open", text: "Schedule cover for upcoming leave", owner: "HR" },
  { status: "open", text: "Role clarity workshop · Ops", owner: "L&D" },
  { status: "open", text: "Pulse response rate — remind Sales", owner: "Manager" },
];

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString("en-AU", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return <>{time}</>;
}

function ActionProgressBar({ active, resetKey = 0 }: { active: boolean; resetKey?: number }) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    if (!active) return;
    setAnimate(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
  }, [active, resetKey]);
  return (
    <div style={{ height: 10, background: "rgba(0,0,0,0.07)", borderRadius: 5, overflow: "hidden" }}>
      <div style={{ height: "100%", width: animate ? "35%" : "0%", borderRadius: 5, background: `linear-gradient(90deg, #1ED8A0, ${EP_PURPLE})`, transition: "width 1.8s cubic-bezier(0.4,0,0.2,1)" }} />
    </div>
  );
}

export function DashboardHeroGraphic({ mobile = false }: { mobile?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setResetKey((k) => k + 1);
    }, 16000);
    return () => clearInterval(id);
  }, [inView]);

  const actionsDone = useCountUp(9, 1200, inView, "", resetKey);
  const actionsPct = useCountUp(35, 1200, inView, "%", resetKey);
  const unmanagedCount = useCountUp(3, 900, inView, "", resetKey);
  const overdueCount = useCountUp(7, 1100, inView, "", resetKey);
  const signalsCount = useCountUp(265, 1600, inView, "", resetKey);

  if (mobile) {
    return (
      <div ref={ref} style={{
        width: "100%", maxWidth: 500, margin: "0 auto",
        background: "#ffffff", border: `1px solid ${BORDER_LIGHT}`, borderRadius: 16, overflow: "hidden",
        boxShadow: "0 16px 40px rgba(26,29,46,0.08), 0 2px 12px rgba(108,71,255,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
        fontFamily: "'DM Sans', sans-serif", color: TEXT_PRIMARY, fontSize: 12,
        display: "flex", flexDirection: "column",
      }} data-testid="dashboard-hero-graphic-mobile">

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", borderBottom: `1px solid ${BORDER}`, background: "#fafbff", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <img src={logoIcon} alt="Everperform" style={{ width: 18, height: 18 }} />
            <span style={{ fontSize: 10, fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase" }}>Everperform</span>
          </div>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: TEXT_MUTED }}>Live · <Clock /></div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: BORDER, borderBottom: `1px solid ${BORDER}` }}>
          <ScoreCell label="EP Score" target={79} color={EP_PURPLE} badge="↑ 3" badgeClass="badge-up-hero" active={inView} resetKey={resetKey} />
          <ScoreCell label="Safety" target={88} color={EP_TEAL} badge="↑ 1%" badgeClass="badge-up-hero" active={inView} resetKey={resetKey} />
          <ScoreCell label="Wellbeing" target={77} color={EP_GREEN} badge="↓ 2%" badgeClass="badge-down-hero" active={inView} resetKey={resetKey} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: BORDER, borderBottom: `1px solid ${BORDER}` }}>
          <div style={{ background: "#fff", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: EP_PURPLE, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 3, height: 10, borderRadius: 2, background: EP_PURPLE }} />
              Dimensions
            </div>
            <BarRow label="Safety" color={EP_TEAL} pct={88} active={inView} valDisplay="88" resetKey={resetKey} />
            <BarRow label="Wellbeing" color={EP_GREEN} pct={77} active={inView} valDisplay="77" resetKey={resetKey} />
            <BarRow label="Engagement" color={EP_PURPLE_LIGHT} pct={82} active={inView} valDisplay="82" resetKey={resetKey} />
            <BarRow label="Compliance" color="#A0C4FF" pct={91} active={inView} valDisplay="91" resetKey={resetKey} />
          </div>

          <div style={{ background: "#fff", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: EP_RED, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 3, height: 10, borderRadius: 2, background: EP_RED }} />
              Risk Signals
            </div>
            {alertCards.slice(0, 3).map((a, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 + i * 0.1, duration: 0.4 }}
                style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "8px 10px", borderRadius: 6, background: a.bgColor, border: `1px solid ${a.borderColor}` }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", marginTop: 4, flexShrink: 0, background: a.color }} />
                <div style={{ fontSize: 11, fontWeight: 500, lineHeight: 1.3 }}>{a.title}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: "#fafbff", flexShrink: 0 }}>
          <div style={{ display: "flex", gap: 16 }}>
            {[
              { bold: "265", text: " signals" },
              { bold: "83%", text: " pulse" },
              { bold: "34", text: " people" },
            ].map((s, i) => (
              <span key={i} style={{ fontSize: 11, color: TEXT_MUTED }}><strong style={{ color: TEXT_PRIMARY }}>{s.bold}</strong>{s.text}</span>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: "'DM Mono', monospace", fontSize: 10, color: EP_GREEN }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: EP_GREEN, animation: "dashPulse 1.5s ease infinite" }} />
            Live
          </div>
        </div>
      </div>
    );
  }

  const tickerCls = (cls: string) =>
    cls === "up" ? EP_GREEN : cls === "dn" ? EP_RED : EP_AMBER;

  return (
    <div ref={ref} style={{
      width: 1080, maxWidth: "100%", height: 756,
      background: "#ffffff", border: `1px solid ${BORDER_LIGHT}`, borderRadius: 16, overflow: "hidden",
      boxShadow: "0 24px 60px rgba(26,29,46,0.10), 0 4px 16px rgba(108,71,255,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      fontFamily: "'DM Sans', sans-serif", color: TEXT_PRIMARY, fontSize: 12,
      display: "flex", flexDirection: "column",
    }} data-testid="dashboard-hero-graphic">

      {/* Top Bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px", borderBottom: `1px solid ${BORDER}`, background: "#fafbff", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, fontWeight: 600, letterSpacing: "-0.01em" }}>
          <img src={logoIcon} alt="Everperform" style={{ width: 22, height: 22 }} />
          <span style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase" }}>Everperform</span>
        </div>
        <nav style={{ display: "flex", gap: 3 }}>
          {["Overview", "Teams", "Reports", "Actions"].map((t, i) => (
            <span key={t} style={{ fontSize: 12, color: i === 0 ? EP_PURPLE : TEXT_SECONDARY, padding: "4px 10px", borderRadius: 6, background: i === 0 ? "rgba(108,71,255,0.08)" : "transparent", cursor: "default" }}>{t}</span>
          ))}
        </nav>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: TEXT_MUTED }}>Live · <Clock /></div>
      </div>

      {/* Score Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: BORDER, borderBottom: `1px solid ${BORDER}` }}>
        <ScoreCell label="EP Score" target={79} color={EP_PURPLE} badge="↑ 3pts" badgeClass="badge-up-hero" active={inView} resetKey={resetKey} />
        <ScoreCell label="Safety" target={88} color={EP_TEAL} badge="↑ 1%" badgeClass="badge-up-hero" active={inView} resetKey={resetKey} />
        <ScoreCell label="Wellbeing" target={77} color={EP_GREEN} badge="↓ 2%" badgeClass="badge-down-hero" active={inView} resetKey={resetKey} />
        <ScoreCell label="Engagement" target={82} badge="→ 0%" badgeClass="badge-neutral-hero" active={inView} resetKey={resetKey} />
        <ScoreCell label="Compliance" target={91} badge="↑ 2%" badgeClass="badge-up-hero" active={inView} resetKey={resetKey} />
        <ScoreCell label="People at Risk" target={4} color={EP_RED} badge="⚑ 3 unmanaged" badgeClass="badge-warn-hero" duration={1000} active={inView} resetKey={resetKey} />
      </div>

      {/* Main Body — 3 columns: Dimensions | Risks | Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1.5fr", gap: 1, background: BORDER, flex: 1, minHeight: 0 }}>

        {/* Panel 1: EP Score + Dimension Scores */}
        <div style={{ background: "#fff", padding: "20px 18px 14px", display: "flex", flexDirection: "column", gap: 14, overflow: "hidden" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{ fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: EP_PURPLE, display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ width: 3, height: 12, borderRadius: 2, background: EP_PURPLE }} />
              Overall Score
            </div>
            <EPRing value={79} active={inView} resetKey={resetKey} />
          </div>
          <div>
            <BarRow label="Safety" color={EP_TEAL} pct={88} active={inView} valDisplay="88" resetKey={resetKey} />
            <BarRow label="Wellbeing" color={EP_GREEN} pct={77} active={inView} valDisplay="77" resetKey={resetKey} />
            <BarRow label="Engagement" color={EP_PURPLE_LIGHT} pct={82} active={inView} valDisplay="82" resetKey={resetKey} />
            <BarRow label="Performance" color={EP_AMBER} pct={74} active={inView} valDisplay="74" resetKey={resetKey} />
            <BarRow label="Compliance" color="#A0C4FF" pct={91} active={inView} valDisplay="91" resetKey={resetKey} />
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: EP_TEAL, display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
              <span style={{ width: 3, height: 12, borderRadius: 2, background: EP_TEAL }} />
              Pulse Participation
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <SignalRow label="Leadership" color={EP_PURPLE_LIGHT} pct={91} score="91%" active={inView} resetKey={resetKey} />
              <SignalRow label="Engineering" color={EP_TEAL} pct={83} score="83%" active={inView} resetKey={resetKey} />
              <SignalRow label="Sales" color={EP_GREEN} pct={78} score="78%" active={inView} resetKey={resetKey} />
              <SignalRow label="Operations" color={EP_AMBER} pct={65} score="65%" active={inView} resetKey={resetKey} />
            </div>
          </div>
        </div>

        {/* Panel 2: Risk & Psychosocial */}
        <div style={{ background: "#fff", padding: "20px 18px 14px", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
          <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: EP_RED, display: "flex", alignItems: "center", gap: 7 }}>
            <span style={{ width: 3, height: 12, borderRadius: 2, background: EP_RED }} />
            Active Risk Signals
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {alertCards.map((a, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 + i * 0.1, duration: 0.4 }}
                style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px", borderRadius: 8, background: a.bgColor, border: `1px solid ${a.borderColor}` }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", marginTop: 5, flexShrink: 0, background: a.color, boxShadow: `0 0 6px ${a.color}` }} />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.3 }}>{a.title}</div>
                  <div style={{ fontSize: 10, color: TEXT_MUTED, marginTop: 2 }}>{a.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: EP_AMBER, display: "flex", alignItems: "center", gap: 7, marginBottom: 10 }}>
              <span style={{ width: 3, height: 12, borderRadius: 2, background: EP_AMBER }} />
              Unmanaged Items
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              {[
                { val: unmanagedCount, color: EP_RED, bgColor: "rgba(229,62,90,0.06)", borderColor: "rgba(229,62,90,0.15)", label: "High Risk\nUnaddressed" },
                { val: overdueCount, color: EP_AMBER, bgColor: "rgba(232,149,10,0.06)", borderColor: "rgba(232,149,10,0.15)", label: "Actions\nOverdue" },
                { val: signalsCount, color: EP_PURPLE, bgColor: "rgba(108,71,255,0.06)", borderColor: "rgba(108,71,255,0.15)", label: "Signals\nGenerated" },
              ].map((item, i) => (
                <div key={i} style={{ flex: 1, textAlign: "center", padding: "12px 8px", borderRadius: 8, background: item.bgColor, border: `1px solid ${item.borderColor}` }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: item.color }}>{item.val}</div>
                  <div style={{ fontSize: 10, color: TEXT_MUTED, marginTop: 3, whiteSpace: "pre-line" }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 3: Action Tracker — right column */}
        <div style={{ background: "#fff", padding: "20px 18px 14px", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
          <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: EP_GREEN, display: "flex", alignItems: "center", gap: 7 }}>
            <span style={{ width: 3, height: 12, borderRadius: 2, background: EP_GREEN }} />
            Action Tracker
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: 12, borderRadius: 10, background: "rgba(13,196,138,0.05)", border: "1px solid rgba(13,196,138,0.15)" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: EP_GREEN, lineHeight: 1 }}>{actionsDone}</div>
              <div style={{ fontSize: 9, color: TEXT_MUTED, marginTop: 2, textTransform: "uppercase", letterSpacing: "0.08em" }}>Completed</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: TEXT_MUTED, marginBottom: 5 }}>
                <span>Progress</span>
                <span>{actionsPct}</span>
              </div>
              <ActionProgressBar active={inView} resetKey={resetKey} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: TEXT_MUTED, marginTop: 5 }}>
                <span>{inView ? "17 open" : "0 open"}</span>
                <span>{inView ? "of 26" : "of 0"}</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {actionItems.slice(0, 5).map((a, i) => {
              const checkStyle: React.CSSProperties = {
                width: 15, height: 15, borderRadius: 3, flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9,
                ...(a.status === "done" ? { borderColor: EP_GREEN, background: "rgba(30,216,160,0.15)", color: EP_GREEN, border: `1.5px solid ${EP_GREEN}` } :
                  a.status === "urgent" ? { borderColor: EP_RED, background: "rgba(255,77,106,0.1)", color: EP_RED, border: `1.5px solid ${EP_RED}` } :
                  { borderColor: "rgba(0,0,0,0.2)", color: "transparent", border: "1.5px solid rgba(0,0,0,0.2)" }),
              };
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 10px", borderRadius: 6, background: "rgba(0,0,0,0.025)" }}>
                  <div style={checkStyle}>{a.status === "done" ? "✓" : a.status === "urgent" ? "!" : ""}</div>
                  <div style={{ flex: 1, fontSize: 12, color: a.status === "urgent" ? EP_RED : a.status === "done" ? TEXT_MUTED : TEXT_SECONDARY, textDecoration: a.status === "done" ? "line-through" : "none" }}>{a.text}</div>
                  <div style={{ fontSize: 10, padding: "2px 7px", borderRadius: 100, background: "rgba(0,0,0,0.05)", color: a.status === "urgent" ? EP_RED : TEXT_MUTED }}>{a.owner}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div style={{ borderTop: `1px solid ${BORDER}`, overflow: "hidden", display: "flex", alignItems: "center", background: "#fafbff", flexShrink: 0 }}>
        <div style={{ flexShrink: 0, padding: "10px 20px", fontFamily: "'DM Mono', monospace", fontSize: 11, color: EP_PURPLE, textTransform: "uppercase", letterSpacing: "0.1em", borderRight: `1px solid ${BORDER}`, background: "rgba(108,71,255,0.06)" }}>
          Live signals
        </div>
        <div style={{ overflow: "hidden", flex: 1 }}>
          <div style={{ display: "flex", gap: 56, animation: "dashTickerScroll 28s linear infinite", whiteSpace: "nowrap", padding: "10px 28px" }}>
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i} style={{ fontSize: 12, color: TEXT_SECONDARY, display: "flex", alignItems: "center", gap: 7 }}>
                {item.team} · <em style={{ fontStyle: "normal", fontWeight: 500 }}>{item.text}</em>{" "}
                <span style={{ color: tickerCls(item.cls) }}>{item.change}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 24px", borderTop: `1px solid ${BORDER}`, background: "#fafbff", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 28 }}>
          {[
            { bold: "265", text: " Signals this period" },
            { bold: "83%", text: " Pulse participation" },
            { bold: "34", text: " people across 5 teams" },
          ].map((s, i) => (
            <span key={i} style={{ fontSize: 12, color: TEXT_MUTED }}><strong style={{ color: TEXT_PRIMARY }}>{s.bold}</strong>{s.text}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'DM Mono', monospace", fontSize: 11, color: EP_GREEN }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: EP_GREEN, animation: "dashPulse 1.5s ease infinite" }} />
          All systems live
        </div>
      </div>
    </div>
  );
}
