"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Fraunces, Inter } from "next/font/google";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { insertEliWaitlistSchema } from "@shared/schema";
import {
  ArrowRight,
  Check,
  Heart,
  ShieldCheck,
  EyeOff,
  Bell,
  MessageCircle,
  Send,
  Wind,
  Footprints,
  Mail,
} from "lucide-react";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-eli-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-eli-sans",
  display: "swap",
});

const macbookImg = "/assets/Macbook_Pro_Max_14_with_transparent_background_1773610459899.png";
const iphoneImg = "/images/eli-os/iphone-16-pro.png";
const watchImg = "/images/eli-os/apple-watch-s10.png";
const quietCuriosityImg = "/images/eli-os/quiet-curiosity.jpg";

const askPrompts: string[] = [
  "How is the rest of my day looking?",
  "How should I have the discussion with Brian about his leave request?",
  "Can I spare half an hour to go for a walk?",
  "What am I forgetting?",
];

/* ---------------------------------------------------------------------------
 * Eli signal data
 * ------------------------------------------------------------------------- */

type SignalId =
  | "load"
  | "tone"
  | "follow"
  | "drift"
  | "meeting"
  | "barometer";

type Surface = "mac" | "iphone" | "watch";

type Signal = {
  id: SignalId;
  label: string;
  short: string;
  description: string;
  surface: Surface;
  nudge: { eyebrow: string; body: string };
};

const signals: Signal[] = [
  {
    id: "load",
    label: "Load & recovery",
    short: "Calendars that don't punish",
    description:
      "A continuous awareness of booking density, break length and out-of-hours work. When the day looks heavy, Eli quietly offers a calendar intervention — never a lecture.",
    surface: "mac",
    nudge: {
      eyebrow: "ELI · just now",
      body:
        "You've had back-to-backs three days running. I've pencilled a 45-minute walk block Thursday 11:15 — decline if it clashes.",
    },
  },
  {
    id: "tone",
    label: "Tone & timing",
    short: "A softer word, before you send",
    description:
      "A pre-send check on outgoing messages. Eli compares the draft to your own baseline, notes recent friction with the recipient, and suggests a quieter version. It never blocks.",
    surface: "mac",
    nudge: {
      eyebrow: "ELI · a quiet thought",
      body:
        "Your tone with Jordan is firmer than usual. You've also had two rescheduled 1:1s this month — a short in-person chat first might land better.",
    },
  },
  {
    id: "follow",
    label: "Follow-through & trust",
    short: "A private ledger of who's waiting",
    description:
      "Open commitments, unanswered threads, overdue promises — from both sides. A quiet way to keep the trust ledger balanced before it starts to cost you.",
    surface: "iphone",
    nudge: {
      eyebrow: "ELI · this morning",
      body:
        "Three threads from people who follow up on you consistently. Want me to draft replies you can edit?",
    },
  },
  {
    id: "drift",
    label: "Sentiment drift",
    short: "An early word, not a late alarm",
    description:
      "A long view of warmth, response latency, and out-of-hours activity. Eli flags drift at week one, not at the next review.",
    surface: "iphone",
    nudge: {
      eyebrow: "ELI · this week",
      body:
        "Out-of-hours activity has climbed 40% across three weeks, and warmth in messages has softened. A slower week would help.",
    },
  },
  {
    id: "meeting",
    label: "Meeting reflection",
    short: "Private notes after a tough room",
    description:
      "Reflections on how you showed up — what landed, what was skipped, where to follow up. From your meeting transcripts, kept private to you.",
    surface: "mac",
    nudge: {
      eyebrow: "ELI · after the planning meeting",
      body:
        "You led the direction well. Priya's capacity concern surfaced twice and moved past quickly — a private follow-up would help.",
    },
  },
  {
    id: "barometer",
    label: "The menu-bar barometer",
    short: "A quiet check, always within reach",
    description:
      "A continuous, four-state cue — steady, stretched, frayed, recovering — across wellbeing, load and focus. Always visible, never loud.",
    surface: "watch",
    nudge: {
      eyebrow: "ELI · before your 5pm",
      body:
        "You've been on for seven hours. A 15-minute walk would help the next conversation. The kitchen is quieter this time of day.",
    },
  },
];

/* ---------------------------------------------------------------------------
 * Lead capture
 * ------------------------------------------------------------------------- */

const leadSchema = insertEliWaitlistSchema.extend({
  email: z.string().email("A work email, please"),
  name: z.string().min(1, "Please share your name"),
});

type LeadValues = z.infer<typeof leadSchema>;

/* ---------------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

/* ---------------------------------------------------------------------------
 * On-device UI mockups
 * Each renders inside the photographic device frame.
 * ------------------------------------------------------------------------- */

function MacScreen({ signal }: { signal: Signal }) {
  // Pick the app window based on which signal is active
  const showMail = signal.id === "tone";
  const showCalendar = signal.id === "load";
  const showSlack = signal.id === "follow";
  const showNotion = signal.id === "meeting" || signal.id === "drift";
  const showBarometer = signal.id === "barometer";

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#e9e3d8]"
      style={{
        backgroundImage:
          "radial-gradient(120% 80% at 30% 0%, #f3ecdf 0%, #e6dccb 55%, #d5c8b3 100%)",
      }}
    >
      {/* macOS menu bar */}
      <div className="absolute inset-x-0 top-0 h-[5%] flex items-center justify-between px-[1.2%] text-[0.42vw] sm:text-[5px] md:text-[7px] lg:text-[9px] font-medium text-[#1d1d1f] bg-white/55 backdrop-blur-sm border-b border-black/5">
        <div className="flex items-center gap-[0.8%]">
          <span className="opacity-90 text-[0.55vw] md:text-[8px] lg:text-[10px]"></span>
          <span className="font-semibold">Mail</span>
          <span className="opacity-60">File</span>
          <span className="opacity-60">Edit</span>
          <span className="opacity-60">View</span>
          <span className="opacity-60">Mailbox</span>
          <span className="opacity-60">Message</span>
          <span className="opacity-60">Format</span>
          <span className="opacity-60">Window</span>
          <span className="opacity-60">Help</span>
        </div>
        <div className="flex items-center gap-[1%]">
          <BarometerPill state={showBarometer ? "frayed" : "stretched"} />
          <span className="opacity-70">100%</span>
          <span className="opacity-70">Tue 4:42</span>
        </div>
      </div>

      {/* Window canvas — children are absolutely positioned so they crossfade in place */}
      <div className="absolute inset-0 pt-[6%] pb-[3%] px-[3%]">
        <AnimatePresence>
          {showMail && <MacMailCompose key="mail" nudge={signal.nudge} />}
          {showCalendar && <MacCalendar key="cal" nudge={signal.nudge} />}
          {showSlack && <MacSlack key="slack" nudge={signal.nudge} />}
          {showNotion && (
            <MacNotion key="notion" nudge={signal.nudge} sentimentMode={signal.id === "drift"} />
          )}
          {showBarometer && <MacBarometerExpanded key="baro" nudge={signal.nudge} />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function WindowChrome({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.985 }}
      transition={{
        // Quick fade-out, then a long blank pause before the next window fades in
        opacity: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 1.4 },
        default: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1.4 },
        exit: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0 },
      }}
      className="absolute rounded-[1%] overflow-hidden bg-white/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35),0_8px_24px_-8px_rgba(0,0,0,0.2)] border border-black/5"
      style={{ top: "4%", bottom: "4%", left: "6%", right: "6%" }}
    >
      <div className="flex items-center gap-[0.6%] px-[1.5%] py-[1%] bg-[#f3f0eb] border-b border-black/5">
        <span className="w-[0.7vw] h-[0.7vw] max-w-[10px] max-h-[10px] rounded-full bg-[#ff5f57]" />
        <span className="w-[0.7vw] h-[0.7vw] max-w-[10px] max-h-[10px] rounded-full bg-[#febc2e]" />
        <span className="w-[0.7vw] h-[0.7vw] max-w-[10px] max-h-[10px] rounded-full bg-[#28c840]" />
        <span className="ml-[2%] text-[0.55vw] md:text-[7px] lg:text-[9px] font-medium text-[#1d1d1f]/70">
          {title}
        </span>
      </div>
      <div className="relative w-full h-[calc(100%-7%)] overflow-hidden">{children}</div>
    </motion.div>
  );
}

function MacMailCompose({ nudge }: { nudge: Signal["nudge"] }) {
  return (
    <WindowChrome title="New Message — to Jordan Wells">
      <div className="px-[3%] py-[2.5%] space-y-[1.6%] text-[0.7vw] md:text-[9px] lg:text-[11px] text-[#1d1d1f]">
        <div className="flex items-baseline gap-[1%] border-b border-black/5 pb-[0.8%]">
          <span className="text-[#1d1d1f]/50 w-[10%]">To</span>
          <span className="font-medium">jordan.wells@inhouse.co</span>
        </div>
        <div className="flex items-baseline gap-[1%] border-b border-black/5 pb-[0.8%]">
          <span className="text-[#1d1d1f]/50 w-[10%]">Subject</span>
          <span className="font-medium">Re: Q2 plan — quick clarification</span>
        </div>
        <div className="space-y-[1.2%] pt-[1%] leading-relaxed text-[#1d1d1f]/85">
          <p>Jordan,</p>
          <p>
            We need this locked by Friday. The current draft doesn't reflect what we
            agreed in the steering group — please redo the second half before EOD
            tomorrow.
          </p>
          <p className="opacity-60">— Alex</p>
        </div>

        {/* Eli inline tone suggestion */}
        <ElidNudge nudge={nudge} accent="clay" trailing="Soften · Replace · Dismiss" />
      </div>
    </WindowChrome>
  );
}

function MacCalendar({ nudge }: { nudge: Signal["nudge"] }) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  type CalBlock = { start: number; end: number; dense: boolean; eli?: boolean };
  const blocks: CalBlock[][] = [
    [{ start: 8, end: 22, dense: true }],
    [{ start: 6, end: 24, dense: true }],
    [{ start: 4, end: 23, dense: true }],
    [
      { start: 6, end: 11, dense: true, eli: false },
      { start: 11, end: 14, dense: false, eli: true },
      { start: 14, end: 22, dense: true, eli: false },
    ],
    [{ start: 8, end: 16, dense: false }],
  ];
  return (
    <WindowChrome title="Calendar — Week of 14 Oct">
      <div className="grid grid-cols-5 gap-[0.3%] h-full px-[1.5%] py-[1.5%] bg-[#fafaf7]">
        {days.map((d, i) => (
          <div key={d} className="relative h-full bg-white rounded-[2px] border border-black/5 overflow-hidden">
            <div className="text-[0.55vw] md:text-[7px] lg:text-[9px] font-semibold text-[#1d1d1f]/70 px-[6%] pt-[4%]">
              {d}
            </div>
            <div className="absolute inset-x-[6%] top-[18%] bottom-[6%]">
              {blocks[i].map((b, j) => {
                const top = ((b.start - 4) / 20) * 100;
                const height = ((b.end - b.start) / 20) * 100;
                return (
                  <div
                    key={j}
                    className={`absolute inset-x-0 rounded-[2px] ${
                      b.eli
                        ? "bg-[#a8b89c]/30 border border-dashed border-[#7d9a72]/70"
                        : b.dense
                        ? "bg-[#1d1d1f]/12 border border-[#1d1d1f]/15"
                        : "bg-[#1d1d1f]/06 border border-[#1d1d1f]/10"
                    }`}
                    style={{ top: `${top}%`, height: `${height}%` }}
                  >
                    {b.eli && (
                      <div className="text-[0.5vw] md:text-[6px] lg:text-[8px] text-[#3a4a33] font-medium px-[6%] pt-[6%]">
                        Walk · Eli
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-[3%] bottom-[3%]">
        <ElidNudge nudge={nudge} accent="sage" trailing="Keep · Move · Dismiss" />
      </div>
    </WindowChrome>
  );
}

function MacSlack({ nudge }: { nudge: Signal["nudge"] }) {
  const threads = [
    { who: "Priya N.", msg: "Any thoughts on the brief I sent Monday?", days: "3d" },
    { who: "Marcus L.", msg: "Did you get a chance to look at the deck?", days: "2d" },
    { who: "Sam R.", msg: "Quick one when you have a moment 🙏", days: "5d" },
  ];
  return (
    <WindowChrome title="Slack — Direct Messages">
      <div className="flex h-full">
        <div className="w-[28%] bg-[#f6f3ee] border-r border-black/5 px-[3%] py-[3%] space-y-[5%]">
          <div className="text-[0.55vw] md:text-[7px] lg:text-[9px] font-semibold text-[#1d1d1f]/60 uppercase tracking-wider">
            Threads
          </div>
          {threads.map((t, i) => (
            <div key={i} className="flex items-start gap-[6%]">
              <div className="w-[16%] aspect-square rounded-full bg-[#1d1d1f]/15 shrink-0" />
              <div className="min-w-0">
                <div className="text-[0.6vw] md:text-[8px] lg:text-[10px] font-semibold text-[#1d1d1f] truncate">
                  {t.who}
                </div>
                <div className="text-[0.55vw] md:text-[7px] lg:text-[9px] text-[#1d1d1f]/60 truncate">
                  waiting · {t.days}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 px-[3%] py-[3%]">
          <div className="text-[0.7vw] md:text-[10px] lg:text-[12px] font-semibold text-[#1d1d1f] mb-[2%]">
            Open commitments
          </div>
          <div className="space-y-[2%]">
            {threads.map((t, i) => (
              <div
                key={i}
                className="flex items-center justify-between border-b border-dashed border-black/10 pb-[1.5%]"
              >
                <span className="text-[0.6vw] md:text-[8px] lg:text-[10px] text-[#1d1d1f]/85">
                  {t.who} — {t.msg}
                </span>
                <span className="text-[0.55vw] md:text-[7px] lg:text-[9px] text-[#9a7a52] font-medium">
                  {t.days}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-[3%]">
            <ElidNudge nudge={nudge} accent="sage" trailing="Draft replies · Snooze · Dismiss" />
          </div>
        </div>
      </div>
    </WindowChrome>
  );
}

function MacNotion({ nudge, sentimentMode }: { nudge: Signal["nudge"]; sentimentMode: boolean }) {
  return (
    <WindowChrome title={sentimentMode ? "Notion — Weekly Note" : "Notion — Planning Meeting"}>
      <div className="px-[4%] py-[3%]">
        <div className="text-[1vw] md:text-[14px] lg:text-[18px] font-semibold text-[#1d1d1f] mb-[1.5%]">
          {sentimentMode ? "How this week felt" : "Planning · 14 Oct"}
        </div>
        <div className="text-[0.6vw] md:text-[8px] lg:text-[10px] text-[#1d1d1f]/60 mb-[3%]">
          {sentimentMode ? "Private to you" : "Attendees: Alex, Priya, Marcus, Sam"}
        </div>

        {sentimentMode ? (
          <div className="space-y-[2%]">
            <SentimentBar label="Warmth in messages" pct={62} />
            <SentimentBar label="Response latency" pct={48} inverse />
            <SentimentBar label="Out-of-hours work" pct={72} inverse />
            <SentimentBar label="Reflection time" pct={28} />
          </div>
        ) : (
          <ul className="space-y-[1.6%] text-[0.65vw] md:text-[9px] lg:text-[11px] text-[#1d1d1f]/85 leading-relaxed">
            <li>• Direction landed well — team aligned on Q2 priorities.</li>
            <li>• Capacity concern raised twice by Priya — moved past quickly.</li>
            <li>• Marcus surfaced delivery risk on the platform refresh.</li>
            <li>• Decision on the new hire deferred to next week.</li>
          </ul>
        )}

        <div className="mt-[3%]">
          <ElidNudge nudge={nudge} accent="sage" trailing={sentimentMode ? "Plan a slower week · Dismiss" : "Schedule follow-up · Dismiss"} />
        </div>
      </div>
    </WindowChrome>
  );
}

function SentimentBar({ label, pct, inverse }: { label: string; pct: number; inverse?: boolean }) {
  const tone = inverse ? (pct > 60 ? "#c08a6a" : "#7d9a72") : pct > 50 ? "#7d9a72" : "#c08a6a";
  return (
    <div>
      <div className="flex items-baseline justify-between text-[0.6vw] md:text-[8px] lg:text-[10px] mb-[0.4%]">
        <span className="text-[#1d1d1f]/80 font-medium">{label}</span>
        <span className="text-[#1d1d1f]/50 tabular-nums">{pct}%</span>
      </div>
      <div className="h-[6px] rounded-full bg-[#1d1d1f]/06 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ background: tone }}
        />
      </div>
    </div>
  );
}

function MacBarometerExpanded({ nudge }: { nudge: Signal["nudge"] }) {
  return (
    <WindowChrome title="Eli — At a glance">
      <div className="px-[5%] py-[4%] space-y-[3%]">
        <div className="grid grid-cols-3 gap-[3%]">
          <BarometerCard label="Wellbeing" state="stretched" detail="Two shorter nights" />
          <BarometerCard label="Load" state="frayed" detail="Three back-to-backs" />
          <BarometerCard label="Focus" state="recovering" detail="Two deep blocks today" />
        </div>
        <ElidNudge nudge={nudge} accent="clay" trailing="Hold tomorrow's first block · Dismiss" />
      </div>
    </WindowChrome>
  );
}

function BarometerCard({ label, state, detail }: { label: string; state: "steady" | "stretched" | "frayed" | "recovering"; detail: string }) {
  const palette: Record<string, { bg: string; ring: string; dot: string; text: string }> = {
    steady: { bg: "#eef2ea", ring: "#7d9a72", dot: "#7d9a72", text: "#3a4a33" },
    stretched: { bg: "#fbf3e8", ring: "#c08a6a", dot: "#c08a6a", text: "#6b4628" },
    frayed: { bg: "#f4e4dc", ring: "#a55b3d", dot: "#a55b3d", text: "#6b3322" },
    recovering: { bg: "#eef0ee", ring: "#7d8b86", dot: "#7d8b86", text: "#3a4540" },
  };
  const p = palette[state];
  return (
    <div className="rounded-[6px] p-[8%] border" style={{ background: p.bg, borderColor: `${p.ring}40` }}>
      <div className="flex items-center gap-[6%] text-[0.55vw] md:text-[7px] lg:text-[9px] font-semibold uppercase tracking-wider" style={{ color: p.text }}>
        <span className="w-[6px] h-[6px] rounded-full" style={{ background: p.dot }} />
        {label}
      </div>
      <div className="mt-[6%] text-[0.85vw] md:text-[12px] lg:text-[15px] font-semibold capitalize" style={{ color: p.text }}>
        {state}
      </div>
      <div className="mt-[3%] text-[0.55vw] md:text-[7px] lg:text-[9px]" style={{ color: `${p.text}aa` }}>
        {detail}
      </div>
    </div>
  );
}

function BarometerPill({ state }: { state: "steady" | "stretched" | "frayed" | "recovering" }) {
  const reduced = useReducedMotion();
  const palette: Record<string, { bg: string; dot: string; text: string }> = {
    steady: { bg: "#eef2ea", dot: "#7d9a72", text: "#3a4a33" },
    stretched: { bg: "#fbf3e8", dot: "#c08a6a", text: "#6b4628" },
    frayed: { bg: "#f4e4dc", dot: "#a55b3d", text: "#6b3322" },
    recovering: { bg: "#eef0ee", dot: "#7d8b86", text: "#3a4540" },
  };
  const p = palette[state];
  return (
    <div
      className="flex items-center gap-[3px] px-[6px] py-[2px] rounded-full"
      style={{ background: p.bg, color: p.text }}
    >
      <motion.span
        animate={reduced ? undefined : { scale: [1, 1.25, 1] }}
        transition={reduced ? undefined : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="block w-[5px] h-[5px] rounded-full"
        style={{ background: p.dot }}
      />
      <span className="text-[5px] md:text-[7px] lg:text-[9px] font-semibold capitalize">eli · {state}</span>
    </div>
  );
}

function ElidNudge({
  nudge,
  accent,
  trailing,
}: {
  nudge: Signal["nudge"];
  accent: "sage" | "clay";
  trailing?: string;
}) {
  const palette = accent === "sage"
    ? { bg: "#eef2ea", border: "#a8b89c", text: "#3a4a33", eyebrow: "#5b7251" }
    : { bg: "#fbf3e8", border: "#dcc7ad", text: "#6b4628", eyebrow: "#9a6f47" };
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="rounded-[6px] border border-dashed px-[3%] py-[2.4%] backdrop-blur-sm"
      style={{
        background: `${palette.bg}d9`,
        borderColor: palette.border,
      }}
    >
      <div
        className="text-[0.55vw] md:text-[7px] lg:text-[9px] font-semibold uppercase tracking-wider"
        style={{ color: palette.eyebrow }}
      >
        {nudge.eyebrow}
      </div>
      <div
        className="font-eli-serif text-[0.75vw] md:text-[10px] lg:text-[12px] leading-snug mt-[1%] italic"
        style={{ color: palette.text }}
      >
        "{nudge.body}"
      </div>
      {trailing && (
        <div
          className="mt-[1.4%] text-[0.5vw] md:text-[6px] lg:text-[8px] font-medium uppercase tracking-wider opacity-70"
          style={{ color: palette.text }}
        >
          {trailing}
        </div>
      )}
    </motion.div>
  );
}

/* ---------- iPhone screen ---------- */

function IphoneScreen({ signal }: { signal: Signal }) {
  return (
    <div
      className="absolute inset-0 overflow-hidden flex flex-col"
      style={{
        backgroundImage:
          "linear-gradient(180deg, #2c2a2f 0%, #1a1a1d 50%, #0a0a0c 100%)",
      }}
    >
      {/* Dynamic Island pill */}
      <div className="relative flex items-center justify-center pt-[4%]">
        <div className="w-[28%] h-[16px] rounded-full bg-black" />
      </div>

      {/* iOS status bar */}
      <div className="absolute inset-x-0 top-[2.4%] flex items-center justify-between px-[10%] text-white text-[9px] font-semibold tabular-nums">
        <span>9:41</span>
        <span className="opacity-90">5G</span>
      </div>

      {/* Lock-screen clock + date */}
      <div className="text-center pt-[5%]">
        <div className="text-white/85 text-[10px] font-medium tracking-tight">
          Friday, October 18
        </div>
        <div
          className="text-white font-thin tracking-tight"
          style={{ fontSize: "62px", lineHeight: 0.95, letterSpacing: "-0.04em" }}
        >
          9:41
        </div>
      </div>

      {/* Eli notification card — centred, single source of focus */}
      <div className="relative px-[5%] mt-[8%]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={signal.id}
            initial={{ opacity: 0, y: 6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{
              // Hold a blank Lock Screen for a long beat before the next notification
              opacity: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 3.2 },
              default: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 3.2 },
              exit: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0 },
            }}
            className="rounded-[18px] backdrop-blur-xl px-[5%] py-[5%]"
            style={{
              background: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.16)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
            }}
          >
            <div className="flex items-center gap-[8px] mb-[7px]">
              <div className="w-[22px] h-[22px] rounded-[6px] bg-gradient-to-br from-[#a8b89c] to-[#7d9a72] flex items-center justify-center flex-shrink-0">
                <span
                  className="text-white text-[12px] italic leading-none"
                  style={{ fontFamily: "var(--font-eli-serif)" }}
                >
                  e
                </span>
              </div>
              <div className="flex-1 min-w-0 flex items-baseline justify-between gap-2">
                <span className="text-white text-[10px] font-semibold leading-none">Eli</span>
                <span className="text-white/55 text-[8px] leading-none">now</span>
              </div>
            </div>
            <div
              className="text-white/95 text-[10.5px] leading-[1.35] italic"
              style={{ fontFamily: "var(--font-eli-serif)" }}
            >
              &ldquo;{signal.nudge.body}&rdquo;
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom corner shortcuts (Apple Lock Screen standard) */}
      <div className="flex items-center justify-between px-[10%] pb-[6%]">
        <div className="w-[28px] h-[28px] rounded-full bg-white/12 flex items-center justify-center backdrop-blur-sm">
          <Bell className="h-[12px] w-[12px] text-white" strokeWidth={2.2} />
        </div>
        <div className="w-[28px] h-[28px] rounded-full bg-white/12 flex items-center justify-center backdrop-blur-sm">
          <MessageCircle className="h-[12px] w-[12px] text-white" strokeWidth={2.2} />
        </div>
      </div>

      {/* Home indicator */}
      <div className="flex items-center justify-center pb-[2.5%]">
        <div className="w-[32%] h-[3px] rounded-full bg-white/55" />
      </div>
    </div>
  );
}

/* ---------- Apple Watch screen ---------- */

function WatchScreen({ signal }: { signal: Signal }) {
  const reduced = useReducedMotion();
  const isPause = signal.id === "barometer";
  return (
    <div
      className="absolute inset-0 overflow-hidden flex flex-col"
      style={{
        background:
          "radial-gradient(85% 85% at 50% 0%, #1f1f22 0%, #0a0a0c 100%)",
        containerType: "inline-size",
      }}
    >
      {/* Status row — time top-right, app glyph top-left (Apple Watch standard) */}
      <div className="flex items-center justify-between px-[8%] pt-[6%]">
        <div
          className="rounded-[20%] bg-gradient-to-br from-[#a8b89c] to-[#7d9a72] flex items-center justify-center"
          style={{ width: "11cqw", height: "11cqw" }}
        >
          <span
            className="text-white italic leading-none"
            style={{ fontFamily: "var(--font-eli-serif)", fontSize: "7cqw" }}
          >
            e
          </span>
        </div>
        <span
          className="text-[#fbb340] font-semibold tabular-nums leading-none"
          style={{ fontSize: "9cqw" }}
        >
          9:41
        </span>
      </div>

      {/* Main content */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-[8%] pb-[5%]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={signal.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{
              // Empty watch face for a long beat before the next prompt arrives
              opacity: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 3.2 },
              default: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 3.2 },
              exit: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0 },
            }}
            className="flex flex-col items-center text-center w-full"
          >
            <div className="relative" style={{ marginBottom: "4cqw" }}>
              <motion.div
                animate={reduced ? undefined : { scale: [1, 1.35, 1], opacity: [0.55, 0, 0.55] }}
                transition={reduced ? undefined : { duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-full"
                style={{ background: "rgba(168,184,156,0.55)" }}
              />
              <div
                className="relative rounded-full bg-gradient-to-br from-[#a8b89c] to-[#7d9a72] flex items-center justify-center"
                style={{ width: "23cqw", height: "23cqw" }}
              >
                {isPause ? (
                  <Wind className="text-white w-1/2 h-1/2" />
                ) : (
                  <Heart className="text-white w-1/2 h-1/2" />
                )}
              </div>
            </div>
            <div
              className="text-white italic leading-tight"
              style={{ fontFamily: "var(--font-eli-serif)", fontSize: "10cqw" }}
            >
              {isPause ? "Pause." : "A quiet moment."}
            </div>
            <div
              className="text-white/65 leading-snug"
              style={{ fontSize: "6.5cqw", marginTop: "3cqw" }}
            >
              {isPause ? "60s breath · 3-min walk" : "Before your 5pm."}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * The Hero device tableau
 * ------------------------------------------------------------------------- */

function AskBar() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((v) => (v + 1) % askPrompts.length), 5400);
    return () => clearInterval(t);
  }, [reduced]);
  return (
    <div
      className="flex items-center gap-3 rounded-full bg-white border border-[var(--hairline)] shadow-[0_22px_60px_-30px_rgba(31,29,26,0.28)] pl-4 pr-2 py-2"
      data-testid="ask-eli-bar"
    >
      <div className="shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-[#a8b89c] to-[#7d9a72] flex items-center justify-center">
        <span
          className="text-white italic text-[15px] leading-none"
          style={{ fontFamily: "var(--font-eli-serif)" }}
        >
          e
        </span>
      </div>
      <div className="relative flex-1 h-[28px] overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center text-[15px] text-[var(--ink-soft)] truncate pr-2"
          >
            {askPrompts[i]}
          </motion.div>
        </AnimatePresence>
      </div>
      <motion.span
        aria-hidden
        animate={reduced ? undefined : { opacity: [1, 0, 1] }}
        transition={reduced ? undefined : { duration: 1.2, repeat: Infinity, ease: "linear" }}
        className="shrink-0 w-px h-5 bg-[var(--ink)]/55"
      />
      <button
        type="button"
        aria-label="Ask Eli"
        className="shrink-0 w-9 h-9 rounded-full bg-[var(--ink)] text-[var(--bone)] flex items-center justify-center hover:opacity-90 transition-opacity"
        data-testid="button-ask-eli"
      >
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function DeviceTableau({
  macSignal,
  phoneSignal,
  watchSignal,
}: {
  macSignal: Signal;
  phoneSignal: Signal;
  watchSignal: Signal;
}) {
  const reduced = useReducedMotion();

  return (
    <div
      className="relative w-full mx-auto"
      style={{ aspectRatio: "16 / 10", maxWidth: "1100px" }}
    >
      {/* MacBook — centred, top */}
      <div
        className="absolute top-0"
        style={{ left: "8%", right: "8%" }}
      >
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full"
          style={{ aspectRatio: "2400 / 1332" }}
        >
          <img
            src={macbookImg}
            alt="MacBook Pro showing Eli surfacing in macOS"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
            draggable={false}
          />
          {/* Screen overlay — calibrated to the actual screen pixels of this MacBook image */}
          <div
            className="absolute overflow-hidden"
            style={{
              top: "4.87%",
              left: "15.58%",
              width: "68.84%",
              height: "80.44%",
              borderRadius: "2% / 3.1%",
              background: "#ffffff",
            }}
          >
            <MacScreen signal={macSignal} />
          </div>
        </motion.div>
      </div>

      {/* iPhone — bottom right, larger */}
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute z-20"
        style={{ right: "1%", bottom: "-6%", width: "23%" }}
      >
        <div className="relative w-full" style={{ aspectRatio: "768 / 1408" }}>
          <img
            src={iphoneImg}
            alt="iPhone showing an Eli notification on the Lock Screen"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none drop-shadow-[0_30px_50px_rgba(0,0,0,0.28)]"
            draggable={false}
          />
          <div
            className="absolute overflow-hidden"
            style={{
              top: "3.2%",
              bottom: "3.2%",
              left: "6.5%",
              right: "6.5%",
              borderRadius: "13%",
            }}
          >
            <IphoneScreen signal={phoneSignal} />
          </div>
        </div>
      </motion.div>

      {/* Apple Watch — bottom left, larger */}
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute z-20"
        style={{ left: "2%", bottom: "-2%", width: "22%" }}
      >
        <div className="relative w-full" style={{ aspectRatio: "1 / 1" }}>
          <img
            src={watchImg}
            alt="Apple Watch showing an Eli reset prompt"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none drop-shadow-[0_30px_50px_rgba(0,0,0,0.28)]"
            draggable={false}
          />
          <div
            className="absolute overflow-hidden"
            style={{
              top: "30%",
              bottom: "27%",
              left: "29%",
              right: "29%",
              borderRadius: "18%",
            }}
          >
            <WatchScreen signal={watchSignal} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Sections
 * ------------------------------------------------------------------------- */

function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`relative w-full ${className}`}>
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-14">{children}</div>
    </section>
  );
}

function SerifH({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={`font-eli-serif leading-[1.05] tracking-[-0.02em] text-[#1f1d1a] ${className}`}
      style={{ fontSize: "clamp(2rem, 4.4vw, 3.75rem)" }}
    >
      {children}
    </h2>
  );
}

/* ---------------------------------------------------------------------------
 * Main page
 * ------------------------------------------------------------------------- */

export default function EliOs() {
  const [activeSignal, setActiveSignal] = useState<SignalId>("tone");
  // Each device rotates on its own cadence so the tableau never flashes in unison
  const [macSig, setMacSig] = useState<SignalId>("tone");
  const [phoneSig, setPhoneSig] = useState<SignalId>("drift");
  const [watchSig, setWatchSig] = useState<SignalId>("barometer");
  const reduced = useReducedMotion();

  // Auto-rotate each device independently with different intervals + initial offsets
  useEffect(() => {
    if (reduced) return;
    const advance = (set: React.Dispatch<React.SetStateAction<SignalId>>) =>
      set((cur) => {
        const idx = signals.findIndex((s) => s.id === cur);
        return signals[(idx + 1) % signals.length].id;
      });

    // Stagger initial kick-offs so devices fall out of sync immediately
    const macInitial = setTimeout(() => advance(setMacSig), 4500);
    const phoneInitial = setTimeout(() => advance(setPhoneSig), 8000);
    const watchInitial = setTimeout(() => advance(setWatchSig), 11500);

    const macT = setInterval(() => advance(setMacSig), 14000);
    const phoneT = setInterval(() => advance(setPhoneSig), 12000);
    const watchT = setInterval(() => advance(setWatchSig), 16000);

    return () => {
      clearTimeout(macInitial);
      clearTimeout(phoneInitial);
      clearTimeout(watchInitial);
      clearInterval(macT);
      clearInterval(phoneT);
      clearInterval(watchT);
    };
  }, [reduced]);

  // When the user picks a signal, sync all three devices to it (immediate feedback)
  const pickSignal = useCallback((id: SignalId) => {
    setActiveSignal(id);
    setMacSig(id);
    setPhoneSig(id);
    setWatchSig(id);
  }, []);

  const current = useMemo(
    () => signals.find((s) => s.id === activeSignal) ?? signals[0],
    [activeSignal],
  );
  const macCurrent = useMemo(
    () => signals.find((s) => s.id === macSig) ?? signals[0],
    [macSig],
  );
  const phoneCurrent = useMemo(
    () => signals.find((s) => s.id === phoneSig) ?? signals[0],
    [phoneSig],
  );
  const watchCurrent = useMemo(
    () => signals.find((s) => s.id === watchSig) ?? signals[0],
    [watchSig],
  );

  return (
    <div className={`${fraunces.variable} ${inter.variable} eli-os-root`}>
      <style jsx global>{`
        .eli-os-root {
          --bone: #f7f3ec;
          --cream: #efe8db;
          --paper: #ffffff;
          --ink: #1f1d1a;
          --ink-soft: #4a463f;
          --ink-mute: #7a756c;
          --hairline: rgba(31, 29, 26, 0.12);
          --sage: #7d9a72;
          --sage-soft: #a8b89c;
          --sage-bg: #eef2ea;
          --clay: #c08a6a;
          --clay-soft: #dcc7ad;
          --clay-bg: #fbf3e8;
          font-family: var(--font-eli-sans), -apple-system, BlinkMacSystemFont,
            "Helvetica Neue", Arial, sans-serif;
          color: var(--ink);
          background: var(--bone);
          min-height: 100vh;
        }
        .font-eli-serif {
          font-family: var(--font-eli-serif), Georgia, serif;
          font-feature-settings: "ss01", "ss02";
        }
        .font-eli-sans {
          font-family: var(--font-eli-sans), -apple-system, sans-serif;
        }
        .eli-hairline {
          background-image: linear-gradient(
            to right,
            var(--hairline) 50%,
            transparent 50%
          );
          background-size: 8px 1px;
          background-repeat: repeat-x;
          background-position: 0 50%;
        }
      `}</style>

      <TopBar />

      {/* HERO */}
      <Section className="pt-24 md:pt-28 pb-14 md:pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="text-center max-w-[920px] mx-auto"
        >
          <motion.div
            variants={fade}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--hairline)] text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ink-mute)]"
            data-testid="badge-hero-eyebrow"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)]" />
            A companion intelligence for Everperform
          </motion.div>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-eli-serif mt-6 leading-[1.02] tracking-[-0.025em] text-[var(--ink)]"
            style={{ fontSize: "clamp(2.6rem, 6.8vw, 5.5rem)" }}
            data-testid="text-hero-headline"
          >
            A quieter way to look<br className="hidden md:block" /> after your people.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 leading-relaxed text-[var(--ink-soft)] max-w-[640px] mx-auto"
            style={{ fontSize: "clamp(1rem, 1.4vw, 1.25rem)" }}
            data-testid="text-hero-sub"
          >
            Eli is an always-on, gentle presence that lives across the tools your team
            already use. It notices what the calendar can't. It nudges, never lectures.
            And it makes itself the most trusted voice in the room.
          </motion.p>

          <motion.div variants={fade} transition={{ duration: 0.9, delay: 0.25 }} className="mt-10 flex items-center justify-center gap-3">
            <a
              href="#early-access"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--ink)] text-[var(--bone)] text-[15px] font-medium hover:bg-[#2a2722] transition-colors"
              data-testid="button-hero-cta"
            >
              Request early access
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#signals"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[var(--ink-soft)] text-[15px] font-medium hover:text-[var(--ink)] transition-colors"
              data-testid="button-hero-explore"
            >
              See how it works
            </a>
          </motion.div>
        </motion.div>

        {/* Device tableau */}
        <div className="mt-10 md:mt-16">
          <DeviceTableau
            macSignal={macCurrent}
            phoneSignal={phoneCurrent}
            watchSignal={watchCurrent}
          />
        </div>

        {/* Signal pill row underneath */}
        <div className="mt-10 md:mt-16 flex items-center justify-center gap-2 text-[12px] text-[var(--ink-mute)] flex-wrap">
          <span className="opacity-70">Eli is currently showing</span>
          <span className="font-medium text-[var(--ink)]">{current.label.toLowerCase()}</span>
          <span className="opacity-70">on your</span>
          <span className="font-medium text-[var(--ink)]">
            {current.surface === "mac" ? "Mac" : current.surface === "iphone" ? "iPhone" : "Apple Watch"}
          </span>
        </div>
      </Section>

      {/* THE COST */}
      <Section className="py-20 md:py-28 border-t border-[var(--hairline)]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start"
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.8 }} className="md:col-span-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sage)]">
              The cost of late
            </div>
            <SerifH className="mt-4">
              By the time the signal reaches the dashboard, the damage is done.
            </SerifH>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.8 }} className="md:col-span-7 space-y-10">
            <p className="text-[17px] leading-relaxed text-[var(--ink-soft)] max-w-[560px]">
              Burnout, regrettable departures, and psychosocial harm rarely arrive
              suddenly. They drift in over weeks — softer warmth, longer hours, a
              firmer tone, a dropped 1:1. Most tools wait until the quarterly review
              to surface the pattern. Eli notices it on Tuesday, and offers a small
              action on Wednesday.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <CostStat value="6 weeks" label="The typical drift before a manager notices a pattern" />
              <CostStat value="0.5–2.0×" label="Replacement cost as a multiple of the lost team member's salary" />
              <CostStat value="↑ 2026" label="Australia's psychosocial-safety crisis: new laws in every state, +70% claim blow-outs" />
            </div>
          </motion.div>
        </motion.div>
      </Section>

      {/* SIGNALS — interactive */}
      <Section className="py-20 md:py-28 bg-[var(--cream)]/60 border-t border-[var(--hairline)]" >
        <div id="signals" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="text-center max-w-[760px] mx-auto"
        >
          <motion.div variants={fade} transition={{ duration: 0.7 }} className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sage)]">
            Six small signals
          </motion.div>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="font-eli-serif mt-4 leading-[1.05] tracking-[-0.02em] text-[var(--ink)]"
            style={{ fontSize: "clamp(2rem, 4.4vw, 3.75rem)" }}
          >
            What Eli notices.
          </motion.h2>
          <motion.p variants={fadeUp} transition={{ duration: 0.8 }} className="mt-5 text-[17px] leading-relaxed text-[var(--ink-soft)] max-w-[600px] mx-auto">
            Each signal appears in the right place, at the right moment, and is
            always dismissible. Choose one to see it on the device above.
          </motion.p>
        </motion.div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
          <div className="md:col-span-5 space-y-2">
            {signals.map((s) => {
              const active = s.id === activeSignal;
              return (
                <button
                  key={s.id}
                  onClick={() => pickSignal(s.id)}
                  onMouseEnter={() => pickSignal(s.id)}
                  className={`w-full text-left p-5 md:p-6 rounded-[14px] border transition-all duration-300 ${
                    active
                      ? "bg-[var(--paper)] border-[var(--ink)]/15 shadow-[0_8px_24px_-12px_rgba(31,29,26,0.18)]"
                      : "bg-transparent border-transparent hover:bg-[var(--paper)]/60"
                  }`}
                  data-testid={`button-signal-${s.id}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div
                        className={`text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                          active ? "text-[var(--sage)]" : "text-[var(--ink-mute)]"
                        }`}
                      >
                        {s.label}
                      </div>
                      <div className="font-eli-serif text-[20px] md:text-[22px] leading-tight text-[var(--ink)] mt-1">
                        {s.short}
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-all ${
                        active ? "text-[var(--ink)] translate-x-0" : "text-[var(--ink-mute)] -translate-x-1 opacity-50"
                      }`}
                    />
                  </div>
                  <AnimatePresence>
                    {active && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 text-[14px] leading-relaxed text-[var(--ink-soft)]">
                          {s.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Sample card on the right side */}
          <div className="md:col-span-7 md:sticky md:top-28">
            <SignalCard signal={current} />
          </div>
        </div>
      </Section>

      {/* BAROMETER */}
      <Section className="py-20 md:py-28 border-t border-[var(--hairline)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="md:col-span-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sage)]">
              The barometer
            </div>
            <SerifH className="mt-4">A quiet check, always within reach.</SerifH>
            <p className="mt-6 text-[17px] leading-relaxed text-[var(--ink-soft)] max-w-[520px]">
              From the menu bar, four states at a glance — steady, stretched, frayed,
              recovering — across wellbeing, load and focus. One click expands the
              full Eli panel. Always visible, never loud.
            </p>
          </div>
          <div className="md:col-span-7">
            <BarometerLoop />
          </div>
        </div>
      </Section>

      {/* WATCH + HEALTH */}
      <Section className="py-20 md:py-28 bg-[var(--cream)]/60 border-t border-[var(--hairline)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="md:col-span-5 md:order-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sage)]">
              On the wrist
            </div>
            <SerifH className="mt-4">A private bridge between how you feel and how you work.</SerifH>
            <p className="mt-6 text-[17px] leading-relaxed text-[var(--ink-soft)]">
              When HRV dips, Eli quietly proposes a lighter calendar tomorrow. When
              sleep is short two nights in a row, it suggests a slower morning — and
              drafts no emails after 8pm.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-[var(--ink-soft)]">
              Health data never leaves the device unencrypted. Patterns — not
              readings — are all Eli ever reflects back.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <WatchPrompt icon={Wind} label="Breath" />
              <WatchPrompt icon={Footprints} label="Walk" />
              <WatchPrompt icon={Heart} label="Reset" />
            </div>
          </div>

          <div className="md:col-span-7 md:order-1">
            <WatchHero />
          </div>
        </div>
      </Section>

      {/* ASK ELI — conversational, on call */}
      <Section className="py-20 md:py-28 border-t border-[var(--hairline)]">
        <div className="text-center max-w-[760px] mx-auto mb-12">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sage)]">
            Ask anything
          </div>
          <SerifH className="mt-4">A second opinion, in your own words.</SerifH>
          <p className="mt-6 text-[17px] leading-relaxed text-[var(--ink-soft)]">
            Eli isn't only listening — it's available. Ask the small things you'd
            ask a thoughtful colleague, and Eli answers from what it knows about
            your day, your calendar and your team.
          </p>
        </div>

        <div className="max-w-[720px] mx-auto">
          <AskBar />

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {askPrompts.map((p, idx) => (
              <button
                key={p}
                type="button"
                className="group text-left rounded-[14px] bg-[var(--paper)] border border-[var(--hairline)] px-5 py-4 text-[15px] leading-snug text-[var(--ink-soft)] hover:bg-white hover:border-[var(--ink)]/15 transition-colors"
                data-testid={`chip-ask-${idx}`}
              >
                <span className="text-[var(--sage)] mr-2" aria-hidden>
                  ›
                </span>
                {p}
              </button>
            ))}
          </div>

          <p
            className="mt-12 text-center font-eli-serif italic text-[var(--ink-soft)] max-w-[640px] mx-auto leading-snug"
            style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)" }}
          >
            Eli is with you every step — supporting and anticipating ways to
            improve your day, your wellbeing and your work.
          </p>
        </div>
      </Section>

      {/* WITHOUT JUDGMENT — quiet, soothing photograph */}
      <Section className="py-20 md:py-28 border-t border-[var(--hairline)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="md:col-span-7">
            <motion.figure
              initial={{ opacity: 0, y: reduced ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-[20px] overflow-hidden shadow-[0_30px_80px_-30px_rgba(60,40,20,0.22)] ring-1 ring-black/5"
            >
              <img
                src={quietCuriosityImg}
                alt="A young person rests her chin on her arms, gaze patient and unhurried"
                className="block w-full h-auto select-none"
                style={{ filter: "brightness(0.96) saturate(0.9) contrast(0.96)" }}
                draggable={false}
              />
              {/* Warm cream wash to settle the photograph into the page palette */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(247,242,232,0.22), rgba(247,242,232,0.34))",
                }}
              />
              {/* Subtle vignette so the eyes draw focus without hardening the frame */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(40,30,20,0.16) 100%)",
                }}
              />
            </motion.figure>
          </div>

          <div className="md:col-span-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sage)]">
              Without judgment
            </div>
            <SerifH className="mt-4">A patient, curious eye.</SerifH>
            <p className="mt-6 text-[17px] leading-relaxed text-[var(--ink-soft)] max-w-[480px]">
              Eli watches the way a thoughtful friend does — noticing what has
              shifted, holding it gently, and only ever offering what helps.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-[var(--ink-soft)] max-w-[480px]">
              No scoring. No verdicts. Just a calm reflection back to you, when
              you're ready to look.
            </p>
          </div>
        </div>
      </Section>

      {/* PRIVACY */}
      <Section className="py-20 md:py-28 border-t border-[var(--hairline)]">
        <div className="text-center max-w-[760px] mx-auto mb-14">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sage)]">
            Three principles
          </div>
          <SerifH className="mt-4">Trust is the product.</SerifH>
          <p className="mt-6 text-[17px] leading-relaxed text-[var(--ink-soft)]">
            Eli is built so individuals can trust it, and so leaders can stand behind
            it. These aren't policies — they're how it's designed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <PrincipleCard
            icon={Heart}
            title="For you, to you."
            body="Individual signals never leave the individual. Managers and admins see only aggregated, anonymised team-health indicators. There is no employee dashboard for a manager. Ever."
          />
          <PrincipleCard
            icon={EyeOff}
            title="Patterns, not transcripts."
            body="Eli reads language to understand tone and shape. It does not store message content. What persists is the pattern, not the text. There is no surveillance archive to subpoena, leak, or weaponise."
          />
          <PrincipleCard
            icon={ShieldCheck}
            title="Always optional, always quiet."
            body="Every signal is user-toggleable. Every nudge can be dismissed, deferred or silenced. Quiet hours, heads-down mode and 'no Eli today' are first-class options. A good colleague knows when to stay out of the way."
          />
        </div>
      </Section>

      {/* FOR LEADERS */}
      <Section className="py-20 md:py-28 bg-[var(--ink)] text-[var(--bone)] border-t border-[var(--hairline)] -mx-6 md:-mx-10 lg:-mx-14 px-6 md:px-10 lg:px-14">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
            <div className="md:col-span-5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sage-soft)]">
                For directors and leaders
              </div>
              <h2
                className="font-eli-serif mt-4 leading-[1.05] tracking-[-0.02em]"
                style={{ fontSize: "clamp(2rem, 4.4vw, 3.75rem)" }}
              >
                The quiet work pays back, loudly.
              </h2>
            </div>
            <div className="md:col-span-7 space-y-8">
              <p
                className="font-eli-serif italic leading-snug text-[var(--bone)]/95"
                style={{ fontSize: "clamp(1.25rem, 2vw, 1.75rem)" }}
              >
                "Performance reviews tell you what already happened. Eli helps your
                people course-correct while it still matters."
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                <LeaderPoint title="Less burnout, less attrition." body="Drift is surfaced at week one, not at the next review — when it's still cheap to fix." />
                <LeaderPoint title="A defensible psychosocial posture." body="Aligned to ISO 45003 and the 2024 PSH codes. Patterns the regulator will recognise; data they will respect." />
                <LeaderPoint title="Healthier teams, better work." body="Calmer messages, fewer dropped commitments, more recovery — the things that produce real performance." />
                <LeaderPoint title="Adopted because it's wanted." body="Eli is a benefit, not a surveillance tool. People keep it on because it helps them, not because they have to." />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* EARLY ACCESS */}
      <Section className="py-20 md:py-28 border-t border-[var(--hairline)]">
        <div id="early-access" />
        <EarlyAccessForm />
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-[var(--hairline)] py-10 md:py-12">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-14 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-[var(--ink-mute)]">
          <div className="flex items-center gap-3">
            <span className="font-eli-serif italic text-[20px] text-[var(--ink)]">eli</span>
            <span className="opacity-60">A companion intelligence for Everperform · © 2026</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#early-access" className="hover:text-[var(--ink)] transition-colors">Request early access</a>
            <a href="https://www.everperform.com" className="hover:text-[var(--ink)] transition-colors">Everperform</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Sub-components
 * ------------------------------------------------------------------------- */

function TopBar() {
  return (
    <div className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[var(--bone)]/85 border-b border-[var(--hairline)]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-14 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[var(--sage-soft)] to-[var(--sage)] flex items-center justify-center text-white font-eli-serif italic text-[14px]">
            e
          </span>
          <span className="font-eli-serif italic text-[20px] text-[var(--ink)]">eli</span>
          <span className="hidden sm:inline text-[12px] text-[var(--ink-mute)] ml-1">
            for Everperform
          </span>
        </div>
        <a
          href="#early-access"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--ink)] text-[var(--bone)] text-[13px] font-medium hover:bg-[#2a2722] transition-colors"
          data-testid="button-topbar-cta"
        >
          Request early access
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

function CostStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div
        className="font-eli-serif text-[var(--ink)] tracking-[-0.02em] leading-none"
        style={{ fontSize: "clamp(2rem, 3.6vw, 2.75rem)" }}
      >
        {value}
      </div>
      <div className="mt-3 text-[13px] leading-relaxed text-[var(--ink-soft)] max-w-[200px]">
        {label}
      </div>
    </div>
  );
}

function SignalCard({ signal }: { signal: Signal }) {
  const surfaceMeta: Record<Surface, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
    mac: { label: "On the Mac", icon: Mail },
    iphone: { label: "On the iPhone", icon: Bell },
    watch: { label: "On the Apple Watch", icon: Heart },
  };
  const meta = surfaceMeta[signal.surface];
  const Icon = meta.icon;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={signal.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[20px] bg-[var(--paper)] border border-[var(--hairline)] p-7 md:p-9 shadow-[0_20px_60px_-30px_rgba(31,29,26,0.25)]"
      >
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--sage)]">
          <Icon className="h-3.5 w-3.5" />
          {meta.label}
        </div>
        <div
          className="mt-4 font-eli-serif leading-tight text-[var(--ink)]"
          style={{ fontSize: "clamp(1.5rem, 2.4vw, 2.1rem)" }}
        >
          {signal.short}
        </div>

        <div
          className="mt-7 rounded-[14px] border border-dashed px-5 py-5"
          style={{ borderColor: "var(--sage-soft)", background: "var(--sage-bg)" }}
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 w-7 h-7 shrink-0 rounded-full bg-gradient-to-br from-[var(--sage-soft)] to-[var(--sage)] text-white flex items-center justify-center font-eli-serif italic text-[14px]">
              e
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--sage)]">
                {signal.nudge.eyebrow}
              </div>
              <p className="mt-1.5 font-eli-serif italic text-[17px] leading-snug text-[#3a4a33]">
                "{signal.nudge.body}"
              </p>
              <div className="mt-4 flex items-center gap-3 text-[12px] font-medium text-[#3a4a33]/70">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/60 border border-[var(--sage-soft)]/40">
                  <Check className="h-3 w-3" /> Accept
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/40 border border-transparent">
                  Snooze
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/40 border border-transparent">
                  Dismiss
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function BarometerLoop() {
  const states: Array<{ id: "steady" | "stretched" | "frayed" | "recovering"; label: string; color: string; bg: string; copy: string }> = [
    { id: "steady", label: "Steady", color: "#7d9a72", bg: "#eef2ea", copy: "Within your usual range. Nothing to do." },
    { id: "stretched", label: "Stretched", color: "#c08a6a", bg: "#fbf3e8", copy: "Sustained load. A break would help." },
    { id: "frayed", label: "Frayed", color: "#a55b3d", bg: "#f4e4dc", copy: "Multiple signals at once. Slow it down." },
    { id: "recovering", label: "Recovering", color: "#7d8b86", bg: "#eef0ee", copy: "Coming back. Protect the next two days." },
  ];
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((v) => (v + 1) % states.length), 2400);
    return () => clearInterval(t);
  }, [reduced, states.length]);
  const cur = states[i];

  return (
    <div className="rounded-[20px] bg-[var(--paper)] border border-[var(--hairline)] p-7 md:p-10 shadow-[0_20px_60px_-30px_rgba(31,29,26,0.2)]">
      <div className="flex items-center gap-3 text-[12px] text-[var(--ink-mute)]">
        <span className="opacity-70">macOS menu bar · 4:42 PM</span>
        <span className="eli-hairline flex-1 h-px" />
      </div>

      <div className="mt-6 flex items-center gap-3">
        <motion.div
          key={cur.id}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-12 h-12 rounded-full flex items-center justify-center"
          style={{ background: cur.bg }}
        >
          <motion.span
            animate={reduced ? undefined : { scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={reduced ? undefined : { duration: 2.6, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full"
            style={{ background: cur.color, opacity: 0.3 }}
          />
          <span className="relative w-3 h-3 rounded-full" style={{ background: cur.color }} />
        </motion.div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: cur.color }}>
            eli
          </div>
          <div className="font-eli-serif text-[28px] leading-none text-[var(--ink)]">{cur.label}</div>
        </div>
      </div>

      <p className="mt-5 font-eli-serif italic text-[18px] leading-snug text-[var(--ink-soft)] max-w-[460px]">
        "{cur.copy}"
      </p>

      <div className="mt-8 grid grid-cols-3 gap-4">
        {[
          { label: "Wellbeing", state: cur.id === "frayed" ? "stretched" : "steady" },
          { label: "Load", state: cur.id },
          { label: "Focus", state: cur.id === "recovering" ? "recovering" : "steady" },
        ].map((d) => {
          const meta = states.find((s) => s.id === d.state)!;
          return (
            <div key={d.label} className="rounded-[12px] border border-[var(--hairline)] p-4">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: meta.color }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: meta.color }} />
                {d.label}
              </div>
              <div className="mt-2 text-[15px] font-medium capitalize text-[var(--ink)]">{meta.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WatchHero() {
  return (
    <div className="relative">
      <div
        className="absolute -inset-10 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(168,184,156,0.35), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-[420px]">
        <div className="relative w-full aspect-square">
          <img
            src={watchImg}
            alt="Apple Watch resting on a soft cream surface, showing an Eli reset prompt"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none drop-shadow-[0_30px_60px_rgba(0,0,0,0.18)]"
            draggable={false}
          />
          <div
            className="absolute"
            style={{
              top: "30%",
              bottom: "27%",
              left: "29%",
              right: "29%",
              borderRadius: "16%",
              overflow: "hidden",
            }}
          >
            <WatchScreen signal={signals.find((s) => s.id === "barometer")!} />
          </div>
        </div>

        {/* Today at a glance card */}
        <div className="relative mt-6 rounded-[16px] bg-[var(--paper)] border border-[var(--hairline)] p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--sage)]">
            Today, at a glance
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 text-[13px]">
            <HealthRow label="Sleep" value="6h 12m" delta="−43m" tone="warn" />
            <HealthRow label="HRV" value="42 ms" delta="below baseline" tone="warn" />
            <HealthRow label="Movement" value="3,840" delta="on track" tone="ok" />
            <HealthRow label="Resting HR" value="64 bpm" delta="steady" tone="ok" />
          </div>
        </div>
      </div>
    </div>
  );
}

function HealthRow({ label, value, delta, tone }: { label: string; value: string; delta: string; tone: "ok" | "warn" }) {
  const accent = tone === "ok" ? "var(--sage)" : "var(--clay)";
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-[var(--hairline)] pb-2.5">
      <span className="text-[var(--ink-mute)] text-[12px]">{label}</span>
      <span className="flex items-baseline gap-2">
        <span className="font-eli-serif text-[16px] text-[var(--ink)] tabular-nums">{value}</span>
        <span className="text-[11px]" style={{ color: accent }}>{delta}</span>
      </span>
    </div>
  );
}

function WatchPrompt({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <div className="rounded-[12px] border border-[var(--hairline)] p-4 text-center bg-[var(--paper)]">
      <Icon className="h-4 w-4 mx-auto text-[var(--sage)]" />
      <div className="mt-2 text-[12px] font-medium text-[var(--ink)]">{label}</div>
    </div>
  );
}

function PrincipleCard({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[20px] bg-[var(--paper)] border border-[var(--hairline)] p-7 md:p-8"
    >
      <div className="w-10 h-10 rounded-full bg-[var(--sage-bg)] border border-[var(--sage-soft)]/40 flex items-center justify-center">
        <Icon className="h-4 w-4 text-[var(--sage)]" />
      </div>
      <h3 className="mt-5 font-eli-serif text-[24px] leading-tight text-[var(--ink)]">{title}</h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--ink-soft)]">{body}</p>
    </motion.div>
  );
}

function LeaderPoint({ title, body }: { title: string; body: string }) {
  return (
    <div className="border-l border-[var(--bone)]/20 pl-5">
      <div className="text-[15px] font-semibold text-[var(--bone)]">{title}</div>
      <div className="mt-1.5 text-[14px] leading-relaxed text-[var(--bone)]/70">{body}</div>
    </div>
  );
}

function EarlyAccessForm() {
  const form = useForm<LeadValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: { name: "", email: "", company: "" },
  });
  const [done, setDone] = useState(false);

  const mutation = useMutation({
    mutationFn: async (values: LeadValues) => {
      const res = await apiRequest("POST", "/api/eli-waitlist", values);
      return res.json();
    },
    onSuccess: () => {
      setDone(true);
      form.reset();
    },
  });

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-[640px] mx-auto"
      >
        <div className="w-12 h-12 rounded-full bg-[var(--sage-bg)] border border-[var(--sage-soft)] mx-auto flex items-center justify-center">
          <Check className="h-5 w-5 text-[var(--sage)]" />
        </div>
        <SerifH className="mt-6">Thank you. We'll be in touch.</SerifH>
        <p className="mt-5 text-[16px] leading-relaxed text-[var(--ink-soft)]">
          We'll reach out personally with the next steps for your team. In the
          meantime, look after yourself.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
      <div className="md:col-span-5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sage)]">
          Early access
        </div>
        <SerifH className="mt-4">Bring Eli to your team.</SerifH>
        <p className="mt-6 text-[17px] leading-relaxed text-[var(--ink-soft)] max-w-[460px]">
          A small number of forward-thinking organisations are joining the closed
          pilot. We'd love to know if your team should be one of them.
        </p>
      </div>

      <form
        onSubmit={form.handleSubmit((v) => mutation.mutate(v))}
        className="md:col-span-7 rounded-[20px] bg-[var(--paper)] border border-[var(--hairline)] p-7 md:p-9 space-y-5 shadow-[0_20px_60px_-30px_rgba(31,29,26,0.18)]"
        data-testid="form-early-access"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            label="Your name"
            error={form.formState.errors.name?.message}
            input={
              <input
                {...form.register("name")}
                className="eli-input"
                placeholder="Alex Morgan"
                data-testid="input-name"
                autoComplete="name"
              />
            }
          />
          <Field
            label="Work email"
            error={form.formState.errors.email?.message}
            input={
              <input
                {...form.register("email")}
                className="eli-input"
                placeholder="alex@yourcompany.com"
                data-testid="input-email"
                autoComplete="email"
                type="email"
              />
            }
          />
        </div>

        <Field
          label="Company"
          optional
          error={form.formState.errors.company?.message}
          input={
            <input
              {...form.register("company")}
              className="eli-input"
              placeholder="Where you work"
              data-testid="input-company"
              autoComplete="organization"
            />
          }
        />

        {mutation.isError && (
          <div className="text-[13px] text-[#a55b3d]">
            Something didn't go through. Please try again.
          </div>
        )}

        <div className="flex items-center justify-between gap-4 pt-2">
          <p className="text-[12px] text-[var(--ink-mute)] max-w-[300px]">
            We'll only contact you about Eli. No mailing lists, no surprises.
          </p>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--ink)] text-[var(--bone)] text-[14px] font-medium hover:bg-[#2a2722] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            data-testid="button-submit-early-access"
          >
            {mutation.isPending ? "Sending…" : (
              <>
                Request access
                <Send className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>

        <style jsx>{`
          .eli-input {
            width: 100%;
            background: transparent;
            border: 0;
            border-bottom: 1px solid var(--hairline);
            padding: 10px 0;
            font-size: 15px;
            color: var(--ink);
            outline: none;
            transition: border-color 0.2s ease;
            font-family: inherit;
          }
          .eli-input::placeholder {
            color: var(--ink-mute);
            opacity: 0.6;
          }
          .eli-input:focus {
            border-bottom-color: var(--ink);
          }
        `}</style>
      </form>
    </div>
  );
}

function Field({
  label,
  input,
  error,
  optional,
}: {
  label: string;
  input: React.ReactNode;
  error?: string;
  optional?: boolean;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between mb-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-mute)]">
          {label}
        </span>
        {optional && (
          <span className="text-[10px] text-[var(--ink-mute)] opacity-70">optional</span>
        )}
      </div>
      {input}
      {error && (
        <div className="mt-1 text-[12px] text-[#a55b3d]">{error}</div>
      )}
    </label>
  );
}
