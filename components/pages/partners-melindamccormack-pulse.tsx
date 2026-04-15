"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
const logoIcon = "/assets/image_1770743595788.png";
const pulseLogo = "/assets/Melinda_McCormack_-_Pulse_Logo_1776250068374.png";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.09 } },
};

const steps = [
  {
    num: "1",
    ep: false,
    title: "Discover",
    desc: "Deep-dive into your organisation's leadership landscape — understanding culture, communication patterns, and the gaps between leaders and their people.",
    tag: null,
  },
  {
    num: "2",
    ep: true,
    title: "Assess",
    desc: "Validated diagnostic covering wellbeing, engagement, and psychosocial safety — giving leaders a clear, data-driven picture of how connected their people really are.",
    tag: "Everperform Survey",
  },
  {
    num: "3",
    ep: true,
    title: "Prioritise",
    desc: "AI-assisted analysis identifies highest-impact areas — focusing leadership effort where it will make the biggest difference to connection and trust.",
    tag: "AI Analysis",
  },
  {
    num: "4",
    ep: false,
    title: "Coach",
    desc: "One-on-one and group coaching for leaders — building the confidence and skills to have meaningful conversations and take action that resonates with their people.",
    tag: null,
  },
  {
    num: "5",
    ep: true,
    title: "Monitor",
    desc: "Continuous listening via pulse surveys and live dashboards — tracking whether leadership actions are translating into stronger connection and improved wellbeing.",
    tag: "Live Dashboards",
  },
  {
    num: "6",
    ep: false,
    title: "Sustain",
    desc: "Embed new leadership habits and accountability structures so that people connection becomes part of how the organisation operates — not a one-off initiative.",
    tag: null,
  },
];

const outcomeTiles = [
  { num: "↑", color: "text-indigo-600", label: "Leader Confidence", desc: "Leaders who understand their people make bolder, more informed decisions that build trust." },
  { num: "↑", color: "text-rose-500", label: "Team Connection", desc: "Stronger relationships between leaders and teams drive collaboration, loyalty, and shared purpose." },
  { num: "↓", color: "text-amber-500", label: "Disengagement", desc: "When people feel heard and valued, disengagement drops — reducing the hidden cost of disconnection." },
  { num: "↑", color: "text-emerald-500", label: "Culture Strength", desc: "Organisations where leaders actively connect with their people build resilient, high-performing cultures." },
];

export default function PartnersMelindaMcCormackPulse() {
  const prefersReducedMotion = useReducedMotion();
  const [engineTab, setEngineTab] = useState<"assessment" | "platform">("assessment");
  const [consultForm, setConsultForm] = useState({
    firstName: "",
    lastName: "",
    organisation: "",
    role: "",
    email: "",
    focusArea: "",
    message: "",
  });
  const [consultSubmitting, setConsultSubmitting] = useState(false);
  const [consultSubmitted, setConsultSubmitted] = useState(false);
  const [consultError, setConsultError] = useState("");

  const consultFormValid =
    consultForm.firstName.trim() !== "" &&
    consultForm.lastName.trim() !== "" &&
    consultForm.organisation.trim() !== "" &&
    consultForm.role.trim() !== "" &&
    consultForm.email.trim() !== "" &&
    consultForm.email.includes("@") &&
    consultForm.focusArea !== "";

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultFormValid || consultSubmitting) return;
    setConsultSubmitting(true);
    setConsultError("");
    try {
      const res = await fetch("/api/consultation-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...consultForm, source: "Melinda McCormack Pulse Partner Page" }),
      });
      const data = await res.json();
      if (data.success) {
        setConsultSubmitted(true);
      } else {
        setConsultError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setConsultError("Network error. Please try again.");
    } finally {
      setConsultSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 h-[68px] flex items-center justify-between px-8 md:px-16">
        <div className="flex items-center gap-6">
          <a href="/" className="flex items-center gap-2.5 no-underline">
            <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
            <span className="text-[13px] font-bold tracking-[0.15em] uppercase text-gray-900">Everperform</span>
          </a>
          <div className="w-px h-6 bg-gray-200" />
          <div className="bg-white rounded-lg px-2 py-1">
            <img src={pulseLogo} alt="Pulse by Melinda McCormack" className="h-8 object-contain" />
          </div>
          <div className="hidden md:block w-px h-6 bg-gray-200" />
          <span className="hidden md:block text-xs font-semibold text-gray-500 tracking-tight">
            Partner page for <span className="text-gray-900">Melinda McCormack — Pulse</span>
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#program" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Our Approach</a>
          <a href="#engine" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Intelligence Engine</a>
          <a href="#proof" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Proof of Impact</a>
          <a href="#contact" className="bg-indigo-700 text-white px-6 py-2.5 rounded-full text-[14px] font-semibold no-underline hover:bg-indigo-900 transition-colors whitespace-nowrap" data-testid="button-header-cta">Book a Consultation</a>
        </nav>
      </header>

      <section className="relative bg-white overflow-hidden px-8 md:px-16 py-20">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.07)_0%,rgba(67,56,202,0.03)_50%,transparent_75%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-indigo-700 mb-5">
              Leadership-Led People Connection
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl xl:text-[58px] font-extrabold text-gray-950 leading-[1.06] tracking-[-0.04em] mb-6">
              Connect your people.<br />Transform your<br />organisation.
            </motion.h1>
            <motion.p variants={fadeUp} className="text-[17px] text-gray-500 leading-[1.75] max-w-xl mb-10">
              Melinda McCormack's Pulse program helps leaders confidently implement actions that better connect their people — building trust, transparency, and lasting cultural transformation. Powered by real-time intelligence from Everperform.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <a href="#contact" className="bg-indigo-700 text-white px-7 py-3.5 rounded-full text-sm font-semibold no-underline hover:bg-indigo-900 transition-colors" data-testid="button-hero-cta">
                Book a Discovery Consultation
              </a>
              <a href="#program" className="border border-gray-200 text-gray-900 px-6 py-3.5 rounded-full text-sm font-medium no-underline hover:border-indigo-600 hover:text-indigo-700 transition-colors" data-testid="link-hero-approach">
                See Our Approach →
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex flex-col gap-4"
          >
            <div className="w-full bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-200/60 rounded-2xl p-12 flex items-center justify-center min-h-[280px]">
              <img
                src={pulseLogo}
                alt="Pulse — helping leaders connect with their people"
                className="max-h-56 object-contain"
                data-testid="img-pulse-hero-logo"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { val: "Trust", label: "Build transparency and psychological safety", bg: "bg-indigo-50 border-indigo-200/60", valColor: "text-indigo-600" },
                { val: "Coach", label: "Leadership advisory and capability building", bg: "bg-rose-50 border-rose-200/60", valColor: "text-rose-500" },
                { val: "Data", label: "Real-time people intelligence insights", bg: "bg-amber-50 border-amber-200/60", valColor: "text-amber-600" },
                { val: "AI", label: "Everperform intelligence engine analysis", bg: "bg-emerald-50 border-emerald-200/60", valColor: "text-emerald-500" },
              ].map((card) => (
                <motion.div
                  key={card.val}
                  className={`${card.bg} border rounded-2xl p-5 flex flex-col gap-1.5 cursor-default`}
                  whileHover={{ scale: 1.05, y: -4, boxShadow: "0 8px 30px rgba(0,0,0,0.08)" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  data-testid={`card-hero-stat-${card.val}`}
                >
                  <motion.div
                    className={`text-[32px] font-extrabold leading-none tracking-[-0.04em] ${card.valColor}`}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3, type: "spring", stiffness: 200 }}
                  >
                    {card.val}
                  </motion.div>
                  <div className="text-xs font-medium text-gray-500 leading-snug">{card.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="bg-gray-50 border-y border-gray-200 px-8 md:px-16">
        <div className="max-w-6xl mx-auto flex flex-wrap">
          {[
            { icon: "💡", bg: "bg-indigo-50", text: "Leadership advisory & coaching" },
            { icon: "💓", bg: "bg-rose-50", text: "Wellbeing-led performance methodology" },
            { icon: "📊", bg: "bg-amber-50", text: "Real-time AI-driven people insights" },
            { icon: "🤝", bg: "bg-emerald-50", text: "Trust, transparency & connection" },
            { icon: "🔄", bg: "bg-indigo-50", text: "Sustained cultural transformation" },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="flex flex-1 min-w-[200px] items-center gap-3 py-5 px-6 border-r border-gray-200 last:border-r-0 text-[13px] font-medium text-gray-700 cursor-default"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ backgroundColor: "rgba(99,102,241,0.04)" }}
            >
              <motion.div
                className={`${item.bg} w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0`}
                whileHover={{ scale: 1.2, rotate: [0, -8, 8, 0] }}
                transition={{ type: "spring", stiffness: 300, damping: 12 }}
              >
                {item.icon}
              </motion.div>
              {item.text}
            </motion.div>
          ))}
        </div>
      </div>

      <section className="bg-white px-8 md:px-16 py-20" data-testid="section-melinda-bio">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeUp} className="relative group">
                <motion.div
                  className="rounded-2xl overflow-hidden shadow-xl border border-gray-100"
                  whileHover={{ scale: 1.02, boxShadow: "0 20px 50px rgba(0,0,0,0.12)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <img
                    src="/assets/Melinda_McCormack_-_Profile_Pic_1776251276369.png"
                    alt="Melinda McCormack"
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                    data-testid="img-melinda-profile"
                  />
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -right-4 w-28 rounded-xl overflow-hidden shadow-lg border-2 border-white"
                  animate={prefersReducedMotion ? {} : { y: [0, -6, 0] }}
                  transition={prefersReducedMotion ? {} : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.1, rotate: 3 }}
                >
                  <img
                    src="/assets/Pulse_-_Empathy_is_your_edge_-_Melinda_McCormack_1776251276369.jpg"
                    alt="PULSE: Empathy is Your Edge by Melinda McCormack"
                    className="w-full h-auto"
                    data-testid="img-pulse-book"
                  />
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-rose-500 mb-3">
                About Melinda
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                Leadership Futurist &<br />Empathy Strategist
              </motion.h2>
              <motion.p variants={fadeUp} className="text-[15px] text-gray-600 leading-relaxed mb-4">
                Melinda McCormack is the founder of Impact with Empathy, a sought-after speaker, and author of <em>PULSE: Empathy is Your Edge</em>. With executive education from Stanford University and experience leading major transformation programs, she helps executives and boards build empathy as a competitive advantage.
              </motion.p>
              <motion.p variants={fadeUp} className="text-[15px] text-gray-600 leading-relaxed mb-6">
                Her PULSE framework — Purpose, Unlocking Emotions, Learning, Shifting, and Embracing — integrates neuroscience, emotional agility, and change management into a daily leadership rhythm. In one transformation she led, psychological safety scores increased by more than 25 basis points in a single quarter.
              </motion.p>
              <motion.div variants={fadeUp} className="space-y-3 mb-6">
                <p className="text-xs font-semibold tracking-[0.08em] uppercase text-gray-400 mb-2">Publications & Appearances</p>
                {[
                  { icon: "📖", title: "PULSE: Empathy is Your Edge", sub: "Book — 5-Step Framework to Break Disconnection and Lead Lasting Change" },
                  { icon: "🎙️", title: "The Leadership Project with Mick Spiers", sub: "Podcast — Ep. 310: Empathy as Your Leadership Edge" },
                  { icon: "📰", title: "HR Leader Australia", sub: "Article — Why Human-First Leadership is Now a Strategic Imperative" },
                  { icon: "📰", title: "Managers & Leaders", sub: "Article — Beyond Stress and Burnout: Empathy as the Next Frontier of Wellbeing" },
                ].map((pub) => (
                  <motion.div
                    key={pub.title}
                    className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 cursor-default"
                    whileHover={{ x: 6, backgroundColor: "rgba(99,102,241,0.05)", borderColor: "rgba(99,102,241,0.2)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    <motion.span
                      className="text-lg mt-0.5 shrink-0"
                      whileHover={{ scale: 1.3 }}
                    >
                      {pub.icon}
                    </motion.span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{pub.title}</p>
                      <p className="text-xs text-gray-500">{pub.sub}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              <motion.div variants={fadeUp} className="flex items-center gap-3">
                <motion.div
                  className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-2 cursor-default"
                  whileHover={{ scale: 1.05, boxShadow: "0 4px 16px rgba(99,102,241,0.15)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <span className="text-xs font-semibold text-indigo-600">Senior Executive HR Think Tank Member</span>
                </motion.div>
                <motion.div
                  className="inline-flex items-center gap-2 bg-rose-50 border border-rose-100 rounded-full px-4 py-2 cursor-default"
                  whileHover={{ scale: 1.05, boxShadow: "0 4px 16px rgba(244,63,94,0.15)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <span className="text-xs font-semibold text-rose-500">Stanford Executive Education</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col">
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-indigo-700 mb-3 h-5 flex items-center">
                The Challenge
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">
                Leaders are losing connection with their people.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-sm text-gray-500 leading-[1.75] lg:min-h-[4em] mb-6">
                In complex organisations, the distance between leaders and their teams grows silently. Decisions are made without insight, conversations become transactional, and people disengage — not because they don't care, but because they don't feel seen.
              </motion.p>
              <motion.div
                variants={fadeUp}
                className="bg-indigo-50 border border-indigo-200/60 rounded-2xl p-7 mb-6 cursor-default"
                whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(99,102,241,0.1)" }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-indigo-700 mb-2.5">
                  The Cost of Disconnection
                </p>
                <p className="text-sm text-gray-700 leading-[1.75]">
                  Disconnected leaders drive disengagement, higher turnover, and lower team performance. When people don't trust that their leaders understand their experience, they withdraw — and the organisation loses its most valuable source of insight and innovation.
                </p>
              </motion.div>
              <motion.div
                variants={fadeUp}
                className="bg-rose-50 border border-rose-200/60 rounded-2xl p-7 cursor-default"
                whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(244,63,94,0.1)" }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-rose-600 mb-2.5">
                  The Pulse Philosophy
                </p>
                <p className="text-sm text-gray-700 leading-[1.75]">
                  Connection starts with leaders. When leaders have the confidence, data, and support to truly listen and act — trust follows, culture strengthens, and organisations transform from the inside out.
                </p>
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col">
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-indigo-700 mb-3 h-5 flex items-center">
                How Pulse + Everperform Work Together
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">
                Advisory meets intelligence.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-sm text-gray-500 leading-[1.75] lg:min-h-[4em] mb-6">
                Melinda brings deep leadership advisory expertise. Everperform provides the real-time data intelligence platform. Together, they give leaders both the <strong className="text-gray-900">insight</strong> and the <strong className="text-gray-900">confidence</strong> to act.
              </motion.p>
              <motion.div variants={stagger} className="grid grid-cols-1 gap-3 content-start">
                {[
                  { icon: "🎯", title: "Melinda's Advisory", desc: "Leadership coaching, stakeholder alignment, and cultural strategy — grounded in decades of experience with major organisations." },
                  { icon: "📊", title: "Everperform's Intelligence", desc: "Real-time wellbeing, engagement, and performance data — so leaders can see what's really happening across their teams." },
                  { icon: "🤝", title: "The Combined Impact", desc: "Leaders get personalised coaching backed by live data — meaning every conversation and action is informed, targeted, and measurable." },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    className="flex items-start gap-4 px-5 py-5 bg-gray-50 border border-gray-200 rounded-xl cursor-default"
                    whileHover={{ x: 6, borderColor: "rgba(99,102,241,0.4)", backgroundColor: "rgba(238,242,255,0.6)", boxShadow: "0 4px 20px rgba(99,102,241,0.08)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    data-testid={`card-combo-${item.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  >
                    <motion.span
                      className="text-xl shrink-0 mt-0.5"
                      whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {item.icon}
                    </motion.span>
                    <div>
                      <p className="text-sm font-bold text-gray-900 mb-1">{item.title}</p>
                      <p className="text-xs text-gray-500 leading-[1.65]">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="program" className="bg-white px-8 md:px-16 py-20" data-testid="section-pulse-journey">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-14 items-end">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-indigo-700 mb-3.5">
                Pulse Programme of Works
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1]">
                From Discovery to Sustained Connection
              </motion.h2>
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="text-sm text-gray-500 leading-[1.75]">
              A six-step leadership journey that combines Melinda's advisory expertise with Everperform's real-time intelligence — giving leaders clarity on where to focus and confidence that their actions are driving real connection. Steps marked <strong className="text-indigo-700">EP</strong> are powered by the Everperform Intelligence Engine.
            </motion.p>
          </div>

          <motion.div
            className="relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="hidden lg:block absolute top-[26px] left-[8%] right-[8%] h-[2px] bg-gray-200 z-0" />
            <motion.div
              className="hidden lg:block absolute top-[26px] left-[8%] right-[8%] h-[2px] z-[1] origin-left"
              style={{ background: "linear-gradient(to right, #4338CA, #6366F1, #EC4899, #F59E0B, #0EA5E9, #4338CA)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 relative z-10">
              {steps.map((step, i) => {
                const colors = [
                  { circle: "bg-indigo-700", owner: "bg-indigo-50 text-indigo-700", ownerLabel: "Melinda Led" },
                  { circle: "bg-violet-600", owner: "bg-violet-50 text-violet-700", ownerLabel: "Everperform Deployed" },
                  { circle: "bg-emerald-600", owner: "bg-emerald-50 text-emerald-700", ownerLabel: "Joint Analysis" },
                  { circle: "bg-rose-500", owner: "bg-rose-50 text-rose-600", ownerLabel: "Melinda Led" },
                  { circle: "bg-sky-500", owner: "bg-sky-50 text-sky-700", ownerLabel: "Everperform Monitors" },
                  { circle: "bg-indigo-800", owner: "bg-indigo-50 text-indigo-800", ownerLabel: "Sustained Change" },
                ][i];
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: i * 0.25 }}
                  >
                    <motion.div
                      className="flex flex-col items-center text-center h-full rounded-2xl p-3 -m-3 cursor-default"
                      whileHover={{ backgroundColor: "rgba(99,102,241,0.04)", scale: 1.04 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      data-testid={`card-step-${step.num}`}
                    >
                      <motion.div
                        className={`relative w-[52px] h-[52px] rounded-full ${colors.circle} text-white text-lg font-bold flex items-center justify-center mb-3 shadow-md shrink-0`}
                        initial={{ scale: 0.6, opacity: 0.3 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.4, delay: i * 0.25 + 0.2, type: "spring", stiffness: 300, damping: 15 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {step.ep && !prefersReducedMotion && (
                          <motion.div
                            className="absolute inset-0 rounded-full bg-indigo-400/40"
                            animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: i * 0.35 }}
                          />
                        )}
                        {step.num}
                        {step.ep && (
                          <span className="absolute -bottom-1.5 -right-1.5 bg-indigo-700 text-white text-[7px] font-bold tracking-wide px-1 py-0.5 rounded-sm leading-none">EP</span>
                        )}
                      </motion.div>
                      <span className={`text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full mb-2 shrink-0 ${colors.owner}`}>
                        {colors.ownerLabel}
                      </span>
                      <h3 className="text-sm font-bold text-gray-900 mb-1.5 shrink-0 min-h-[2.5em] flex items-center">{step.title}</h3>
                      <p className="text-[11px] text-gray-500 leading-[1.6] flex-1">{step.desc}</p>
                      {step.tag ? (
                        <span className="inline-block mt-3 text-[9px] font-bold tracking-[0.06em] uppercase text-indigo-700 bg-indigo-100 px-2 py-1 rounded shrink-0">
                          {step.tag}
                        </span>
                      ) : (
                        <span className="inline-block mt-3 h-[26px] shrink-0" />
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="engine" className="relative overflow-hidden px-8 md:px-16 py-24" style={{ background: "linear-gradient(135deg, #0f0a1e 0%, #1a0f3c 30%, #0d1a2e 70%, #050d14 100%)" }}>
        <div className="absolute -top-32 -right-32 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(99,102,241,0.28)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(16,185,129,0.18)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(236,72,153,0.12)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute top-20 left-[30%] w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(245,158,11,0.08)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-indigo-400 mb-3">
              The Everperform Intelligence Engine
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-[1.1] mb-4 max-w-2xl">
              One platform. Three outcomes that matter.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/70 leading-[1.8] max-w-2xl">
              Everperform transforms raw data into precise, prioritised intelligence — giving Melinda and her clients the insights to drive compliance, improve wellbeing, and lift performance across every engagement.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            {[
              {
                icon: "🛡️",
                pillar: "Compliance",
                stat: "17",
                statLabel: "Psychosocial hazard categories assessed",
                statColor: "text-emerald-400",
                pillBg: "bg-emerald-500/20 text-emerald-400",
                barColor: "bg-emerald-500",
                barPct: 100,
                bullets: [
                  "All 17 Comcare-defined hazard categories",
                  "Validated psychosocial safety instrument",
                  "Defensible evidence base for regulators",
                  "Documented remediation and control plans",
                ],
              },
              {
                icon: "💓",
                pillar: "Wellbeing",
                stat: "Live",
                statLabel: "Continuous listening and monitoring",
                statColor: "text-rose-400",
                pillBg: "bg-rose-500/20 text-rose-400",
                barColor: "bg-gradient-to-r from-rose-500 to-pink-500",
                barPct: 85,
                bullets: [
                  "Real-time wellbeing signal detection",
                  "Individual risk identification and support routing",
                  "Team-level trends and emerging concern alerts",
                  "Longitudinal tracking of intervention outcomes",
                ],
              },
              {
                icon: "📈",
                pillar: "Performance",
                stat: "360°",
                statLabel: "Full-spectrum people intelligence",
                statColor: "text-indigo-400",
                pillBg: "bg-indigo-500/20 text-indigo-400",
                barColor: "bg-indigo-500",
                barPct: 90,
                bullets: [
                  "Engagement and connection trend analysis",
                  "Leader effectiveness measurement",
                  "Manager-specific capability gap identification",
                  "Coaching tools for confident people conversations",
                ],
              },
            ].map((p, i) => (
              <motion.div
                key={p.pillar}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/[0.05] border border-white/10 rounded-2xl p-7 flex flex-col gap-5 backdrop-blur-sm cursor-default group hover:bg-white/[0.09]"
                whileHover={{ y: -8, scale: 1.02, borderColor: "rgba(255,255,255,0.25)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                data-testid={`card-pillar-${p.pillar.toLowerCase()}`}
              >
                <div className="flex items-center justify-between">
                  <motion.span
                    className={`text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full ${p.pillBg}`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {p.pillar}
                  </motion.span>
                  <motion.span
                    className="text-xl"
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {p.icon}
                  </motion.span>
                </div>
                <div>
                  <motion.div
                    className={`text-[42px] font-extrabold leading-none tracking-[-0.04em] mb-1 ${p.statColor}`}
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + i * 0.1, type: "spring", stiffness: 150 }}
                  >
                    {p.stat}
                  </motion.div>
                  <p className="text-xs text-white/50 font-medium">{p.statLabel}</p>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${p.barColor}`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 + i * 0.15 }}
                    style={{ transformOrigin: "left", width: `${p.barPct}%` }}
                  />
                </div>
                <ul className="flex flex-col gap-2">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[12px] text-white/65 leading-snug">
                      <span className={`mt-0.5 w-1.5 h-1.5 rounded-full shrink-0 ${p.barColor.startsWith("bg-gradient") ? "bg-rose-400" : p.barColor}`} />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-2 mb-8 bg-white/5 border border-white/10 rounded-full p-1 w-fit">
              {(["assessment", "platform"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setEngineTab(tab)}
                  className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    engineTab === tab ? "text-white" : "text-white/40 hover:text-white/70"
                  }`}
                  data-testid={`tab-${tab}`}
                >
                  {engineTab === tab && (
                    <motion.div layoutId="pulse-tab-pill" className="absolute inset-0 bg-indigo-600 rounded-full" style={{ zIndex: -1 }} transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />
                  )}
                  {tab === "assessment" ? "Assessment Toolkit" : "Ongoing Platform"}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {engineTab === "assessment" ? (
                <motion.div key="assessment" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { num: "01", color: "bg-indigo-500", border: "border-indigo-500/40", glow: "rgba(99,102,241,0.12)", pill: "Baseline", pillStyle: "bg-indigo-500 text-white", title: "Diagnostic Survey Deploy", desc: "Validated baseline covering wellbeing, engagement, psychosocial safety and leader connection — giving Melinda a clear, data-driven foundation for coaching.", icon: "📤" },
                      { num: "02", color: "bg-rose-500", border: "border-rose-500/40", glow: "rgba(236,72,153,0.12)", pill: "AI Powered", pillStyle: "bg-rose-500 text-white", title: "AI Connection Scoring", desc: "Machine learning identifies disconnection patterns by team, function and leadership level — revealing where trust and communication are breaking down.", icon: "🤖" },
                      { num: "03", color: "bg-amber-500", border: "border-amber-500/40", glow: "rgba(245,158,11,0.12)", pill: "Prioritised", pillStyle: "bg-amber-500 text-white", title: "Priority Matrix Generation", desc: "Automated prioritisation identifies your highest-impact opportunities — where leadership action will drive the greatest improvement in people connection.", icon: "📊" },
                      { num: "04", color: "bg-emerald-500", border: "border-emerald-500/40", glow: "rgba(16,185,129,0.12)", pill: "Live Data", pillStyle: "bg-emerald-500 text-white", title: "Progress Monitoring", desc: "Ongoing pulse checks track whether coaching and leadership actions are translating into measurable improvement in connection and engagement.", icon: "📈" },
                    ].map((card, i) => (
                      <motion.div
                        key={card.num}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: i * 0.1 }}
                        whileHover={{ y: -4, transition: { duration: 0.18 } }}
                        className={`relative z-10 bg-white/[0.05] border ${card.border} rounded-2xl p-6 flex flex-col gap-4 cursor-default`}
                        style={{ boxShadow: `0 4px 32px ${card.glow}` }}
                        data-testid={`card-assessment-${card.num}`}
                      >
                        <div className="flex items-center justify-between">
                          <div className={`${card.color} w-11 h-11 rounded-full flex items-center justify-center text-white text-[15px] font-extrabold shrink-0`}>{card.num}</div>
                          <span className="text-xl">{card.icon}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-white mb-2 leading-snug">{card.title}</p>
                          <p className="text-[12px] text-white/50 leading-[1.6]">{card.desc}</p>
                        </div>
                        <span className={`self-start text-[10px] font-bold tracking-wide px-3 py-1 rounded-full ${card.pillStyle}`}>{card.pill}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div key="platform" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        icon: "📊", color: "bg-indigo-500", border: "border-indigo-500/30", glow: "rgba(99,102,241,0.1)",
                        title: "Live Dashboards",
                        desc: "Real-time visibility into team connection, wellbeing, and engagement. Melinda and client leaders see the same live data — enabling faster, more confident coaching decisions.",
                        visual: (
                          <div className="flex items-end gap-1 h-8 mt-1">
                            {[40, 65, 45, 80, 60, 90, 55].map((h, i) => (
                              <motion.div key={i} className="flex-1 bg-indigo-400/60 rounded-sm" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.07, duration: 0.4 }} style={{ height: `${h}%`, transformOrigin: "bottom" }} />
                            ))}
                          </div>
                        ),
                      },
                      {
                        icon: "💓", color: "bg-rose-500", border: "border-rose-500/30", glow: "rgba(236,72,153,0.1)",
                        title: "Continuous Listening",
                        desc: "Automated pulse surveys scheduled throughout the engagement — tracking leader connection, team trust, and wellbeing trends. Spot emerging disconnection before it becomes costly.",
                        visual: (
                          <div className="flex items-center gap-2 mt-1">
                            {[1,2,3,4,5,6,7,8].map((_, i) => (
                              <motion.div key={i} className="w-2 h-2 rounded-full bg-rose-400" animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.2 }} />
                            ))}
                          </div>
                        ),
                      },
                      {
                        icon: "🎯", color: "bg-amber-500", border: "border-amber-500/30", glow: "rgba(245,158,11,0.1)",
                        title: "Coaching Insights",
                        desc: "Pre-populated coaching priorities delivered to Melinda for each leader. Data-informed recommendations enable targeted, impactful coaching conversations.",
                        visual: (
                          <div className="flex items-end gap-3 h-8 mt-1">
                            {[{ h: 55, c: "bg-amber-400/40" }, { h: 75, c: "bg-amber-400/70" }, { h: 65, c: "bg-amber-400/40" }, { h: 90, c: "bg-amber-400" }].map((b, i) => (
                              <motion.div key={i} className={`flex-1 rounded-sm ${b.c}`} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.1, duration: 0.5 }} style={{ height: `${b.h}%`, transformOrigin: "bottom" }} />
                            ))}
                          </div>
                        ),
                      },
                      {
                        icon: "🔔", color: "bg-emerald-500", border: "border-emerald-500/30", glow: "rgba(16,185,129,0.1)",
                        title: "Leader Signals",
                        desc: "Automated notifications surface when connection signals shift in specific teams. Leaders receive early, actionable alerts — enabling proactive conversations before issues escalate.",
                        visual: (
                          <div className="flex items-center gap-3 mt-1">
                            <motion.div className="w-8 h-8 rounded-full bg-emerald-500/30 flex items-center justify-center text-sm" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }}>🔔</motion.div>
                            <div className="flex flex-col gap-1">
                              {["Declining connection: Sales — Team A", "Emerging trust gap: Operations — Mgr group"].map((t) => (
                                <div key={t} className="text-[10px] text-white/50 bg-white/5 border border-white/10 rounded px-2 py-0.5">{t}</div>
                              ))}
                            </div>
                          </div>
                        ),
                      },
                    ].map((card, i) => (
                      <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: i * 0.1 }}
                        whileHover={{ y: -4, transition: { duration: 0.18 } }}
                        className={`bg-white/[0.05] border ${card.border} rounded-2xl p-6 flex flex-col gap-3 cursor-default`}
                        style={{ boxShadow: `0 4px 32px ${card.glow}` }}
                        data-testid={`card-platform-${card.title.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`${card.color} w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0`}>{card.icon}</div>
                          <p className="text-sm font-bold text-white">{card.title}</p>
                        </div>
                        <p className="text-[12px] text-white/55 leading-[1.65]">{card.desc}</p>
                        {card.visual}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section id="proof" className="bg-gray-50 border-y border-gray-200 px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-12">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-indigo-700 mb-3.5">
              Proof of Impact
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1]">
              Measurable outcomes that matter.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {outcomeTiles.map((tile, i) => (
              <motion.div
                key={tile.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -8, scale: 1.03, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
                className="bg-white border border-gray-200 rounded-2xl p-8 text-center cursor-default group"
                data-testid={`card-outcome-${i}`}
              >
                <motion.div
                  className={`text-[42px] font-extrabold leading-none tracking-[-0.05em] mb-2.5 ${tile.color}`}
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  {tile.num}
                </motion.div>
                <p className="text-sm font-bold text-gray-900 mb-1.5 transition-colors group-hover:text-indigo-700">{tile.label}</p>
                <p className="text-xs text-gray-500 leading-[1.6]">{tile.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-indigo-700 mb-3.5">
              Get Started
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-6">
              Let's connect your leaders with their people.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-md mb-9">
              Melinda will scope an engagement tailored to your organisation — and show you how the Pulse program, powered by Everperform's intelligence platform, can transform leader connection and team performance.
            </motion.p>
            <motion.div variants={stagger} className="flex flex-col gap-3">
              {[
                { lbl: "Program", val: "Leader Connection, Wellbeing & Cultural Transformation" },
                { lbl: "Delivery", val: "Australia-wide · Virtual & In-Person" },
                { lbl: "Approach", val: "Advisory-led, platform-powered" },
                { lbl: "Partner", val: "Data & analytics powered by Everperform AI" },
              ].map((row) => (
                <motion.div key={row.lbl} variants={fadeUp} className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-indigo-700 min-w-[72px] pt-0.5">{row.lbl}</span>
                  <span>{row.val}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-50 border border-gray-200 rounded-3xl p-9 flex flex-col gap-3.5"
          >
            {consultSubmitted ? (
              <div className="text-center py-8" data-testid="consult-success">
                <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                </div>
                <p className="text-lg font-bold text-gray-950 mb-2">Thank you!</p>
                <p className="text-sm text-gray-500">We've received your request. Melinda will be in touch within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} className="flex flex-col gap-3.5">
                <p className="text-lg font-bold text-gray-950 tracking-tight">Request a Consultation</p>
                <p className="text-sm text-gray-500 mb-2">No commitment. Melinda will respond within one business day.</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">First name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Jane" required value={consultForm.firstName} onChange={(e) => setConsultForm({ ...consultForm, firstName: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all" data-testid="input-firstname" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Last name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Smith" required value={consultForm.lastName} onChange={(e) => setConsultForm({ ...consultForm, lastName: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all" data-testid="input-lastname" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Organisation <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Company name" required value={consultForm.organisation} onChange={(e) => setConsultForm({ ...consultForm, organisation: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all" data-testid="input-organisation" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Your role <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="e.g. Head of People" required value={consultForm.role} onChange={(e) => setConsultForm({ ...consultForm, role: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all" data-testid="input-role" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Work email <span className="text-red-500">*</span></label>
                  <input type="email" placeholder="jane@organisation.com.au" required value={consultForm.email} onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all" data-testid="input-email" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 tracking-tight">What are you looking to address? <span className="text-red-500">*</span></label>
                  <select required value={consultForm.focusArea} onChange={(e) => setConsultForm({ ...consultForm, focusArea: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all appearance-none" data-testid="select-focus">
                    <option value="" disabled>Select a focus area</option>
                    <option value="Leader Connection & Trust">Leader Connection & Trust</option>
                    <option value="Team Wellbeing & Engagement">Team Wellbeing & Engagement</option>
                    <option value="Cultural Transformation">Cultural Transformation</option>
                    <option value="Leadership Capability Development">Leadership Capability Development</option>
                    <option value="Psychosocial Safety & Compliance">Psychosocial Safety & Compliance</option>
                    <option value="Not sure — need a consultation first">Not sure — need a consultation first</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Anything else? (optional)</label>
                  <textarea rows={3} placeholder="Briefly describe your situation..." value={consultForm.message} onChange={(e) => setConsultForm({ ...consultForm, message: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all resize-y" data-testid="textarea-message" />
                </div>
                {consultError && (
                  <p className="text-sm text-red-600" data-testid="text-consult-error">{consultError}</p>
                )}
                <button type="submit" disabled={!consultFormValid || consultSubmitting} className={`self-start px-7 py-3 rounded-full text-sm font-semibold transition-colors ${consultFormValid && !consultSubmitting ? "bg-indigo-700 text-white hover:bg-indigo-900 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`} data-testid="button-submit">
                  {consultSubmitting ? "Sending..." : "Request a Consultation →"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      <footer className="bg-gray-50 border-t border-gray-200 px-8 md:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-white rounded-md px-1.5 py-0.5">
              <img src={pulseLogo} alt="Pulse" className="h-5 object-contain" />
            </div>
            <span className="text-gray-300 text-xs">×</span>
            <img src={logoIcon} alt="Everperform" className="h-5 w-5" />
            <span className="text-[13px] font-semibold text-gray-900 tracking-[0.05em]">Everperform</span>
          </div>
          <div className="w-px h-4 bg-gray-200" />
          <span className="text-xs text-gray-400">Intelligence engine: <span className="text-indigo-700 font-semibold">Everperform AI</span></span>
        </div>
        <span className="text-[11px] text-gray-400">© 2026 Melinda McCormack — Pulse. Unlisted page — for referred clients only.</span>
      </footer>
    </div>
  );
}
