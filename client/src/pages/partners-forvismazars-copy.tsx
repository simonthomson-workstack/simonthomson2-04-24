import { useState } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { motion, AnimatePresence } from "framer-motion";
import logoIcon from "@assets/image_1770743595788.png";
import fmLogo from "@assets/Forvis-mazars-logo.svg_1771968822526.png";
import fmBanner from "@assets/Forvis_Mazars_Banner_-Business_Services_page_top-1024x320_1771969855906.jpg";
import psychosocialImg from "@assets/landing-page-picture-1_crop_1771971100035.jpeg";
import gregPhoto from "@assets/Greg_Halse_LinkedIn_Image_1771970147379.jpg";
import anthonyPhoto from "@assets/Anthony_Blaney_Profile_Pic_1771970147377.jpg";
import indigenousBanner from "@assets/Forvis-Mazars-in-Australia-webpage-banner_1771970171819.png";
import consultingImg from "@assets/Forvis_Mazars_-consulting-landscape-large_cropped_1771990543728.jpg";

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
    title: "Consult",
    desc: "Understand your organisation, people and context. Identify current challenges and how your system of work affects employees.",
    tag: null,
  },
  {
    num: "2",
    ep: true,
    title: "Identify Risks",
    desc: "Validated survey instrument covering all 17 Comcare-defined psychosocial hazard categories, calibrated to measure hazard exposure and identify protective factors.",
    tag: "Everperform Survey",
  },
  {
    num: "3",
    ep: true,
    title: "Prioritise",
    desc: "AI-assisted data analysis identifies highest-risk areas, focusing effort where controls will deliver the greatest impact.",
    tag: "AI Analysis",
  },
  {
    num: "4",
    ep: false,
    title: "Action",
    desc: "Targeted interventions, policy review, culture assessment and leadership development — practical and tailored to your context.",
    tag: null,
  },
  {
    num: "5",
    ep: true,
    title: "Monitor",
    desc: "Continuous review of control measures via live dashboards. Track improvement in wellbeing, engagement and productivity.",
    tag: "Live Dashboards",
  },
  {
    num: "6",
    ep: false,
    title: "Build Capability",
    desc: "Coaching and training for leaders and managers to confidently manage and eliminate psychosocial risk within their teams.",
    tag: null,
  },
];


const modules = [
  {
    num: "Module 01",
    title: "Leadership & Psychosocial Risk",
    desc: "Understand how leadership behaviours directly shape psychosocial risk. Shift from blaming individuals to understanding system-level causes of harm.",
    epTag: null,
    dark: false,
  },
  {
    num: "Module 02",
    title: "Legal Obligations in Practice",
    desc: "State-specific WHS requirements translated into what leaders and managers are actually responsible for — in plain language, not legalese.",
    epTag: null,
    dark: false,
  },
  {
    num: "Module 03",
    title: "Risk Identification",
    desc: "Interactive sessions to identify hazards specific to your industry. Understand why a regulated assessment differs from an engagement survey.",
    epTag: "Informed by Everperform diagnostic data",
    dark: false,
  },
  {
    num: "Module 04",
    title: "Employee Consultation",
    desc: "Practical skills for consulting with employees — using communication and performance conversations to identify risks early and build trust.",
    epTag: null,
    dark: false,
  },
];

const outcomeTiles = [
  { num: "↓", color: "text-emerald-500", label: "Workers' Comp Claims", desc: "Proactive hazard control reduces frequency and severity of psychological injury claims." },
  { num: "↑", color: "text-violet-600", label: "Productivity & Engagement", desc: "Employees who feel psychologically safe perform at higher levels and contribute more." },
  { num: "↓", color: "text-amber-500", label: "Absenteeism & Turnover", desc: "Addressing root causes of psychosocial harm reduces long-term absence and costly attrition." },
  { num: "↑", color: "text-blue-500", label: "Leadership Confidence", desc: "Capable leaders who understand risk build stronger, more trusting workplace cultures." },
];

const teamMembers = [
  {
    name: "Greg Halse",
    title: "Partner",
    firm: "Forvis Mazars",
    phone: "+61 3 9252 0800",
    email: "greg.halse@forvismazars.com",
    linkedin: "https://www.linkedin.com/in/greghalse/",
    photo: gregPhoto,
  },
  {
    name: "Anthony Blaney",
    title: "Associate Director",
    firm: "People & Organisation Advisory",
    phone: "+61 3 9252 0800",
    email: "anthony.blaney@forvismazars.com",
    linkedin: "https://www.linkedin.com/in/anthonyblaney/",
    photo: anthonyPhoto,
  },
];

export default function PartnersForvisMazars1() {
  usePageMeta({
    title: "Forvis Mazars × Everperform | Psychosocial Safety Intelligence",
    description: "Forvis Mazars delivers end-to-end psychosocial safety programs powered by real-time AI intelligence from Everperform.",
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
        body: JSON.stringify({ ...consultForm, source: "Forvis Mazars Partner Page" }),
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
      {/* ── STICKY HEADER ── */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 h-[68px] flex items-center justify-between px-8 md:px-16">
        <div className="flex items-center gap-6">
          <a href="/" className="flex items-center gap-2.5 no-underline">
            <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
            <span className="text-[13px] font-bold tracking-[0.15em] uppercase text-gray-900">Everperform</span>
          </a>
          <div className="w-px h-6 bg-gray-200" />
          <img src={fmLogo} alt="Forvis Mazars" className="h-7 object-contain" />
          <div className="hidden md:block w-px h-6 bg-gray-200" />
          <span className="hidden md:block text-xs font-semibold text-gray-500 tracking-tight">
            Partner page for <span className="text-gray-900">Forvis Mazars</span>
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#program" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Our Approach</a>
          <a href="#engine" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Intelligence Engine</a>
          <a href="#leaders" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Leader Program</a>
          <a href="#proof" className="text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors no-underline">Proof of Impact</a>
          <a href="#contact" className="bg-violet-700 text-white px-6 py-2.5 rounded-full text-[14px] font-semibold no-underline hover:bg-violet-900 transition-colors whitespace-nowrap">Get a Demo</a>
        </nav>
      </header>
      {/* ── HERO ── */}
      <section className="relative bg-white overflow-hidden px-8 md:px-16 py-20">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,88,232,0.07)_0%,rgba(75,63,216,0.03)_50%,transparent_75%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-5">
              AI-Driven Workforce Intelligence
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl xl:text-[58px] font-extrabold text-gray-950 leading-[1.06] tracking-[-0.04em] mb-6">
              Identify risk.<br />Enable leaders.<br />Build safer workplaces.
            </motion.h1>
            <motion.p variants={fadeUp} className="text-[17px] text-gray-500 leading-[1.75] max-w-xl mb-10">
              Forvis Mazars delivers end-to-end psychosocial safety programs — from WHS compliance and hazard assessment through to leader capability and cultural transformation. Powered by real-time AI intelligence from Everperform.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <a href="#contact" className="bg-violet-700 text-white px-7 py-3.5 rounded-full text-sm font-semibold no-underline hover:bg-violet-900 transition-colors">
                Book a Discovery Consultation
              </a>
              <a href="#program" className="border border-gray-200 text-gray-900 px-6 py-3.5 rounded-full text-sm font-medium no-underline hover:border-violet-600 hover:text-violet-700 transition-colors">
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
            <img
              src={fmBanner}
              alt="Forvis Mazars team in discussion"
              className="w-full h-52 object-cover rounded-2xl shadow-md"
              data-testid="img-fm-banner"
            />
            <div className="grid grid-cols-2 gap-3">
              {[
                { val: "17", label: "Psychosocial hazard categories assessed", bg: "bg-emerald-50 border-emerald-200/60", valColor: "text-emerald-500" },
                { val: "WHS", label: "Safe Work Australia & Comcare aligned", bg: "bg-violet-50 border-violet-200/60", valColor: "text-violet-700" },
                { val: "48h", label: "From survey deploy to first insights", bg: "bg-amber-50 border-amber-200/60", valColor: "text-amber-600" },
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
      {/* ── COMPLIANCE BAR ── */}
      <div className="bg-gray-50 border-y border-gray-200 px-8 md:px-16">
        <div className="max-w-6xl mx-auto flex flex-wrap">
          {[
            { icon: "⚖️", bg: "bg-emerald-50", text: "17 hazard categories · WHS Regulations 2023" },
            { icon: "🛡️", bg: "bg-violet-50", text: "Safe Work Australia & Comcare aligned" },
            { icon: "📊", bg: "bg-amber-50", text: "Real-time AI-driven hazard analysis" },
            { icon: "🎓", bg: "bg-blue-50", text: "Leader capability & culture programs" },
            { icon: "🔄", bg: "bg-emerald-50", text: "Ongoing monitoring & improvement" },
          ].map((item, i) => (
            <div key={i} className="flex flex-1 min-w-[200px] items-center gap-3 py-5 px-6 border-r border-gray-200 last:border-r-0 text-[13px] font-medium text-gray-700">
              <div className={`${item.bg} w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0`}>{item.icon}</div>
              {item.text}
            </div>
          ))}
        </div>
      </div>
      {/* ── PROBLEM ── */}
      <section className="bg-white px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col">
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-3 h-5 flex items-center">
                The Compliance Imperative
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">
                This is no longer optional.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-sm text-gray-500 leading-[1.75] lg:min-h-[4em] mb-6">
                Australia's revised Work Health & Safety laws now require employers to proactively identify and control psychosocial hazards — treating them with the same legal rigour as physical safety risks.
              </motion.p>
              <motion.div variants={fadeUp} className="bg-violet-50 border border-violet-200/60 rounded-2xl p-7 mb-6">
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-violet-700 mb-2.5">
                  Comcare & Safe Work Australia — WHS Regulations 2023
                </p>
                <p className="text-sm text-gray-700 leading-[1.75]">
                  Employers must identify and control all 17 psychosocial hazard categories defined by Comcare and Safe Work Australia. A structured, regulated assessment process is required — general engagement surveys do not meet this legal threshold. Organisations need a defensible evidence base and a documented remediation plan.
                </p>
              </motion.div>
              <motion.div variants={fadeUp} className="rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <img
                  src={psychosocialImg}
                  alt="Psychosocial safety — the intersection of human wellbeing and workplace health"
                  className="w-full h-[240px] object-cover object-[center_30%]"
                  data-testid="img-psychosocial"
                />
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col">
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-3 h-5 flex items-center">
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
                    className="flex items-center gap-2 px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:border-violet-400 hover:bg-violet-50 transition-colors cursor-default"
                    data-testid={`pill-hazard-${h.replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-600 shrink-0" />
                    {h}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* ── PROGRAMME OF WORKS ── */}
      <section id="program" className="bg-white px-8 md:px-16 py-20" data-testid="section-fm1-journey">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-14 items-end">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-3.5">
                Forvis Mazars Programme of Works
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1]">
                From Scoping to Sustained Outcomes
              </motion.h2>
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="text-sm text-gray-500 leading-[1.75]">
              A structured six-step engagement that combines Forvis Mazars advisory expertise with Everperform's real-time intelligence — giving your organisation clarity on where to act and confidence that the work is having impact. Steps marked <strong className="text-violet-700">EP</strong> are powered by the Everperform Intelligence Engine.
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
              style={{ background: "linear-gradient(to right, #0057B8, #7c3aed, #10b981, #f59e0b, #0ea5e9, #7c3aed)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 relative z-10">
              {steps.map((step, i) => {
                const colors = [
                  { circle: "bg-[#0057B8]", owner: "bg-blue-50 text-[#0057B8]", ownerLabel: "Forvis Mazars Led" },
                  { circle: "bg-violet-600", owner: "bg-violet-50 text-violet-700", ownerLabel: "Everperform Deployed" },
                  { circle: "bg-emerald-600", owner: "bg-emerald-50 text-emerald-700", ownerLabel: "Joint Analysis" },
                  { circle: "bg-amber-600", owner: "bg-amber-50 text-amber-700", ownerLabel: "Forvis Mazars Led" },
                  { circle: "bg-sky-500", owner: "bg-sky-50 text-sky-700", ownerLabel: "Everperform Monitors" },
                  { circle: "bg-violet-700", owner: "bg-violet-50 text-violet-700", ownerLabel: "Capability Building" },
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
                            className="absolute inset-0 rounded-full bg-violet-400/40"
                            animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: i * 0.35 }}
                          />
                        )}
                        {step.num}
                        {step.ep && (
                          <span className="absolute -bottom-1.5 -right-1.5 bg-violet-700 text-white text-[7px] font-bold tracking-wide px-1 py-0.5 rounded-sm leading-none">EP</span>
                        )}
                      </motion.div>
                      <span className={`text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full mb-2 shrink-0 ${colors.owner}`}>
                        {colors.ownerLabel}
                      </span>
                      <h3 className="text-sm font-bold text-gray-900 mb-1.5 shrink-0 min-h-[2.5em] flex items-center">{step.title}</h3>
                      <p className="text-[11px] text-gray-500 leading-[1.6] flex-1">{step.desc}</p>
                      {step.tag ? (
                        <span className="inline-block mt-3 text-[9px] font-bold tracking-[0.06em] uppercase text-violet-700 bg-violet-100 px-2 py-1 rounded shrink-0">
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
      {/* ── INTELLIGENCE ENGINE ── */}
      <section id="engine" className="relative overflow-hidden px-8 md:px-16 py-24" style={{ background: "linear-gradient(135deg, #0f0a1e 0%, #1a0f3c 30%, #0d1a2e 70%, #050d14 100%)" }}>
        {/* Background orbs */}
        <div className="absolute -top-32 -right-32 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(124,58,237,0.28)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(16,185,129,0.18)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute top-20 left-[30%] w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(245,158,11,0.08)_0%,transparent_65%)] pointer-events-none" />
        {/* Dot grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div className="max-w-6xl mx-auto relative z-10">

          {/* ── Zone 1: Header ── */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-violet-400 mb-3">
              The Everperform Intelligence Engine
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-[1.1] mb-4 max-w-2xl">
              One platform. Three outcomes that matter.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/70 leading-[1.8] max-w-2xl">
              Everperform transforms raw survey responses into precise, prioritised intelligence — giving Forvis Mazars the data to drive compliance, improve wellbeing, and lift performance across every engagement.
            </motion.p>
          </motion.div>

          {/* ── Zone 2: Three Pillar Cards ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            {[
              {
                icon: "🛡️",
                pillar: "Compliance",
                stat: "17",
                statLabel: "Regulated hazard categories",
                color: "emerald",
                barPct: 100,
                bullets: [
                  "WHS Regulations 2023 aligned",
                  "Comcare & Safe Work Australia framework",
                  "Legally defensible evidence base",
                  "Board-ready audit reports",
                ],
                gradient: "from-emerald-500/20 to-emerald-400/5",
                border: "border-emerald-500/30",
                statColor: "text-emerald-400",
                barColor: "bg-emerald-500",
                pillBg: "bg-emerald-500/20 text-emerald-300",
                glowColor: "rgba(16,185,129,0.15)",
              },
              {
                icon: "💛",
                pillar: "Wellbeing",
                stat: "↓28%",
                statLabel: "Reduction in risk indicators",
                color: "amber",
                barPct: 72,
                bullets: [
                  "All 17 psychosocial hazard scores",
                  "Named vs. anonymous comparison",
                  "Employee risk-signal identification",
                  "Ongoing pulse monitoring",
                ],
                gradient: "from-amber-500/20 to-amber-400/5",
                border: "border-amber-500/30",
                statColor: "text-amber-400",
                barColor: "bg-amber-400",
                pillBg: "bg-amber-500/20 text-amber-300",
                glowColor: "rgba(245,158,11,0.15)",
              },
              {
                icon: "🚀",
                pillar: "Performance",
                stat: "16.46×",
                statLabel: "Average ROI across engagements",
                color: "violet",
                barPct: 85,
                bullets: [
                  "Productivity & revenue uplift tracked",
                  "High performer identification",
                  "Underperformance reduction",
                  "EP Score continuous monitoring",
                ],
                gradient: "from-violet-500/20 to-blue-500/5",
                border: "border-violet-500/30",
                statColor: "text-violet-400",
                barColor: "bg-gradient-to-r from-violet-500 to-blue-500",
                pillBg: "bg-violet-500/20 text-violet-300",
                glowColor: "rgba(124,58,237,0.15)",
              },
            ].map((p, i) => (
              <motion.div
                key={p.pillar}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className={`relative rounded-2xl border ${p.border} bg-gradient-to-b ${p.gradient} p-7 flex flex-col gap-5 cursor-default overflow-hidden`}
                style={{ boxShadow: `0 0 40px ${p.glowColor}` }}
                data-testid={`card-pillar-${p.pillar.toLowerCase()}`}
              >
                {/* Pill label */}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full ${p.pillBg}`}>{p.pillar}</span>
                  <span className="text-xl">{p.icon}</span>
                </div>

                {/* Big stat */}
                <div>
                  <div className={`text-[42px] font-extrabold leading-none tracking-[-0.04em] mb-1 ${p.statColor}`}>{p.stat}</div>
                  <p className="text-xs text-white/50 font-medium">{p.statLabel}</p>
                </div>

                {/* Animated progress bar */}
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

                {/* Bullets */}
                <ul className="flex flex-col gap-2">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[12px] text-white/65 leading-snug">
                      <span className={`mt-0.5 w-1.5 h-1.5 rounded-full shrink-0 ${p.barColor.startsWith("bg-gradient") ? "bg-violet-400" : p.barColor}`} />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* ── Zone 3: Interactive Tab Panel ── */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            {/* Tab switcher */}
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
                    <motion.div layoutId="tab-pill" className="absolute inset-0 bg-violet-600 rounded-full" style={{ zIndex: -1 }} transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />
                  )}
                  {tab === "assessment" ? "Assessment Toolkit" : "Ongoing Platform"}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <AnimatePresence mode="wait">
              {engineTab === "assessment" ? (
                <motion.div key="assessment" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { num: "01", color: "bg-blue-500", border: "border-blue-500/40", glow: "rgba(59,130,246,0.12)", pill: "48h Deploy", pillStyle: "bg-blue-500 text-white", title: "Survey Deploy & Collection", desc: "Branded survey live within 48 hours. Mobile-optimised for high response rates across all employee cohorts.", icon: "📤" },
                      { num: "02", color: "bg-violet-500", border: "border-violet-500/40", glow: "rgba(124,58,237,0.12)", pill: "AI Powered", pillStyle: "bg-violet-500 text-white", title: "AI Hazard Scoring & Clustering", desc: "Machine learning identifies risk concentration by team, function and demographic — going beyond averages to reveal hidden patterns.", icon: "🤖" },
                      { num: "03", color: "bg-amber-500", border: "border-amber-500/40", glow: "rgba(245,158,11,0.12)", pill: "Auto Report", pillStyle: "bg-amber-500 text-white", title: "Priority Matrix Generation", desc: "Automated risk prioritisation maps the highest-exposure hazards against likelihood and consequence — ready for board or regulator.", icon: "📊" },
                      { num: "04", color: "bg-emerald-500", border: "border-emerald-500/40", glow: "rgba(16,185,129,0.12)", pill: "Live Data", pillStyle: "bg-emerald-500 text-white", title: "Control Monitoring & Benchmarking", desc: "Ongoing pulse checks track intervention effectiveness over time, with industry benchmarking to contextualise results.", icon: "📈" },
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
                        icon: "📊", color: "bg-blue-500", border: "border-blue-500/30", glow: "rgba(59,130,246,0.1)",
                        title: "Live Dashboards",
                        desc: "Real-time hazard visibility by team, role, and location. Consultants and client leaders see the same live data — enabling faster, more confident decisions.",
                        visual: (
                          <div className="flex items-end gap-1 h-8 mt-1">
                            {[40, 65, 45, 80, 60, 90, 55].map((h, i) => (
                              <motion.div key={i} className="flex-1 bg-blue-400/60 rounded-sm" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.07, duration: 0.4 }} style={{ height: `${h}%`, transformOrigin: "bottom" }} />
                            ))}
                          </div>
                        ),
                      },
                      {
                        icon: "💓", color: "bg-emerald-500", border: "border-emerald-500/30", glow: "rgba(16,185,129,0.1)",
                        title: "Pulse Monitoring",
                        desc: "Lightweight continuous check-ins between full assessments keep the picture current. Spot emerging risks before they escalate into incidents or claims.",
                        visual: (
                          <div className="flex items-center gap-2 mt-1">
                            {[1,2,3,4,5,6,7,8].map((_, i) => (
                              <motion.div key={i} className="w-2 h-2 rounded-full bg-emerald-400" animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.2 }} />
                            ))}
                          </div>
                        ),
                      },
                      {
                        icon: "📋", color: "bg-amber-500", border: "border-amber-500/30", glow: "rgba(245,158,11,0.1)",
                        title: "Benchmark Reports",
                        desc: "Industry comparisons and trend tracking show how your organisation stacks up — and whether interventions are moving the needle versus sector peers.",
                        visual: (
                          <div className="flex items-end gap-3 h-8 mt-1">
                            {[{ h: 55, c: "bg-amber-400/40" }, { h: 75, c: "bg-amber-400/70" }, { h: 65, c: "bg-amber-400/40" }, { h: 90, c: "bg-amber-400" }].map((b, i) => (
                              <motion.div key={i} className={`flex-1 rounded-sm ${b.c}`} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.1, duration: 0.5 }} style={{ height: `${b.h}%`, transformOrigin: "bottom" }} />
                            ))}
                          </div>
                        ),
                      },
                      {
                        icon: "🔔", color: "bg-violet-500", border: "border-violet-500/30", glow: "rgba(124,58,237,0.1)",
                        title: "Leader Alerts",
                        desc: "Automated notifications surface when risk signals emerge in specific teams or roles. Leaders receive targeted, actionable alerts — not generic reports.",
                        visual: (
                          <div className="flex items-center gap-3 mt-1">
                            <motion.div className="w-8 h-8 rounded-full bg-violet-500/30 flex items-center justify-center text-sm" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }}>🔔</motion.div>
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
      {/* ── LEADER PROGRAM ── */}
      <section id="leaders" className="bg-white border-b border-gray-200 px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-3.5">
              Leader Capability Program
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">
              Managing Psychosocial Safety for Leaders.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-sm text-gray-500 leading-[1.75] max-w-lg mb-6">
              A 3-hour program (virtual or in-person) that translates complex legal obligations into practical, confident leadership. Designed for business leaders, managers, HR professionals and HSRs.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-6">
              {["⏱ 3 Hours", "💻 Virtual", "🏢 In-Person", "👥 Leaders & Managers", "🧑‍💼 HR Professionals"].map((tag) => (
                <span key={tag} className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-gray-200 text-gray-700 bg-gray-50">{tag}</span>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="bg-violet-50 border border-violet-200/60 rounded-2xl p-6 mb-6">
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-violet-700 mb-2">Everperform Integration</p>
              <p className="text-[13px] text-gray-700 leading-[1.7]">
                Where organisations have completed an Everperform diagnostic, the leader program is tailored to your actual hazard data — participants work with real findings from their own organisation, not hypothetical scenarios.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex-1 min-h-[180px]">
              <img
                src={consultingImg}
                alt="Forvis Mazars consulting team in action"
                className="w-full h-full object-cover object-center"
                data-testid="img-consulting-leaders"
              />
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col gap-3.5">
            <div className="grid grid-cols-2 gap-3.5 flex-1">
              {modules.map((mod) => (
                <motion.div
                  key={mod.num}
                  variants={fadeUp}
                  className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:shadow-md hover:border-violet-200 transition-all flex flex-col"
                  data-testid={`card-module-${mod.num}`}
                >
                  <p className="text-[11px] font-bold tracking-wide uppercase text-gray-400 mb-2.5">{mod.num}</p>
                  <p className="text-sm font-bold text-gray-900 mb-2 leading-snug">{mod.title}</p>
                  <p className="text-[13px] text-gray-500 leading-[1.65] flex-1">{mod.desc}</p>
                  {mod.epTag && (
                    <p className="flex items-center gap-1.5 mt-3 text-[11px] font-semibold text-violet-700 before:content-[''] before:block before:w-3.5 before:h-px before:bg-violet-700">
                      {mod.epTag}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
            <motion.div
              variants={fadeUp}
              className="bg-gray-950 border border-transparent rounded-2xl p-6"
            >
              <p className="text-[11px] font-bold tracking-wide uppercase text-white/25 mb-2.5">Learning Outcomes</p>
              <p className="text-sm font-bold text-white mb-2">By the end of this program, leaders will:</p>
              <p className="text-[13px] text-white/45 leading-[1.65]">
                Understand their legal responsibilities · Identify organisation-specific psychosocial risks · Recognise how their own behaviour shapes workplace safety · Leave with a clear, practical action plan to mitigate risk in their team.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
      {/* ── INDIGENOUS ARTWORK BANNER ── */}
      <div className="w-full overflow-hidden h-32 md:h-40">
        <img
          src={indigenousBanner}
          alt="Forvis Mazars acknowledges the Traditional Custodians of Country"
          className="w-full h-full object-cover object-center"
          data-testid="img-indigenous-banner"
        />
      </div>
      {/* ── PROOF OF IMPACT ── */}
      <section id="proof" className="bg-gray-50 border-y border-gray-200 px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-12">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-3.5">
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
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 mb-4">Performance & Productivity</span>
              <p className="text-[13px] text-gray-500 mb-5">Sydney-based firm, 275 employees</p>
              <div className="flex flex-col gap-3">
                {["Revenue uplift: $3.05M", "High performers up: +14.06%", "Underperformance down: −28.33%", "ROI: 16.46×"].map((m) => (
                  <div key={m} className="flex items-center gap-2.5 text-sm text-gray-700 font-medium">
                    <span className="text-blue-500 text-base">✓</span> {m}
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
      {/* ── CTA / CONTACT ── */}
      <section id="contact" className="bg-white px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-3.5">
              Get Started
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-6">
              Let's talk about your workplace.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-md mb-9">
              Our team will scope an engagement that fits your organisation's size, industry, and risk profile — and show you what the Everperform Intelligence Engine can reveal about your workforce.
            </motion.p>
            <motion.div variants={stagger} className="flex flex-col gap-3">
              {[
                { lbl: "Program", val: "Psychosocial Safety Assessment & Leader Development" },
                { lbl: "Delivery", val: "Australia-wide · Virtual & In-Person" },
                { lbl: "Timeline", val: "Assessment live within 5 business days of scoping" },
                { lbl: "Partner", val: "Data & analytics powered by Everperform AI" },
              ].map((row) => (
                <motion.div key={row.lbl} variants={fadeUp} className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-violet-700 min-w-[72px] pt-0.5">{row.lbl}</span>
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
                <p className="text-sm text-gray-500">We've received your request. Our team will respond within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} className="flex flex-col gap-3.5">
                <p className="text-lg font-bold text-gray-950 tracking-tight">Request a consultation</p>
                <p className="text-sm text-gray-500 mb-2">No commitment. Our team will respond within one business day.</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">First name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Jane" required value={consultForm.firstName} onChange={(e) => setConsultForm({ ...consultForm, firstName: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10 transition-all" data-testid="input-firstname" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Last name <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Smith" required value={consultForm.lastName} onChange={(e) => setConsultForm({ ...consultForm, lastName: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10 transition-all" data-testid="input-lastname" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Organisation <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Company name" required value={consultForm.organisation} onChange={(e) => setConsultForm({ ...consultForm, organisation: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10 transition-all" data-testid="input-organisation" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Your role <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="e.g. Head of HR" required value={consultForm.role} onChange={(e) => setConsultForm({ ...consultForm, role: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10 transition-all" data-testid="input-role" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Work email <span className="text-red-500">*</span></label>
                  <input type="email" placeholder="jane@organisation.com.au" required value={consultForm.email} onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10 transition-all" data-testid="input-email" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 tracking-tight">What are you looking to address? <span className="text-red-500">*</span></label>
                  <select required value={consultForm.focusArea} onChange={(e) => setConsultForm({ ...consultForm, focusArea: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10 transition-all appearance-none" data-testid="select-focus">
                    <option value="" disabled>Select a focus area</option>
                    <option value="Psychosocial Safety Assessment — 17 Hazard Categories (WHS Compliance)">Psychosocial Safety Assessment — 17 Hazard Categories (WHS Compliance)</option>
                    <option value="Engagement & Retention Risk">Engagement & Retention Risk</option>
                    <option value="Change & Cultural Transformation">Change & Cultural Transformation</option>
                    <option value="Leader Capability Program">Leader Capability Program</option>
                    <option value="Not sure — need a consultation first">Not sure — need a consultation first</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 tracking-tight">Anything else? (optional)</label>
                  <textarea rows={3} placeholder="Briefly describe your situation..." value={consultForm.message} onChange={(e) => setConsultForm({ ...consultForm, message: e.target.value })} className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10 transition-all resize-y" data-testid="textarea-message" />
                </div>
                {consultError && (
                  <p className="text-sm text-red-600" data-testid="text-consult-error">{consultError}</p>
                )}
                <button type="submit" disabled={!consultFormValid || consultSubmitting} className={`self-start px-7 py-3 rounded-full text-sm font-semibold transition-colors ${consultFormValid && !consultSubmitting ? "bg-violet-700 text-white hover:bg-violet-900 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`} data-testid="button-submit">
                  {consultSubmitting ? "Sending..." : "Request a Consultation →"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
      {/* ── TEAM ── */}
      <section className="bg-gray-50 border-t border-gray-200 px-8 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-violet-700 mb-3.5">
              Your Forvis Mazars Team
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight leading-[1.1] mb-4">
              Meet the people behind the program.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-[1.75] max-w-xl">
              Our People & Organisation Advisory team brings deep expertise in psychosocial safety, workplace culture, and HR transformation — backed by Everperform data intelligence.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-6 flex items-center gap-3">
              <img src={fmLogo} alt="Forvis Mazars" className="h-5 object-contain" />
              <span className="text-gray-300">×</span>
              <img src={logoIcon} alt="Everperform" className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-[0.12em] uppercase text-gray-500">Everperform</span>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="relative bg-white border border-gray-200 rounded-3xl p-9 flex gap-8 items-start hover:shadow-[0_8px_32px_rgba(75,63,216,0.08)] hover:border-violet-200 transition-all"
                data-testid={`card-team-${member.name.replace(/\s+/g, "-").toLowerCase()}`}
              >
                <img src={fmLogo} alt="Forvis Mazars" className="absolute top-7 right-8 h-6 object-contain opacity-80" />
                <div className="shrink-0 w-[110px] h-[110px] rounded-full border-2 border-gray-200 overflow-hidden bg-gray-100">
                  <img src={member.photo} alt={member.name} className="w-full h-full object-cover object-top" />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <p className="text-xl font-extrabold text-gray-950 tracking-tight leading-tight">{member.name}</p>
                  <p className="text-sm font-semibold text-violet-700">{member.title}</p>
                  <p className="text-xs text-gray-500 mb-4">{member.firm}</p>
                  <div className="flex flex-col gap-2 mb-5">
                    <a href={`tel:${member.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-[13px] text-gray-700 no-underline hover:text-violet-700 transition-colors">
                      <span className="w-5 text-center text-sm">📞</span>{member.phone}
                    </a>
                    <a href={`mailto:${member.email}`} className="flex items-center gap-2 text-[13px] text-gray-700 no-underline hover:text-violet-700 transition-colors">
                      <span className="w-5 text-center text-sm">✉️</span>{member.email}
                    </a>
                  </div>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0A66C2] text-white px-4 py-2 rounded-full text-xs font-semibold no-underline self-start hover:bg-[#004182] transition-colors"
                    data-testid={`link-linkedin-${member.name.replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    View LinkedIn Profile
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ── FOOTER ── */}
      <footer className="bg-gray-50 border-t border-gray-200 px-8 md:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <img src={fmLogo} alt="Forvis Mazars" className="h-4 object-contain" />
            <span className="text-gray-300 text-xs">×</span>
            <img src={logoIcon} alt="Everperform" className="h-5 w-5" />
            <span className="text-[13px] font-semibold text-gray-900 tracking-[0.05em]">Everperform</span>
          </div>
          <div className="w-px h-4 bg-gray-200" />
          <span className="text-xs text-gray-400">Intelligence engine: <span className="text-violet-700 font-semibold">Everperform AI</span></span>
        </div>
        <span className="text-[11px] text-gray-400">© 2026 Forvis Mazars. Unlisted page — for referred clients only.</span>
      </footer>
    </div>
  );
}
