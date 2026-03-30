"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  Eye,
  EyeOff,
  Users,
  Clock,
  DollarSign,
  Heart,
  Shield,
  Activity,
  CheckCircle2,
  MessageSquare,
  Bell,
  Sparkles,
  Rewind,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { DashboardHeroGraphic } from "@/components/dashboard-hero-graphic";

import burnoutImg from "@/attached_assets/stock_images/burnout_stress.jpg";
import cultureImg from "@/attached_assets/stock_images/workplace_culture.jpg";
import quietDisengagementImg from "@/attached_assets/stock_images/quiet_disengagement.jpg";
import feedbackImg from "@/attached_assets/stock_images/feedback_coaching.jpg";
import happyTeamImg from "@/attached_assets/stock_images/well_happy_team.jpg";

const demoHeatmap = "/assets/Product_-_Heatmap_1770754917662.mp4";
const demoPulses = "/assets/Product_-_Pulse_1770755298052.mp4";
const demoInbox = "/assets/Product_-_Inbox_1770754917662.mp4";

const EP_PURPLE = "#6C47FF";
const EP_TEAL = "#00B8AD";
const EP_AMBER = "#E8950A";
const EP_RED = "#E53E5A";
const EP_GREEN = "#0DC48A";

interface SceneData {
  id: string;
  part: 1 | 2 | 3;
  headline: string;
  subtext: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
}

const scenes: SceneData[] = [
  {
    id: "high-performer",
    part: 1,
    headline: "She was your best.",
    subtext: "Top performer. Trusted by clients. Loved by the team. Her EP Score: 91.",
    bgColor: "#0a0e27",
    textColor: "#f0f4ff",
    accentColor: EP_PURPLE,
  },
  {
    id: "pressure-builds",
    part: 1,
    headline: "The pressure built quietly.",
    subtext: "Hours crept up. Weekends disappeared. The workload doubled but the recognition didn't.",
    bgColor: "#0f1130",
    textColor: "#e8ecf8",
    accentColor: EP_PURPLE,
  },
  {
    id: "manager-misses",
    part: 1,
    headline: "Her manager missed it.",
    subtext: "The signals were there — buried in dashboards nobody checked. Engagement down 18%. Pulse responses: silent.",
    bgColor: "#1a1530",
    textColor: "#e0d8f0",
    accentColor: EP_AMBER,
  },
  {
    id: "disengagement",
    part: 1,
    headline: "She stopped trying.",
    subtext: "Meetings muted. Ideas withheld. The spark that made her exceptional quietly went out.",
    bgColor: "#201520",
    textColor: "#d8c8d8",
    accentColor: EP_AMBER,
  },
  {
    id: "linkedin-moment",
    part: 1,
    headline: "Then came the scroll.",
    subtext: "A late-night LinkedIn session. A recruiter's message. A role that promised what this one used to be.",
    bgColor: "#251018",
    textColor: "#f0c8d0",
    accentColor: EP_RED,
  },
  {
    id: "resignation",
    part: 1,
    headline: "\"I've accepted another offer.\"",
    subtext: "By the time you heard the words, it was already too late. She'd been gone for months.",
    bgColor: "#2a0a12",
    textColor: "#ffc0c8",
    accentColor: EP_RED,
  },
  {
    id: "domino-effect",
    part: 1,
    headline: "The domino effect.",
    subtext: "It wasn't just one person. It was the cost of not seeing.",
    bgColor: "#200810",
    textColor: "#ffb8c0",
    accentColor: EP_RED,
  },
  {
    id: "rewind",
    part: 2,
    headline: "But what if you'd seen it?",
    subtext: "Rewind. Same person. Same pressure. Different outcome.",
    bgColor: "#0a0e27",
    textColor: "#f0f4ff",
    accentColor: EP_TEAL,
  },
  {
    id: "signals-captured",
    part: 3,
    headline: "The signals were captured.",
    subtext: "Everperform detected the shift. Engagement trending down. Wellbeing flags raised. EP Score: watching.",
    bgColor: "#0a1a20",
    textColor: "#d0f0e8",
    accentColor: EP_TEAL,
  },
  {
    id: "manager-prompted",
    part: 3,
    headline: "Her manager was prompted.",
    subtext: "An Inbox notification: \"Schedule a check-in with Sarah. Engagement signals declining over 3 weeks.\"",
    bgColor: "#0a1e18",
    textColor: "#c8f0e0",
    accentColor: EP_GREEN,
  },
  {
    id: "intervention",
    part: 3,
    headline: "The conversation happened.",
    subtext: "Not a performance review. A genuine check-in. Workload was redistributed. Recognition was given.",
    bgColor: "#081e14",
    textColor: "#b8f0d0",
    accentColor: EP_GREEN,
  },
  {
    id: "outcome-shift",
    part: 3,
    headline: "She stayed. She thrived.",
    subtext: "EP Score climbed back to 88. Pulse responses returned. The spark reignited.",
    bgColor: "#062218",
    textColor: "#a8f0c8",
    accentColor: EP_GREEN,
  },
  {
    id: "system-impact",
    part: 3,
    headline: "The system impact.",
    subtext: "One conversation. One signal. An entirely different outcome.",
    bgColor: "#042016",
    textColor: "#98f0c0",
    accentColor: EP_GREEN,
  },
  {
    id: "closing",
    part: 3,
    headline: "The difference isn't the people.",
    subtext: "It's whether you saw the signal in time.",
    bgColor: "#0a0e27",
    textColor: "#f0f4ff",
    accentColor: EP_PURPLE,
  },
];

function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

function interpolateColor(c1: string, c2: string, t: number): string {
  const f = Math.max(0, Math.min(1, t));
  const [r1, g1, b1] = hexToRgb(c1);
  const [r2, g2, b2] = hexToRgb(c2);
  const r = Math.round(r1 + (r2 - r1) * f);
  const g = Math.round(g1 + (g2 - g1) * f);
  const b = Math.round(b1 + (b2 - b1) * f);
  return `rgb(${r},${g},${b})`;
}

function AnimatedCounter({ value, suffix = "", active }: { value: number; suffix?: string; active: boolean }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!active) { setDisplay(0); return; }
    const start = performance.now();
    const duration = 1400;
    const animate = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [active, value]);
  return <>{display}{suffix}</>;
}

function DominoStats({ active }: { active: boolean }) {
  const stats = [
    { icon: Users, value: 3, suffix: "", label: "team members followed her out within 6 months", color: EP_RED },
    { icon: Clock, value: 47, suffix: "%", label: "increase in remaining team workload", color: EP_AMBER },
    { icon: DollarSign, value: 180, suffix: "K", label: "cost of turnover (recruitment, training, lost productivity)", color: EP_RED },
    { icon: TrendingDown, value: 23, suffix: "%", label: "drop in client satisfaction scores", color: EP_AMBER },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 max-w-md mx-auto" data-testid="domino-stats">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
          className="rounded-xl p-3 text-center"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${s.color}30`,
          }}
        >
          <s.icon className="h-5 w-5 mx-auto mb-1.5" style={{ color: s.color }} />
          <div className="text-2xl md:text-3xl font-bold" style={{ color: s.color }}>
            <AnimatedCounter value={s.value} suffix={s.suffix} active={active} />
          </div>
          <div className="text-[10px] md:text-xs text-white/50 mt-1 leading-tight">{s.label}</div>
        </motion.div>
      ))}
    </div>
  );
}

function SystemImpactStats({ active }: { active: boolean }) {
  const stats = [
    { icon: CheckCircle2, value: 94, suffix: "%", label: "retention rate for flagged employees", color: EP_GREEN },
    { icon: TrendingUp, value: 31, suffix: "%", label: "improvement in team engagement", color: EP_TEAL },
    { icon: DollarSign, value: 2, suffix: ".4x", label: "ROI on intervention vs. replacement", color: EP_GREEN },
    { icon: Heart, value: 89, suffix: "", label: "average post-intervention wellbeing score", color: EP_TEAL },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 max-w-md mx-auto" data-testid="system-impact-stats">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
          className="rounded-xl p-3 text-center"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${s.color}30`,
          }}
        >
          <s.icon className="h-5 w-5 mx-auto mb-1.5" style={{ color: s.color }} />
          <div className="text-2xl md:text-3xl font-bold" style={{ color: s.color }}>
            <AnimatedCounter value={s.value} suffix={s.suffix} active={active} />
          </div>
          <div className="text-[10px] md:text-xs text-white/50 mt-1 leading-tight">{s.label}</div>
        </motion.div>
      ))}
    </div>
  );
}

const rewindSceneHeadlines = [
  "\"I've accepted another offer.\"",
  "Then came the scroll.",
  "She stopped trying.",
  "Her manager missed it.",
  "The pressure built quietly.",
  "She was your best.",
];

function RewindSequence({ active }: { active: boolean }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!active) { setPhase(0); return; }
    const timers: ReturnType<typeof setTimeout>[] = [];
    rewindSceneHeadlines.forEach((_, i) => {
      timers.push(setTimeout(() => setPhase(i + 1), 400 + i * 350));
    });
    return () => timers.forEach(clearTimeout);
  }, [active]);

  return (
    <div className="flex flex-col items-center gap-6 max-w-sm mx-auto" data-testid="rewind-sequence">
      <motion.div
        animate={active ? { rotate: -720 } : { rotate: 0 }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
      >
        <Rewind className="h-14 w-14 md:h-16 md:w-16" style={{ color: EP_TEAL }} />
      </motion.div>

      <div className="w-full space-y-1.5">
        {rewindSceneHeadlines.map((headline, i) => {
          const progress = Math.max(0, Math.min(1, (phase - i) / 1));
          const colors = [EP_RED, EP_RED, EP_AMBER, EP_AMBER, EP_PURPLE, EP_PURPLE];
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={phase > i ? { opacity: 0.3, x: 0, scaleX: 0.8 } : phase === i ? { opacity: 1, x: 0, scaleX: 1 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg origin-left"
              style={{
                background: progress > 0 ? `${colors[i]}10` : "transparent",
                borderLeft: `2px solid ${progress > 0 ? colors[i] : "transparent"}`,
              }}
            >
              <span className="text-xs md:text-sm font-medium truncate" style={{ color: colors[i], opacity: phase >= i ? (phase === i ? 1 : 0.4) : 0 }}>
                {headline}
              </span>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="flex gap-1.5"
        initial={{ opacity: 0 }}
        animate={active && phase >= rewindSceneHeadlines.length ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {[EP_RED, EP_AMBER, EP_PURPLE, EP_TEAL, EP_GREEN].map((c, i) => (
          <motion.div
            key={i}
            className="w-3 h-3 rounded-full"
            style={{ background: c }}
            initial={{ scale: 0 }}
            animate={active && phase >= rewindSceneHeadlines.length ? { scale: 1 } : { scale: 0 }}
            transition={{ delay: i * 0.1, type: "spring" }}
          />
        ))}
      </motion.div>
    </div>
  );
}

function SceneMedia({ sceneId, active }: { sceneId: string; active: boolean }) {
  switch (sceneId) {
    case "high-performer":
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={active ? { opacity: 1, scale: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-md mx-auto"
          data-testid="media-high-performer"
        >
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
            <Image src={cultureImg} alt="High-performing team" fill className="object-cover" sizes="400px" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="transform scale-[0.55] md:scale-[0.65] origin-top-left -mt-2 pointer-events-none" style={{ filter: "brightness(0.9)" }}>
            <DashboardHeroGraphic mobile />
          </div>
        </motion.div>
      );

    case "pressure-builds":
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-sm mx-auto aspect-[4/3] rounded-xl overflow-hidden"
          data-testid="media-pressure-builds"
        >
          <Image src={burnoutImg} alt="Workplace burnout" fill className="object-cover" sizes="400px" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
          <div className="absolute top-3 right-3">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium" style={{ background: "rgba(232,149,10,0.2)", color: EP_AMBER }}>
              <Clock className="h-3 w-3" /> Hours: +34%
            </div>
          </div>
        </motion.div>
      );

    case "manager-misses":
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-md mx-auto"
          data-testid="media-manager-misses"
        >
          <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
            <video
              autoPlay loop muted playsInline preload="auto"
              className="w-full h-full object-cover rounded-xl"
              src={demoHeatmap}
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(232,149,10,0.25)", border: "1px solid rgba(232,149,10,0.4)" }}>
                <EyeOff className="h-4 w-4" style={{ color: EP_AMBER }} />
                <span className="text-xs font-medium" style={{ color: EP_AMBER }}>Signals buried in the data</span>
              </div>
            </div>
          </div>
        </motion.div>
      );

    case "disengagement":
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-sm mx-auto aspect-[4/3] rounded-xl overflow-hidden"
          data-testid="media-disengagement"
        >
          <Image src={quietDisengagementImg} alt="Quiet disengagement" fill className="object-cover grayscale" sizes="400px" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(229,62,90,0.2)", border: "1px solid rgba(229,62,90,0.3)" }}>
            <TrendingDown className="h-3.5 w-3.5" style={{ color: EP_RED }} />
            <span className="text-xs font-medium" style={{ color: EP_RED }}>Engagement: ↓ 44% over 8 weeks</span>
          </div>
        </motion.div>
      );

    case "linkedin-moment":
      return (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xs mx-auto rounded-xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(229,62,90,0.25)",
            backdropFilter: "blur(8px)",
          }}
          data-testid="media-linkedin-moment"
        >
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">in</div>
              <div>
                <div className="text-xs font-medium text-white/80">New message</div>
                <div className="text-[10px] text-white/40">Recruiter · 11:47 PM</div>
              </div>
            </div>
            <div className="text-xs text-white/60 leading-relaxed">
              &quot;Hi Sarah, I came across your profile and was impressed by your experience. We have a Senior role that I think would be a great fit...&quot;
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1 rounded-full text-[10px] font-medium" style={{ background: "rgba(59,130,246,0.2)", color: "#60a5fa" }}>Reply</div>
              <div className="px-3 py-1 rounded-full text-[10px] font-medium text-white/30" style={{ background: "rgba(255,255,255,0.05)" }}>Ignore</div>
            </div>
          </div>
        </motion.div>
      );

    case "resignation":
      return (
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={active ? { opacity: 1, scale: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xs mx-auto rounded-xl p-5"
          style={{
            background: "rgba(229,62,90,0.08)",
            border: "1px solid rgba(229,62,90,0.3)",
          }}
          data-testid="media-resignation"
        >
          <div className="text-center space-y-3">
            <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center" style={{ background: "rgba(229,62,90,0.15)" }}>
              <AlertTriangle className="h-6 w-6" style={{ color: EP_RED }} />
            </div>
            <div className="text-sm font-medium text-white/80">Resignation Submitted</div>
            <div className="text-xs text-white/40">Sarah Chen · Senior Consultant</div>
            <div className="text-xs text-white/40">Notice period: 4 weeks</div>
            <div className="h-px bg-white/10 my-2" />
            <div className="text-[10px] text-white/30 italic">
              &quot;I just feel like I&apos;m not growing here anymore.&quot;
            </div>
          </div>
        </motion.div>
      );

    case "domino-effect":
      return <DominoStats active={active} />;

    case "rewind":
      return <RewindSequence active={active} />;

    case "signals-captured":
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-md mx-auto"
          data-testid="media-signals-captured"
        >
          <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
            <video
              autoPlay loop muted playsInline preload="auto"
              className="w-full h-full object-cover rounded-xl"
              src={demoPulses}
            />
            <div className="absolute inset-0 bg-black/30 flex items-end p-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(0,184,173,0.25)", border: "1px solid rgba(0,184,173,0.4)" }}>
                <Eye className="h-4 w-4" style={{ color: EP_TEAL }} />
                <span className="text-xs font-medium" style={{ color: EP_TEAL }}>Signals detected early</span>
              </div>
            </div>
          </div>
          <div className="mt-3 transform scale-[0.5] md:scale-[0.6] origin-top-left pointer-events-none" style={{ filter: "brightness(0.85) hue-rotate(10deg)" }}>
            <DashboardHeroGraphic mobile />
          </div>
        </motion.div>
      );

    case "manager-prompted":
      return (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-md mx-auto rounded-xl overflow-hidden"
          style={{ aspectRatio: "16/9" }}
          data-testid="media-manager-prompted"
        >
          <video
            autoPlay loop muted playsInline preload="auto"
            className="w-full h-full object-cover rounded-xl"
            src={demoInbox}
          />
          <div className="absolute top-3 right-3">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={active ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.5, type: "spring" }}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium"
              style={{ background: "rgba(13,196,138,0.2)", color: EP_GREEN, border: "1px solid rgba(13,196,138,0.3)" }}
            >
              <Bell className="h-3 w-3" /> Manager notified
            </motion.div>
          </div>
        </motion.div>
      );

    case "intervention":
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-sm mx-auto aspect-[4/3] rounded-xl overflow-hidden"
          data-testid="media-intervention"
        >
          <Image src={feedbackImg} alt="Manager check-in conversation" fill className="object-cover" sizes="400px" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(13,196,138,0.2)", border: "1px solid rgba(13,196,138,0.3)" }}>
              <MessageSquare className="h-3.5 w-3.5" style={{ color: EP_GREEN }} />
              <span className="text-xs font-medium" style={{ color: EP_GREEN }}>Check-in completed</span>
            </div>
          </div>
        </motion.div>
      );

    case "outcome-shift":
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={active ? { opacity: 1, scale: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-sm mx-auto aspect-[4/3] rounded-xl overflow-hidden"
          data-testid="media-outcome-shift"
        >
          <Image src={happyTeamImg} alt="Thriving team" fill className="object-cover" sizes="400px" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>
      );

    case "system-impact":
      return <SystemImpactStats active={active} />;

    case "closing":
      return null;

    default:
      return null;
  }
}

function ProgressIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-1.5" data-testid="progress-indicator" role="progressbar" aria-label="Story progress" aria-valuenow={current + 1} aria-valuemin={1} aria-valuemax={total}>
      {Array.from({ length: total }).map((_, i) => {
        const scene = scenes[i];
        const partColor = scene.part === 1 ? (i < 5 ? EP_PURPLE : EP_RED) : scene.part === 2 ? EP_TEAL : EP_GREEN;
        return (
          <div
            key={i}
            className="w-1.5 rounded-full transition-all duration-500"
            style={{
              height: i === current ? 20 : 8,
              background: i === current ? partColor : i < current ? `${partColor}40` : "rgba(255,255,255,0.15)",
            }}
            data-testid={`progress-dot-${i}`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

function PartLabel({ part }: { part: 1 | 2 | 3 }) {
  const labels = {
    1: { text: "Part 1 — The Decline", color: EP_RED },
    2: { text: "Part 2 — The Rewind", color: EP_TEAL },
    3: { text: "Part 3 — The Everperform Version", color: EP_GREEN },
  };
  const { text, color } = labels[part];

  return (
    <motion.div
      key={part}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="fixed top-20 left-1/2 -translate-x-1/2 z-50"
    >
      <div
        className="px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase"
        style={{ background: `${color}20`, color, border: `1px solid ${color}30`, backdropFilter: "blur(8px)" }}
        data-testid={`label-part-${part}`}
      >
        {text}
      </div>
    </motion.div>
  );
}

function CTASection({ active }: { active: boolean }) {
  const pillars = [
    { icon: Activity, label: "Performance", desc: "Continuous intelligence, not annual reviews", color: "text-primary", bg: "bg-primary/10" },
    { icon: Heart, label: "Wellbeing", desc: "See the signals before it's too late", color: "text-destructive", bg: "bg-destructive/10" },
    { icon: Shield, label: "Compliance", desc: "Psychosocial safety, built in", color: "text-accent dark:text-accent", bg: "bg-accent/10" },
  ];

  return (
    <div className="flex flex-col items-center justify-center px-4 max-w-3xl mx-auto text-center" data-testid="cta-section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={active ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="space-y-6"
      >
        <Badge variant="secondary" className="glass-badge" data-testid="badge-cta">
          <Sparkles className="h-3 w-3 mr-1" />
          See it in action
        </Badge>

        <h2 className="text-3xl md:text-5xl font-bold text-foreground" data-testid="text-cta-heading">
          Don&apos;t wait for the resignation.
        </h2>
        <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
          Everperform brings together performance, wellbeing, and compliance into one platform — so you can see what matters before it&apos;s too late.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 20 }}
              animate={active ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
              className="rounded-xl border border-border bg-card/80 backdrop-blur-sm p-5 text-center"
              data-testid={`cta-pillar-${p.label.toLowerCase()}`}
            >
              <div className={`inline-flex p-2.5 rounded-lg ${p.bg} mb-3`}>
                <p.icon className={`w-5 h-5 ${p.color}`} />
              </div>
              <h3 className="text-sm font-bold text-foreground mb-1">{p.label}</h3>
              <p className="text-xs text-muted-foreground">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.5 }}
          className="pt-4"
        >
          <Button asChild size="lg" className="gap-2" data-testid="button-story-book-demo">
            <Link href="/demo">
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function RegrettableDeparture() {
  const [activeScene, setActiveScene] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [ctaActive, setCtaActive] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);

  const totalScenes = scenes.length;

  const setSceneRef = useCallback((el: HTMLDivElement | null, index: number) => {
    sceneRefs.current[index] = el;
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sceneRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setActiveScene(index);
            }
          }
        });
      },
      { root: container, threshold: 0.6 }
    );

    sceneRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    if (ctaRef.current) {
      const ctaObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setCtaActive(true);
          });
        },
        { root: container, threshold: 0.4 }
      );
      ctaObserver.observe(ctaRef.current);
      return () => { observer.disconnect(); ctaObserver.disconnect(); };
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const bg = bgRef.current;
    if (!container || !bg) return;

    let rafId: number;

    const computeBg = () => {
      const sections = sceneRefs.current;
      const containerRect = container.getBoundingClientRect();
      const scrollTop = container.scrollTop;
      const viewH = container.clientHeight;

      let resultColor = scenes[0].bgColor;

      for (let i = 0; i < sections.length; i++) {
        const el = sections[i];
        if (!el) continue;
        const elTop = el.offsetTop - scrollTop;
        const elBottom = elTop + el.offsetHeight;

        if (elTop <= viewH * 0.5 && elBottom > viewH * 0.5) {
          const currentColor = scenes[i].bgColor;
          const nextColor = i < scenes.length - 1 ? scenes[i + 1].bgColor : currentColor;
          const progress = Math.max(0, Math.min(1, (viewH * 0.5 - elTop) / el.offsetHeight));
          resultColor = interpolateColor(currentColor, nextColor, progress);
          break;
        }
      }

      bg.style.background = resultColor;
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeBg);
    };

    computeBg();
    container.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      container.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const currentScene = scenes[activeScene];
  const currentPart = currentScene?.part ?? 1;

  return (
    <div ref={bgRef} className="fixed inset-0 flex flex-col" style={{ background: scenes[0].bgColor, transition: "background 0.1s linear" }}>
      <Navigation />

      <AnimatePresence mode="wait">
        <PartLabel key={currentPart} part={currentPart} />
      </AnimatePresence>
      <ProgressIndicator current={activeScene} total={totalScenes} />

      <div
        ref={containerRef}
        className="mt-16 flex-1 snap-y snap-mandatory overflow-y-auto"
        style={{ scrollBehavior: "smooth" }}
        data-testid="story-scroll-container"
      >
        {scenes.map((scene, index) => (
          <div
            key={scene.id}
            ref={(el) => setSceneRef(el, index)}
            className="h-[calc(100vh-4rem)] flex items-center justify-center relative snap-start snap-always"
            data-testid={`scene-${scene.id}`}
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse at 50% 50%, ${scene.accentColor}10 0%, transparent 70%)`,
                }}
              />
            </div>

            <div className="relative w-full max-w-4xl mx-auto px-6 md:px-12">
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
                <div className="flex-1 text-center md:text-left space-y-4">
                  <motion.h2
                    key={`h-${scene.id}-${index === activeScene}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={index === activeScene ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight"
                    style={{ color: scene.textColor }}
                    data-testid={`text-headline-${scene.id}`}
                  >
                    {scene.headline}
                  </motion.h2>
                  <motion.p
                    key={`p-${scene.id}-${index === activeScene}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={index === activeScene ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                    className="text-base md:text-lg max-w-lg"
                    style={{ color: `${scene.textColor}cc` }}
                    data-testid={`text-subtext-${scene.id}`}
                  >
                    {scene.subtext}
                  </motion.p>
                </div>

                <div className="flex-1 w-full max-w-md">
                  <SceneMedia sceneId={scene.id} active={index === activeScene} />
                </div>
              </div>
            </div>
          </div>
        ))}

        <div
          ref={ctaRef}
          className="min-h-[calc(100vh-4rem)] flex items-center justify-center relative snap-start snap-always"
          data-testid="scene-cta"
        >
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(108,71,255,0.12) 0%, transparent 70%)" }} />
          <div className="relative w-full">
            <CTASection active={ctaActive} />
          </div>
        </div>
      </div>
    </div>
  );
}
