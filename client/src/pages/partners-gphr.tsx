import { useState } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { motion, AnimatePresence } from "framer-motion";
import logoIcon from "@assets/image_1770743595788.png";
import gphrLogo from "@assets/GPHR_Logo_TRANS_1773713557498.png";
import wendyPhoto from "@assets/Wendy_-_GPHR_-_Profile_Pic_1773713557498.png";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.09 } },
};

const hazards = [
  "Bullying",
  "Harassment (incl. sexual harassment)",
  "Job demands",
  "Low job control",
  "Poor support",
  "Lack of role clarity",
  "Poor organisational change management",
  "Inadequate reward & recognition",
  "Poor organisational justice",
  "Traumatic events or material",
  "Remote or isolated work",
  "Violence and aggression",
  "Conflict or poor workplace relationships",
  "Poor physical environment",
  "Fatigue",
  "Intrusive surveillance",
  "Job insecurity",
];

const steps = [
  {
    num: "1",
    ep: false,
    title: "Understand",
    desc: "GPHR consults with your organisation to understand your people, challenges, and context — building the foundation for meaningful change.",
    tag: null,
  },
  {
    num: "2",
    ep: true,
    title: "Assess",
    desc: "Validated baseline assessments covering psychosocial safety, engagement, and wellbeing via Everperform — mapped to all 17 Comcare hazard categories.",
    tag: "Everperform Survey",
  },
  {
    num: "3",
    ep: true,
    title: "Prioritise",
    desc: "AI-assisted analysis identifies highest-risk areas and your top three priorities — manageable, actionable, and focused where it matters most.",
    tag: "AI Analysis",
  },
  {
    num: "4",
    ep: false,
    title: "Act",
    desc: "Targeted interventions, manager coaching, training and development programs — practical, tailored, and designed for real workplaces.",
    tag: null,
  },
  {
    num: "5",
    ep: true,
    title: "Monitor",
    desc: "Continuous listening via automated pulse surveys, live dashboards, and ongoing platform controls — so you always know where you stand.",
    tag: "Live Dashboards",
  },
  {
    num: "6",
    ep: false,
    title: "Build Capability",
    desc: "Manager support and development to help people leaders confidently handle team wellbeing, have better conversations, and prevent issues before they escalate.",
    tag: null,
  },
];

const sectors = [
  { icon: "💼", title: "Professional Services", desc: "Accounting networks, consulting firms, and professional advisory practices" },
  { icon: "🚗", title: "Automotive Dealerships", desc: "Multi-brand dealerships with distinct microcultures across sales and service teams" },
  { icon: "⛳", title: "Golf & Recreation Clubs", desc: "Leisure and hospitality venues with seasonal and diverse workforces" },
  { icon: "🏭", title: "Manufacturing", desc: "Blue-collar and mixed workforces with physical safety and psychosocial risk overlap" },
  { icon: "🏛️", title: "Government Contractors", desc: "Organisations requiring compliance documentation for tenders and government work" },
  { icon: "🏢", title: "Any Industry", desc: "Scalable solutions for organisations of any size — from 8-person firms to 200+ staff networks" },
];

const outcomeTiles = [
  { num: "↓", color: "text-emerald-500", label: "Workers' Comp Claims", desc: "Proactive hazard control reduces frequency and severity of psychological injury claims." },
  { num: "↑", color: "text-green-600", label: "Engagement & Retention", desc: "Employees who feel heard and supported stay longer and contribute more to your organisation." },
  { num: "↓", color: "text-amber-500", label: "Absenteeism & Turnover", desc: "Addressing root causes of psychosocial harm reduces long-term absence and costly attrition." },
  { num: "↑", color: "text-blue-500", label: "Manager Confidence", desc: "Capable managers who understand risk build stronger, more trusting workplace cultures." },
];

export default function PartnersGPHR() {
  usePageMeta({
    title: "GPHR × Everperform | Data-Driven People Insights",
    description: "GPHR delivers data-driven wellbeing, engagement, and compliance insights powered by Everperform's intelligence platform.",
    noIndex: true,
  });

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
        body: JSON.stringify({ ...consultForm, source: "GPHR Partner Page" }),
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
            <img src={gphrLogo} alt="GPHR" className="h-7 object-contain" />
          </div>
          <div className="hidden md:block w-px h-6 bg-gray-200" />
          <span className="hidden md:block text-xs font-semibold text-gray-500 tracking-tight">
            Partner page for <span className="text-gray-900">GPHR</span>
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#program" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Our Approach</a>
          <a href="#engine" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Intelligence Engine</a>
          <a href="#sectors" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Sectors</a>
          <a href="#proof" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Proof of Impact</a>
          <a href="#contact" className="bg-green-600 text-white px-6 py-2.5 rounded-full text-[14px] font-semibold no-underline hover:bg-green-800 transition-colors whitespace-nowrap" data-testid="button-header-cta">Email Us</a>
        </nav>
      </header>

      <section className="relative bg-white overflow-hidden px-8 md:px-16 py-20">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(76,175,80,0.07)_0%,rgba(56,142,60,0.03)_50%,transparent_75%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-green-700 mb-5">
              Data-Driven People Insights
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl xl:text-[58px] font-extrabold text-gray-950 leading-[1.06] tracking-[-0.04em] mb-6">
              Prioritised actions.<br />Stronger workplaces.<br />Confident leaders.
            </motion.h1>
            <motion.p variants={fadeUp} className="text-[17px] text-gray-500 leading-[1.75] max-w-xl mb-10">
              GPHR partners with Everperform to deliver data-driven wellbeing, engagement, and compliance insights. Trusted HR advisory backed by a real-time intelligence platform — so you know where to focus and can prove the work is making a difference.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <a href="#contact" className="bg-green-600 text-white px-7 py-3.5 rounded-full text-sm font-semibold no-underline hover:bg-green-800 transition-colors" data-testid="button-hero-cta">
                Reach Out to Us
              </a>
              <a href="#program" className="border border-gray-200 text-gray-900 px-6 py-3.5 rounded-full text-sm font-medium no-underline hover:border-green-600 hover:text-green-700 transition-colors" data-testid="link-hero-approach">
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
            <div className="w-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200/60 rounded-2xl p-8 flex items-center justify-center">
              <img
                src={gphrLogo}
                alt="GPHR — for all things people"
                className="max-h-24 object-contain"
                data-testid="img-gphr-hero-logo"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { val: "17", label: "Psychosocial hazard categories assessed", bg: "bg-emerald-50 border-emerald-200/60", valColor: "text-emerald-500" },
                { val: "7d", label: "Survey launch to actionable report", bg: "bg-green-50 border-green-200/60", valColor: "text-green-600" },
                { val: "75%+", label: "Response rates across all workforces", bg: "bg-amber-50 border-amber-200/60", valColor: "text-amber-600" },
                { val: "AI", label: "Everperform intelligence engine analysis", bg: "bg-blue-50 border-blue-200/60", valColor: "text-blue-500" },
              ].map((card) => (
                <div key={card.val} className={`${card.bg} border rounded-2xl p-5 flex flex-col gap-1.5`} data-testid={`card-hero-stat-${card.val}`}>
                  <div className={`text-[32px] font-extrabold leading-none tracking-[-0.04em] ${card.valColor}`}>{card.val}</div>
                  <div className="text-xs font-medium text-gray-500 leading-snug">{card.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="bg-gray-50 border-y border-gray-200 px-8 md:px-16">
        <div className="max-w-6xl mx-auto flex flex-wrap">
          {[
            { icon: "⚖️", bg: "bg-emerald-50", text: "17 hazard categories · WHS Regulations 2023" },
            { icon: "🛡️", bg: "bg-green-50", text: "Safe Work Australia & Comcare aligned" },
            { icon: "📊", bg: "bg-amber-50", text: "7-day turnaround to actionable insights" },
            { icon: "📱", bg: "bg-blue-50", text: "SMS + email survey distribution" },
            { icon: "🔄", bg: "bg-emerald-50", text: "Continuous listening & improvement" },
          ].map((item, i) => (
            <div key={i} className="flex flex-1 min-w-[200px] items-center gap-3 py-5 px-6 border-r border-gray-200 last:border-r-0 text-[13px] font-medium text-gray-700">
              <div className={`${item.bg} w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0`}>{item.icon}</div>
              {item.text}
            </div>
          ))}
        </div>
      </div>

      <section className="bg-white px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col">
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-green-700 mb-3 h-5 flex items-center">
                Why It Matters
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">
                Don't wait for a crisis.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-sm text-gray-500 leading-[1.75] lg:min-h-[4em] mb-6">
                Too often, organisations only act after a situation escalates — "if you just had a talk six months ago, we wouldn't be in this situation." GPHR helps you get ahead of issues, using data to have better conversations before they become costly problems.
              </motion.p>
              <motion.div variants={fadeUp} className="bg-green-50 border border-green-200/60 rounded-2xl p-7 mb-6">
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-green-700 mb-2.5">
                  The GPHR Philosophy
                </p>
                <p className="text-sm text-gray-700 leading-[1.75]">
                  Focus on the top three priorities — manageable, actionable, and targeted. Celebrate what's working well, not just fixing problems. Build capability in your leaders so they can confidently handle wellbeing conversations and prevent issues before they escalate.
                </p>
              </motion.div>
              <motion.div variants={fadeUp} className="bg-green-50 border border-green-200/60 rounded-2xl p-7">
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-green-700 mb-2.5">
                  Compliance Imperative — WHS Regulations 2023
                </p>
                <p className="text-sm text-gray-700 leading-[1.75]">
                  Australia's revised Work Health & Safety laws require employers to proactively identify and control psychosocial hazards. Organisations need a defensible evidence base, documented remediation plans, and ongoing monitoring — especially for government tenders and regulatory audits.
                </p>
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col">
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-green-700 mb-3 h-5 flex items-center">
                What We Measure
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">
                All 17 hazard categories.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-sm text-gray-500 leading-[1.75] lg:min-h-[4em] mb-6">
                The official framework defined by <strong className="text-gray-900">Comcare</strong> and <strong className="text-gray-900">Safe Work Australia</strong> — Managing Psychosocial Hazards at Work Code of Practice (2024).
              </motion.p>
              <motion.div variants={stagger} className="grid grid-cols-2 gap-2.5 content-start">
                {hazards.map((h) => (
                  <motion.div
                    key={h}
                    variants={fadeUp}
                    className="flex items-center gap-2 px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:border-green-400 hover:bg-green-50 transition-colors cursor-default"
                    data-testid={`pill-hazard-${h.replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-600 shrink-0" />
                    {h}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="program" className="bg-white px-8 md:px-16 py-20" data-testid="section-gphr-journey">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-14 items-end">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-green-700 mb-3.5">
                GPHR Programme of Works
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1]">
                From Understanding to Sustained Outcomes
              </motion.h2>
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="text-sm text-gray-500 leading-[1.75]">
              A structured six-step engagement that combines GPHR's trusted HR advisory with Everperform's real-time intelligence — giving your organisation clarity on where to act and confidence that the work is having impact. Steps marked <strong className="text-green-700">EP</strong> are powered by the Everperform Intelligence Engine.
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
              style={{ background: "linear-gradient(to right, #4CAF50, #2E7D32, #10b981, #f59e0b, #0ea5e9, #388E3C)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 relative z-10">
              {steps.map((step, i) => {
                const colors = [
                  { circle: "bg-green-600", owner: "bg-green-50 text-green-700", ownerLabel: "GPHR Led" },
                  { circle: "bg-emerald-600", owner: "bg-emerald-50 text-emerald-700", ownerLabel: "Everperform Deployed" },
                  { circle: "bg-green-700", owner: "bg-green-50 text-green-700", ownerLabel: "Joint Analysis" },
                  { circle: "bg-amber-600", owner: "bg-amber-50 text-amber-700", ownerLabel: "GPHR Led" },
                  { circle: "bg-sky-500", owner: "bg-sky-50 text-sky-700", ownerLabel: "Everperform Monitors" },
                  { circle: "bg-green-800", owner: "bg-green-50 text-green-800", ownerLabel: "Capability Building" },
                ][i];
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: i * 0.25 }}
                  >
                    <div className="flex flex-col items-center text-center h-full" data-testid={`card-step-${step.num}`}>
                      <motion.div
                        className={`relative w-[52px] h-[52px] rounded-full ${colors.circle} text-white text-lg font-bold flex items-center justify-center mb-3 shadow-md shrink-0`}
                        initial={{ scale: 0.6, opacity: 0.3 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.4, delay: i * 0.25 + 0.2, type: "spring", stiffness: 300, damping: 15 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {step.ep && (
                          <motion.div
                            className="absolute inset-0 rounded-full bg-green-400/40"
                            animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: i * 0.35 }}
                          />
                        )}
                        {step.num}
                        {step.ep && (
                          <span className="absolute -bottom-1.5 -right-1.5 bg-green-700 text-white text-[7px] font-bold tracking-wide px-1 py-0.5 rounded-sm leading-none">EP</span>
                        )}
                      </motion.div>
                      <span className={`text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full mb-2 shrink-0 ${colors.owner}`}>
                        {colors.ownerLabel}
                      </span>
                      <h3 className="text-sm font-bold text-gray-900 mb-1.5 shrink-0 min-h-[2.5em] flex items-center">{step.title}</h3>
                      <p className="text-[11px] text-gray-500 leading-[1.6] flex-1">{step.desc}</p>
                      {step.tag ? (
                        <span className="inline-block mt-3 text-[9px] font-bold tracking-[0.06em] uppercase text-green-700 bg-green-100 px-2 py-1 rounded shrink-0">
                          {step.tag}
                        </span>
                      ) : (
                        <span className="inline-block mt-3 h-[26px] shrink-0" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-green-700 mb-3.5">
              What Makes GPHR Different
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">
              Real value, not just data.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-2xl">
              GPHR reduces the heavy lifting of survey administration and data analysis — so your team can focus on the conversations and actions that actually move the needle.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: "⚡", title: "7-Day Turnaround", desc: "From survey launch to a complete actionable report in just seven days. No months of waiting — your team can start planning interventions within the week." },
              { icon: "📱", title: "SMS + Email Distribution", desc: "Pulse surveys reach every employee via SMS and email — achieving 75%+ response rates across blue-collar and white-collar workforces alike." },
              { icon: "🎫", title: "Automated Ticket Routing", desc: "Issues are automatically created and routed based on your policy — to HR, operations, or distributed directly to managers with clear recommendations." },
              { icon: "🎯", title: "Top Three Philosophy", desc: "Focus on the top three priorities that will make the biggest difference. Manageable, actionable, and targeted — not an overwhelming list of 47 things to fix." },
              { icon: "🎉", title: "Celebrate What Works", desc: "Not just about fixing problems. GPHR highlights what your organisation is doing well, reinforcing positive culture and recognising team strengths." },
              { icon: "💬", title: "Better Conversations", desc: "Data that supports difficult conversations before situations escalate. Help managers have the talks they need to have — backed by evidence, not guesswork." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-7 hover:shadow-md hover:border-green-200 transition-all"
                data-testid={`card-value-${i}`}
              >
                <div className="text-2xl mb-3">{item.icon}</div>
                <p className="text-sm font-bold text-gray-900 mb-2">{item.title}</p>
                <p className="text-[13px] text-gray-500 leading-[1.65]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="engine" className="relative overflow-hidden px-8 md:px-16 py-24" style={{ background: "linear-gradient(135deg, #0f0a1e 0%, #0a1f0f 30%, #0d1a2e 70%, #050d14 100%)" }}>
        <div className="absolute -top-32 -right-32 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(76,175,80,0.28)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(16,185,129,0.18)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute top-20 left-[30%] w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(245,158,11,0.08)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-green-400 mb-3">
              The Everperform Intelligence Engine
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-[1.1] mb-4 max-w-2xl">
              One platform. Three outcomes that matter.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/70 leading-[1.8] max-w-2xl">
              Everperform provides the data engine behind GPHR's advisory — validated assessments, AI-driven analysis, and continuous monitoring that keeps your finger on the pulse of your workforce.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            {[
              {
                pillar: "Compliance",
                icon: "⚖️",
                stat: "17",
                statLabel: "Comcare hazard categories covered",
                statColor: "text-emerald-400",
                barColor: "bg-emerald-400",
                barPct: 100,
                pillBg: "bg-emerald-500/20 text-emerald-300",
                bullets: [
                  "Copenhagen instrument replacing People at Work",
                  "Mapped to all 17 Comcare psychosocial safety hazards",
                  "Defensible evidence base for regulators and tenders",
                  "Government contractor documentation support",
                ],
              },
              {
                pillar: "Wellbeing & Engagement",
                icon: "💓",
                stat: "75%+",
                statLabel: "Response rates across all workforces",
                statColor: "text-green-400",
                barColor: "bg-green-400",
                barPct: 75,
                pillBg: "bg-green-500/20 text-green-300",
                bullets: [
                  "Blue-collar and white-collar workforce engagement",
                  "Rich qualitative feedback from both segments",
                  "SMS and email distribution for maximum reach",
                  "Celebrates strengths alongside identifying risks",
                ],
              },
              {
                pillar: "Manager Capability",
                icon: "🧑‍💼",
                stat: "7d",
                statLabel: "Survey to actionable report turnaround",
                statColor: "text-blue-400",
                barColor: "bg-gradient-to-r from-blue-400 to-green-400",
                barPct: 88,
                pillBg: "bg-blue-500/20 text-blue-300",
                bullets: [
                  "Manager-specific capability gap identification",
                  "Automated ticket creation and routing",
                  "Pre-populated action items reduce manual entry",
                  "Coaching tools for confident wellbeing conversations",
                ],
              },
            ].map((p, i) => (
              <motion.div
                key={p.pillar}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="bg-white/[0.05] border border-white/10 rounded-2xl p-7 flex flex-col gap-5 backdrop-blur-sm hover:bg-white/[0.08] transition-colors cursor-default"
                data-testid={`card-pillar-${p.pillar.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full ${p.pillBg}`}>{p.pillar}</span>
                  <span className="text-xl">{p.icon}</span>
                </div>
                <div>
                  <div className={`text-[42px] font-extrabold leading-none tracking-[-0.04em] mb-1 ${p.statColor}`}>{p.stat}</div>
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
                      <span className={`mt-0.5 w-1.5 h-1.5 rounded-full shrink-0 ${p.barColor.startsWith("bg-gradient") ? "bg-green-400" : p.barColor}`} />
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
                    <motion.div layoutId="gphr-tab-pill" className="absolute inset-0 bg-green-600 rounded-full" style={{ zIndex: -1 }} transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />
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
                      { num: "01", color: "bg-green-500", border: "border-green-500/40", glow: "rgba(76,175,80,0.12)", pill: "7-Day Deploy", pillStyle: "bg-green-500 text-white", title: "Survey Deploy & Collection", desc: "Branded survey live and collecting responses. Mobile-optimised with SMS + email distribution for maximum reach across all employee cohorts.", icon: "📤" },
                      { num: "02", color: "bg-emerald-500", border: "border-emerald-500/40", glow: "rgba(16,185,129,0.12)", pill: "AI Powered", pillStyle: "bg-emerald-500 text-white", title: "AI Hazard Scoring & Clustering", desc: "Machine learning identifies risk concentration by team, function and demographic — going beyond averages to reveal hidden patterns.", icon: "🤖" },
                      { num: "03", color: "bg-amber-500", border: "border-amber-500/40", glow: "rgba(245,158,11,0.12)", pill: "Auto Report", pillStyle: "bg-amber-500 text-white", title: "Priority Matrix Generation", desc: "Automated risk prioritisation identifies your top three — highest-exposure hazards mapped against likelihood and consequence.", icon: "📊" },
                      { num: "04", color: "bg-blue-500", border: "border-blue-500/40", glow: "rgba(59,130,246,0.12)", pill: "Live Data", pillStyle: "bg-blue-500 text-white", title: "Control Monitoring & Benchmarking", desc: "Ongoing pulse checks track intervention effectiveness over time, with cross-cutting analysis by department and location.", icon: "📈" },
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
                        icon: "📊", color: "bg-green-500", border: "border-green-500/30", glow: "rgba(76,175,80,0.1)",
                        title: "Live Dashboards",
                        desc: "Real-time hazard visibility by team, role, and location. GPHR and client leaders see the same live data — enabling faster, more confident decisions.",
                        visual: (
                          <div className="flex items-end gap-1 h-8 mt-1">
                            {[40, 65, 45, 80, 60, 90, 55].map((h, i) => (
                              <motion.div key={i} className="flex-1 bg-green-400/60 rounded-sm" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.07, duration: 0.4 }} style={{ height: `${h}%`, transformOrigin: "bottom" }} />
                            ))}
                          </div>
                        ),
                      },
                      {
                        icon: "💓", color: "bg-emerald-500", border: "border-emerald-500/30", glow: "rgba(16,185,129,0.1)",
                        title: "Continuous Listening",
                        desc: "Automated pulse surveys scheduled throughout the year — quarterly engagement, biannual safety assessments. Spot emerging risks before they escalate into incidents.",
                        visual: (
                          <div className="flex items-center gap-2 mt-1">
                            {[1,2,3,4,5,6,7,8].map((_, i) => (
                              <motion.div key={i} className="w-2 h-2 rounded-full bg-emerald-400" animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.2 }} />
                            ))}
                          </div>
                        ),
                      },
                      {
                        icon: "🎫", color: "bg-amber-500", border: "border-amber-500/30", glow: "rgba(245,158,11,0.1)",
                        title: "Automated Insights & Tickets",
                        desc: "Pre-populated action items delivered to key stakeholders. Configurable routing based on client policy — to HR, operations, or distributed to managers with recommendations.",
                        visual: (
                          <div className="flex items-end gap-3 h-8 mt-1">
                            {[{ h: 55, c: "bg-amber-400/40" }, { h: 75, c: "bg-amber-400/70" }, { h: 65, c: "bg-amber-400/40" }, { h: 90, c: "bg-amber-400" }].map((b, i) => (
                              <motion.div key={i} className={`flex-1 rounded-sm ${b.c}`} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.1, duration: 0.5 }} style={{ height: `${b.h}%`, transformOrigin: "bottom" }} />
                            ))}
                          </div>
                        ),
                      },
                      {
                        icon: "🔔", color: "bg-blue-500", border: "border-blue-500/30", glow: "rgba(59,130,246,0.1)",
                        title: "Manager Signals",
                        desc: "Automated notifications surface when risk signals emerge in specific teams or roles. Leaders receive targeted, actionable alerts — enabling conversations before situations escalate.",
                        visual: (
                          <div className="flex items-center gap-3 mt-1">
                            <motion.div className="w-8 h-8 rounded-full bg-blue-500/30 flex items-center justify-center text-sm" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }}>🔔</motion.div>
                            <div className="flex flex-col gap-1">
                              {["High risk: Job demands — Team A", "Emerging: Poor support — Mgr group"].map((t) => (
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

      <section id="sectors" className="bg-white border-b border-gray-200 px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-green-700 mb-3.5">
              Sectors We Serve
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">
              People insights for every industry.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-2xl">
              GPHR works across a breadth of industries — from professional services networks to blue-collar workforces. Everperform's platform scales to fit organisations of any size and sector.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {sectors.map((sector, i) => (
              <motion.div
                key={sector.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-7 hover:shadow-md hover:border-green-200 transition-all"
                data-testid={`card-sector-${i}`}
              >
                <div className="text-2xl mb-3">{sector.icon}</div>
                <p className="text-sm font-bold text-gray-900 mb-2">{sector.title}</p>
                <p className="text-[13px] text-gray-500 leading-[1.65]">{sector.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="bg-gray-50 border-y border-gray-200 px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-12">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-green-700 mb-3.5">
              Proof of Impact
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1]">
              Real outcomes from real engagements.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="bg-white border border-gray-200 rounded-2xl p-8" data-testid="card-proof-safety">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 mb-4">Safety & Wellbeing</span>
              <p className="text-[13px] text-gray-500 mb-5">National firm, 150+ employees</p>
              <div className="flex flex-col gap-3">
                {["21 employees identified with risk signals", "28% reduction in risk indicators", "Estimated cost saving: $681,750+"].map((m) => (
                  <div key={m} className="flex items-center gap-2.5 text-sm text-gray-700 font-medium">
                    <span className="text-emerald-500 text-base">✓</span> {m}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.1 }} className="bg-white border border-gray-200 rounded-2xl p-8" data-testid="card-proof-performance">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-green-50 text-green-600 mb-4">Baseline Assessment</span>
              <p className="text-[13px] text-gray-500 mb-5">200-person organisation, multi-state</p>
              <div className="flex flex-col gap-3">
                {["75%+ response rate across blue & white collar", "7-day turnaround from pulse to report", "Workshops launched within 2 days of results", "Cross-cutting analysis by department & location"].map((m) => (
                  <div key={m} className="flex items-center gap-2.5 text-sm text-gray-700 font-medium">
                    <span className="text-green-500 text-base">✓</span> {m}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {outcomeTiles.map((tile, i) => (
              <motion.div
                key={tile.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 text-center"
                data-testid={`card-outcome-${i}`}
              >
                <div className={`text-[42px] font-extrabold leading-none tracking-[-0.05em] mb-2.5 ${tile.color}`}>{tile.num}</div>
                <p className="text-sm font-bold text-gray-900 mb-1.5">{tile.label}</p>
                <p className="text-xs text-gray-500 leading-[1.6]">{tile.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-green-700 mb-3.5">
              Get Started
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-6">
              Let's talk about your workplace.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-md mb-9">
              Wendy and the GPHR team will scope an engagement that fits your organisation's size, industry, and risk profile — and show you what the Everperform Intelligence Engine can reveal about your workforce.
            </motion.p>
            <motion.div variants={stagger} className="flex flex-col gap-3">
              {[
                { lbl: "Program", val: "Wellbeing, Engagement & Psychosocial Safety" },
                { lbl: "Delivery", val: "Australia-wide · Virtual & In-Person" },
                { lbl: "Timeline", val: "Fast turnaround from survey launch to report" },
                { lbl: "Partner", val: "Data & analytics powered by Everperform AI" },
              ].map((row) => (
                <motion.div key={row.lbl} variants={fadeUp} className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-green-700 min-w-[72px] pt-0.5">{row.lbl}</span>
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
                <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                </div>
                <p className="text-lg font-bold text-gray-950 mb-2">Thank you!</p>
                <p className="text-sm text-gray-500">We've received your request. Wendy will respond within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} className="flex flex-col gap-3.5">
                <p className="text-lg font-bold text-gray-950 tracking-tight">Request a consultation</p>
                <p className="text-sm text-gray-500 mb-2">No commitment. Wendy will respond within one business day.</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">First name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Jane" required value={consultForm.firstName} onChange={(e) => setConsultForm({ ...consultForm, firstName: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition-all" data-testid="input-firstname" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Last name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Smith" required value={consultForm.lastName} onChange={(e) => setConsultForm({ ...consultForm, lastName: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition-all" data-testid="input-lastname" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Organisation <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Company name" required value={consultForm.organisation} onChange={(e) => setConsultForm({ ...consultForm, organisation: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition-all" data-testid="input-organisation" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Your role <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="e.g. Head of HR" required value={consultForm.role} onChange={(e) => setConsultForm({ ...consultForm, role: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition-all" data-testid="input-role" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Work email <span className="text-red-500">*</span></label>
                  <input type="email" placeholder="jane@organisation.com.au" required value={consultForm.email} onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition-all" data-testid="input-email" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 tracking-tight">What are you looking to address? <span className="text-red-500">*</span></label>
                  <select required value={consultForm.focusArea} onChange={(e) => setConsultForm({ ...consultForm, focusArea: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition-all appearance-none" data-testid="select-focus">
                    <option value="" disabled>Select a focus area</option>
                    <option value="Psychosocial Safety & WHS Compliance">Psychosocial Safety & WHS Compliance</option>
                    <option value="Employee Wellbeing & Engagement">Employee Wellbeing & Engagement</option>
                    <option value="Manager Capability Development">Manager Capability Development</option>
                    <option value="Retention & Talent Strategy">Retention & Talent Strategy</option>
                    <option value="Not sure — need a consultation first">Not sure — need a consultation first</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Anything else? (optional)</label>
                  <textarea rows={3} placeholder="Briefly describe your situation..." value={consultForm.message} onChange={(e) => setConsultForm({ ...consultForm, message: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition-all resize-y" data-testid="textarea-message" />
                </div>
                {consultError && (
                  <p className="text-sm text-red-600" data-testid="text-consult-error">{consultError}</p>
                )}
                <button type="submit" disabled={!consultFormValid || consultSubmitting} className={`self-start px-7 py-3 rounded-full text-sm font-semibold transition-colors ${consultFormValid && !consultSubmitting ? "bg-green-600 text-white hover:bg-green-800 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`} data-testid="button-submit">
                  {consultSubmitting ? "Sending..." : "Request a Consultation →"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      <section className="bg-gray-50 border-t border-gray-200 px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-green-700 mb-3.5">
              Your GPHR Team
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">
              Meet your trusted HR advisor.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-xl">
              GPHR brings deep expertise in HR advisory, workplace wellbeing, and psychosocial safety — backed by Everperform's data intelligence platform.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-6 flex items-center gap-3">
              <div className="bg-white rounded-lg px-3 py-1.5">
                <img src={gphrLogo} alt="GPHR" className="h-10 object-contain" />
              </div>
              <span className="text-gray-300">×</span>
              <img src={logoIcon} alt="Everperform" className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-[0.12em] uppercase text-gray-500">Everperform</span>
            </motion.div>
          </motion.div>

          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative bg-white border border-gray-200 rounded-3xl p-9 flex gap-8 items-start hover:shadow-[0_8px_32px_rgba(76,175,80,0.08)] hover:border-green-200 transition-all"
              data-testid="card-team-wendy"
            >
              <div className="absolute top-7 right-8 bg-white rounded-lg px-3 py-2">
                <img src={gphrLogo} alt="GPHR" className="h-14 object-contain opacity-90" />
              </div>
              <div className="shrink-0 w-[110px] h-[110px] rounded-full border-2 border-gray-200 overflow-hidden bg-gray-100">
                <img src={wendyPhoto} alt="Wendy Jeffery-Lonnie" className="w-full h-full object-cover object-top" data-testid="img-wendy-photo" />
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <p className="text-2xl font-extrabold text-gray-950 tracking-tight leading-tight">Wendy Jeffery-Lonnie</p>
                <p className="text-base font-semibold text-green-700">Director</p>
                <p className="text-sm text-gray-500 mb-4">GPHR</p>
                <div className="flex flex-col gap-3 mb-5">
                  <a href="tel:+61411559697" className="flex items-center gap-2 text-sm text-gray-700 no-underline hover:text-green-700 transition-colors">
                    <span className="w-5 text-center text-base">📞</span>+61 411 559 697
                  </a>
                  <a href="mailto:wendy@gphr.com.au" className="flex items-center gap-2 text-sm text-gray-700 no-underline hover:text-green-700 transition-colors">
                    <span className="w-5 text-center text-base">✉️</span>wendy@gphr.com.au
                  </a>
                  <a href="https://gphr.com.au" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-700 no-underline hover:text-green-700 transition-colors">
                    <span className="w-5 text-center text-base">🌐</span>gphr.com.au
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-50 border-t border-gray-200 px-8 md:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-white rounded-md px-1.5 py-0.5">
              <img src={gphrLogo} alt="GPHR" className="h-4 object-contain" />
            </div>
            <span className="text-gray-300 text-xs">×</span>
            <img src={logoIcon} alt="Everperform" className="h-5 w-5" />
            <span className="text-[13px] font-semibold text-gray-900 tracking-[0.05em]">Everperform</span>
          </div>
          <div className="w-px h-4 bg-gray-200" />
          <span className="text-xs text-gray-400">Intelligence engine: <span className="text-green-700 font-semibold">Everperform AI</span></span>
        </div>
        <span className="text-[11px] text-gray-400">© 2026 GPHR. Unlisted page — for referred clients only.</span>
      </footer>
    </div>
  );
}
