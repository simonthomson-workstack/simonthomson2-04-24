"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const logoIcon = "/assets/image_1770743595788.png";
const tomBoydPhoto = "/assets/tom-boyd-cpa-event.jpg";
const cpaLogo = "/assets/cpa-australia-logo.png";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.09 } },
};

const ORGANISATIONS = [
  "JPR Partners", "LPA Partners", "AJF", "Velocity Legal", "Blackburn Lazar",
  "Alexander Spencer", "SMB Advisors", "Perreemium", "Accru", "Abacus Professional Group",
  "LZR Partners", "Sigma Consulting", "Smarta Accounting", "Lalor Accountants",
  "Navigator Accountants", "Deryan Financial Group", "Prime Accounting", "BMD Accounting",
  "Platform Accountants", "Hillyer Riches", "LSW Enterprises", "Other",
];

const TEAM_SIZES = ["1–10", "11–25", "26–50", "51–100", "100+"];

const INTEREST_OPTIONS = [
  "Psychosocial Safety Compliance",
  "Wellbeing Monitoring",
  "Performance Intelligence",
  "All of the above",
];

const PRO_PRICE = 30;
const PRO_DISCOUNT_PRICE = 22.50;
const PRO_PLUS_PRICE = 35;
const PRO_PLUS_DISCOUNT_PRICE = 26.25;

const hazards = [
  { num: 1, title: "High job demands", desc: "Excessive workload, time pressure, emotional demands", overlay: "Tax season peaks, audit deadlines, client emergencies creating sustained 60+ hour weeks" },
  { num: 2, title: "Low job demands", desc: "Underutilisation, lack of challenge or meaningful work", overlay: "Junior staff in quiet periods with insufficient client work allocation" },
  { num: 3, title: "Low job control", desc: "Little autonomy over how or when work is done", overlay: "Rigid timesheet requirements, billable hour targets dictating daily activity" },
  { num: 4, title: "Poor support", desc: "Inadequate guidance, resources, or emotional support", overlay: "Partners too busy for meaningful supervision; sink-or-swim culture" },
  { num: 5, title: "Lack of role clarity", desc: "Unclear responsibilities, conflicting expectations", overlay: "Blurred lines between advisory, compliance, and client management duties" },
  { num: 6, title: "Poor change management", desc: "Poorly communicated or managed change", overlay: "Sudden technology changes, merger integration, new practice management systems" },
  { num: 7, title: "Low recognition", desc: "Effort not acknowledged, unfair compensation", overlay: "Contribution invisible beyond billable hours; non-revenue work unvalued" },
  { num: 8, title: "Poor organisational justice", desc: "Unfair processes, inconsistent decision-making", overlay: "Opaque partnership pathways; inconsistent performance review standards" },
  { num: 9, title: "Traumatic events", desc: "Exposure to distressing material or situations", overlay: "Exposure to client financial distress, business failures, family disputes in estate work" },
  { num: 10, title: "Remote or isolated work", desc: "Physical or social isolation, working alone", overlay: "WFH staff disconnected from team; sole practitioners without peer support" },
  { num: 11, title: "Poor physical environment", desc: "Noise, temperature, poor ergonomics", overlay: "Open plan noise during concentration-heavy work; poor home office setups" },
  { num: 12, title: "Violence and aggression", desc: "Threats, intimidation, physical aggression", overlay: "Aggressive clients during disputes; threatening behaviour over financial losses" },
  { num: 13, title: "Bullying", desc: "Repeated unreasonable behaviour creating risk", overlay: "Senior-to-junior pressure; competitive cultures normalising unreasonable demands" },
  { num: 14, title: "Harassment", desc: "Unwelcome conduct based on protected attributes", overlay: "Power imbalances in hierarchical partnership structures" },
  { num: 15, title: "Gendered violence", desc: "Behaviour directed at a person because of gender", overlay: "Disproportionate impact on women in male-dominated leadership structures" },
  { num: 16, title: "Conflict or poor relationships", desc: "Interpersonal tension, dysfunctional team dynamics", overlay: "Inter-team rivalry for clients; partner disagreements flowing down" },
  { num: 17, title: "Harmful work scheduling", desc: "Unpredictable shifts, excessive hours", overlay: "Unpredictable client demands; expectation of constant availability; seasonal burnout cycles" },
];

const stats = [
  { value: "12%", label: "of all serious workers' comp claims are now mental health related", source: "Safe Work Australia, Oct 2025" },
  { value: "5×", label: "longer median time lost for psychological injuries vs all other injury types", source: "Safe Work Australia, Oct 2025" },
  { value: "42%", label: "of workers with a mental injury return to work within 6 months (vs 75% physical)", source: "Victorian Government, Dec 2025" },
  { value: "1 Dec 2025", label: "Victorian psychosocial safety regulations commenced — no transitional provisions", source: "WorkSafe Victoria" },
];

const pillar1Features = [
  "Psychosocial Safety Hazard (PSH) baseline assessment across all 17 dimensions",
  "WorkSafe-ready reporting and risk register",
  "Auditable system of record for regulatory defence",
  "Prevention plan documentation aligned to Victorian Compliance Code",
  "Early warning detection for emerging risks",
];

const pillar2Features = [
  "Real-time wellbeing monitoring (including WFH and remote workers)",
  "Ongoing change management pulse surveys to detect sentiment shifts",
  "AI-powered manager coaching and conversation guides",
  "Burnout detection for high performers — catching presenteeism, absenteeism, and disengagement before they become injuries",
  "Graduated transparency model (moving beyond anonymous surveys to actionable insights)",
];

const pillar3Features = [
  "Individual and team performance measurement using lead and lag indicators",
  "Performance Passport — personalised insights for every team member",
  "Calibration tools for fair and consistent performance evaluation",
  "Integration with practice management data (Xero Practice Manager, etc.)",
  "ROI visibility on people investment",
];

const proFeatures = [
  "Real-time wellbeing & engagement monitoring",
  "Psychosocial safety baseline assessment",
  "Risk register & WorkSafe-ready reporting",
  "Team performance dashboards",
  "AI-powered insights & action tracking",
  "Manager coaching prompts",
];

const proPlusFeatures = [
  "Everything in Pro, plus:",
  "Advanced performance intelligence & calibration",
  "Performance Passport (individual insights)",
  "Practice management system integration (Xero PM, etc.)",
  "Custom pulse survey configuration",
  "Priority onboarding & dedicated success manager",
  "Executive reporting suite",
];

const regulatoryResources = [
  {
    category: "Victorian Regulations",
    items: [
      { title: "OHS (Psychological Health) Regulations 2025", desc: "Commenced 1 December 2025", link: "https://www.worksafe.vic.gov.au/psychological-health" },
      { title: "WorkSafe Victoria Compliance Code", desc: "Practical guidance for compliance", link: "https://www.worksafe.vic.gov.au/psychological-health" },
      { title: "WorkSafe Victoria Prevention Plan Template", desc: "Template for documentation", link: "https://www.worksafe.vic.gov.au/psychological-health" },
    ],
  },
  {
    category: "National Framework",
    items: [
      { title: "Model Code of Practice: Managing Psychosocial Hazards at Work", desc: "Safe Work Australia national framework", link: "https://www.safeworkaustralia.gov.au/doc/model-code-practice-managing-psychosocial-hazards-work" },
      { title: "Psychosocial Hazards Overview", desc: "Safe Work Australia resource hub", link: "https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/mental-health/psychosocial-hazards" },
    ],
  },
];

export default function EventCpaVicMar26() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    organisation: "",
    customOrg: "",
    roleTitle: "",
    teamSize: "",
    primaryInterest: [] as string[],
    message: "",
    claimDiscount: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [expandedHazard, setExpandedHazard] = useState<number | null>(null);

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => {
      if (interest === "All of the above") {
        return { ...prev, primaryInterest: prev.primaryInterest.includes(interest) ? [] : ["All of the above"] };
      }
      const filtered = prev.primaryInterest.filter(i => i !== "All of the above");
      return {
        ...prev,
        primaryInterest: filtered.includes(interest) ? filtered.filter(i => i !== interest) : [...filtered, interest],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        organisation: formData.organisation === "Other" ? formData.customOrg : formData.organisation,
        roleTitle: formData.roleTitle || undefined,
        teamSize: formData.teamSize,
        primaryInterest: formData.primaryInterest,
        message: formData.message || undefined,
        claimDiscount: formData.claimDiscount,
      };
      const res = await fetch("/api/cpa-event-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      console.error("Submission error");
    } finally {
      setSubmitting(false);
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      {/* STICKY NAV */}
      <header className="sticky top-0 z-50 h-[68px] flex items-center justify-between px-6 md:px-12 border-b border-white/10" style={{ background: "rgba(15,43,70,0.97)", backdropFilter: "blur(10px)" }}>
        <div className="flex items-center gap-4">
          <a href="/" className="flex items-center gap-2 no-underline">
            <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
            <span className="text-[13px] font-bold tracking-[0.15em] uppercase text-teal-300">Everperform</span>
          </a>
          <div className="w-px h-5 bg-white/20" />
          <img src={cpaLogo} alt="CPA Australia" className="h-8 object-contain" />
        </div>
        <div className="hidden md:flex items-center gap-6">
          <button onClick={() => scrollTo("resources")} className="text-white/70 text-[13px] font-medium hover:text-white transition-colors bg-transparent border-none cursor-pointer" data-testid="nav-resources">Resources</button>
          <button onClick={() => scrollTo("hazards")} className="text-white/70 text-[13px] font-medium hover:text-white transition-colors bg-transparent border-none cursor-pointer" data-testid="nav-hazards">17 Hazards</button>
          <button onClick={() => scrollTo("offer")} className="text-white/70 text-[13px] font-medium hover:text-white transition-colors bg-transparent border-none cursor-pointer" data-testid="nav-offer">Conference Offer</button>
          <button onClick={() => scrollTo("contact")} className="bg-[#0A7E8C] text-white px-5 py-2.5 rounded-lg text-[13px] font-bold hover:opacity-85 transition-opacity border-none cursor-pointer" data-testid="nav-cta">Get Started →</button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden px-6 md:px-12 py-20 md:py-28" style={{ background: "linear-gradient(140deg, #0A1628 0%, #0F2B46 40%, #1A3A5A 70%, #0F2B46 100%)" }}>
        <div className="absolute -top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(10,126,140,0.15)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-[-30%] left-[30%] w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(91,58,153,0.2)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center gap-2.5 mb-5">
              <span className="w-5 h-px bg-teal-500/50" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-teal-400">CPA Australia Eastern Suburbs Discussion Group</span>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-7">
              {[
                { icon: "📅", text: "Friday 27 March 2026 · 2:40pm – 4:00pm" },
                { icon: "📍", text: "RACV Healesville, Barak Room" },
              ].map((pill) => (
                <div key={pill.text} className="flex items-center gap-2 bg-white/[0.08] border border-white/15 rounded-lg px-4 py-2 text-[13px] text-white/80">
                  <span>{pill.icon}</span>
                  <span className="font-semibold text-white">{pill.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-3xl md:text-4xl xl:text-[48px] font-extrabold text-white leading-[1.1] tracking-[-0.02em] mb-5">
              Performance, Wellbeing<br />and <span className="text-teal-300">Psychosocial Hazards</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-[11px] font-bold tracking-[0.15em] uppercase text-amber-400/80 mb-4">Rod Blackburn Annual Healesville Conference 2026</motion.p>
            <motion.p variants={fadeUp} className="text-[16px] text-white/70 leading-[1.75] max-w-[600px] mb-8">
              Victorian psychosocial safety regulations took effect on 1 December 2025. This session cuts through the noise: what the law actually requires, what the risks look like in professional services, and how leading firms are turning compliance into a competitive advantage.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <button onClick={() => scrollTo("contact")} className="inline-block bg-gradient-to-r from-teal-600 to-teal-500 text-white px-8 py-4 rounded-lg text-[15px] font-extrabold no-underline shadow-[0_4px_20px_rgba(10,126,140,0.35)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(10,126,140,0.45)] transition-all border-none cursor-pointer" data-testid="btn-hero-cta">
                Register Your Interest
              </button>
              <button onClick={() => scrollTo("resources")} className="inline-block text-white/70 border border-white/20 px-6 py-4 rounded-lg text-sm font-semibold hover:border-white/50 hover:text-white transition-all bg-transparent cursor-pointer" data-testid="btn-hero-resources">
                View Resources →
              </button>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-col items-center gap-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 max-w-[340px]">
              <img src={tomBoydPhoto} alt="Tom Boyd — Head of Performance, Everperform" className="w-full h-auto" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-5 py-5">
                <p className="text-white font-bold text-lg mb-0.5">Tom Boyd</p>
                <p className="text-white/75 text-sm">Head of Performance, Everperform</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/[0.06] border border-white/10 rounded-xl px-5 py-3">
              <img src={logoIcon} alt="Everperform" className="h-6 w-6" />
              <span className="text-white/60 text-xs">×</span>
              <img src={cpaLogo} alt="CPA Australia" className="h-6 object-contain" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT THIS SESSION */}
      <section className="bg-gray-50 px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-teal-700 mb-3">About This Session</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-6">What the Law Requires. What It Means for You.</motion.h2>
            <motion.div variants={fadeUp} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              <p className="text-[16px] text-gray-600 leading-[1.85] mb-4">
                Victorian psychosocial safety regulations took effect on 1 December 2025. Every employer in this room now has a specific legal duty to identify psychosocial hazards, control associated risks, and review those controls — with the same rigour as physical safety.
              </p>
              <p className="text-[16px] text-gray-600 leading-[1.85]">
                This session cuts through the noise: what the law actually requires, what the risks look like in professional services, and how leading firms are turning compliance into a competitive advantage for performance and retention.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* KEY STATS BANNER */}
      <section className="px-6 md:px-12 py-16" style={{ background: "linear-gradient(135deg, #0F2B46, #1A3A5A)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-6"
              >
                <p className="text-3xl md:text-4xl font-extrabold text-teal-300 mb-2" data-testid={`stat-value-${i}`}>{stat.value}</p>
                <p className="text-sm text-white/80 leading-relaxed mb-2">{stat.label}</p>
                <p className="text-[11px] text-white/40 italic">{stat.source}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REGULATORY LANDSCAPE */}
      <section id="resources" className="bg-white px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-10">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-teal-700 mb-3">Regulatory Landscape</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-3">Key Resources & Legislation</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-relaxed max-w-2xl">The documents and links you need to understand your obligations.</motion.p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {regulatoryResources.map((group) => (
              <div key={group.category}>
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-teal-500" />
                  {group.category}
                </h3>
                <div className="flex flex-col gap-3">
                  {group.items.map((item) => (
                    <a
                      key={item.title}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-gray-50 border border-gray-200 rounded-xl p-5 hover:border-teal-300 hover:shadow-md transition-all no-underline group"
                      data-testid={`resource-${item.title.slice(0, 20).replace(/\s/g, "-").toLowerCase()}`}
                    >
                      <h4 className="text-[15px] font-bold text-gray-900 mb-1 group-hover:text-teal-700 transition-colors">{item.title}</h4>
                      <p className="text-[13px] text-gray-500">{item.desc}</p>
                      <span className="text-[12px] text-teal-600 font-semibold mt-2 block">View resource →</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 17 HAZARDS */}
      <section id="hazards" className="bg-gray-50 px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-10">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-rose-600 mb-3">Interactive Reference</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-3">The 17 Psychosocial Hazards</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-relaxed max-w-2xl">Tap any hazard to see how it applies specifically to accounting and professional services practices.</motion.p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hazards.map((hazard, i) => (
              <motion.button
                key={hazard.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                onClick={() => setExpandedHazard(expandedHazard === hazard.num ? null : hazard.num)}
                className={`text-left w-full bg-white border rounded-xl p-5 transition-all cursor-pointer ${expandedHazard === hazard.num ? "border-teal-400 shadow-lg ring-1 ring-teal-200" : "border-gray-200 hover:border-gray-300 hover:shadow-sm"}`}
                data-testid={`hazard-card-${hazard.num}`}
              >
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-[13px] font-bold">{hazard.num}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[14px] font-bold text-gray-900 mb-1">{hazard.title}</h4>
                    <p className="text-[12px] text-gray-500 leading-relaxed">{hazard.desc}</p>
                    {expandedHazard === hazard.num && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-3 pt-3 border-t border-teal-100"
                      >
                        <p className="text-[12px] font-semibold text-teal-700 mb-1">In Professional Services:</p>
                        <p className="text-[12px] text-teal-600 leading-relaxed italic">{hazard.overlay}</p>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* FRAMEWORK: SAFETY → WELLBEING → PERFORMANCE */}
      <section className="px-6 md:px-12 py-16 md:py-20" style={{ background: "linear-gradient(135deg, #0F2B46, #0A1628)" }}>
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-teal-400 mb-3">The Framework</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-[1.15] mb-3">Safety → Wellbeing → Performance</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/60 leading-relaxed max-w-2xl mx-auto">High performance requires systematic support and environment, not just individual drive.</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: "🛡️", title: "Safety", subtitle: "The Foundation", items: ["Compliance", "Protection", "Risk Management"], color: "from-rose-500/20 to-rose-600/10", border: "border-rose-500/30", accent: "text-rose-300" },
              { icon: "💚", title: "Wellbeing", subtitle: "The Enabler", items: ["Engagement", "Culture", "Support"], color: "from-teal-500/20 to-teal-600/10", border: "border-teal-500/30", accent: "text-teal-300" },
              { icon: "🚀", title: "Performance", subtitle: "The Outcome", items: ["Growth", "Profit", "Retention"], color: "from-amber-500/20 to-amber-600/10", border: "border-amber-500/30", accent: "text-amber-300" },
            ].map((stage, i) => (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative bg-gradient-to-b ${stage.color} border ${stage.border} rounded-2xl p-8 text-center`}
                data-testid={`framework-stage-${i}`}
              >
                <span className="text-4xl mb-4 block">{stage.icon}</span>
                <h3 className={`text-xl font-extrabold ${stage.accent} mb-1`}>{stage.title}</h3>
                <p className="text-sm text-white/50 mb-5">{stage.subtitle}</p>
                <div className="flex flex-col gap-2">
                  {stage.items.map(item => (
                    <span key={item} className="text-sm text-white/70 bg-white/5 rounded-lg py-1.5 px-3">{item}</span>
                  ))}
                </div>
                {i < 2 && (
                  <div className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 text-white/30 text-2xl">→</div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/[0.06] border border-white/10 rounded-2xl p-8 text-center max-w-3xl mx-auto"
          >
            <p className="text-lg text-white/90 leading-relaxed italic font-medium">
              &ldquo;You wouldn&rsquo;t put a driver in an unsafe car and expect them to win. Your people can&rsquo;t deliver high performance in a psychologically unsafe workplace. Safety is the foundation — not the ceiling.&rdquo;
            </p>
            <p className="text-sm text-teal-400 mt-4 font-semibold">— The F1 Analogy</p>
          </motion.div>
        </div>
      </section>

      {/* HOW EVERPERFORM WORKS */}
      <section className="bg-white px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-12">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-teal-700 mb-3">How Everperform Works</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-3">Three Pillars. One Platform.</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-relaxed max-w-2xl">From compliance to culture to performance — Everperform gives you the tools to manage all three.</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "⚖️", title: "Compliance & Risk Management", features: pillar1Features, color: "border-t-rose-500", badge: "bg-rose-100 text-rose-700" },
              { icon: "💚", title: "Culture, Wellbeing & Support", features: pillar2Features, color: "border-t-teal-500", badge: "bg-teal-100 text-teal-700" },
              { icon: "📊", title: "Performance Intelligence", features: pillar3Features, color: "border-t-amber-500", badge: "bg-amber-100 text-amber-700" },
            ].map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`bg-gray-50 border border-gray-200 border-t-4 ${pillar.color} rounded-2xl p-7`}
                data-testid={`pillar-card-${i}`}
              >
                <span className="text-3xl mb-4 block">{pillar.icon}</span>
                <h3 className="text-[16px] font-bold text-gray-950 mb-4">{pillar.title}</h3>
                <ul className="list-none p-0 m-0 flex flex-col gap-3">
                  {pillar.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[13px] text-gray-600 leading-relaxed">
                      <span className="text-teal-500 mt-0.5 flex-shrink-0">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY THIS MATTERS FOR YOUR PRACTICE */}
      <section className="bg-gray-50 px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-teal-700 mb-3">Why This Matters</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-8">For Your Accounting Practice</motion.h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { title: "WorkCover Premium Risk", desc: "Psychological injury claims have the longest duration and highest cost. Proactive management directly reduces your premium exposure." },
              { title: "Talent Retention", desc: "Firms that actively manage psychosocial risk see measurably lower turnover — particularly in the 2–5 year cohort where recruitment costs are highest." },
              { title: "Decommissioning Risk", desc: "The People at Work survey (Safe Work Australia's free tool) will be decommissioned on 2 October 2026 — firms relying on this need a replacement now." },
              { title: "System of Record Defence", desc: "Everperform provides an auditable trail of hazard identification, interventions, and outcomes — critical for Fair Work Commission proceedings and WorkCover claims defence." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-6"
                data-testid={`practice-card-${i}`}
              >
                <h4 className="text-[15px] font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-[13px] text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT TOM BOYD */}
      <section className="bg-white px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-teal-700 mb-3">Your Speaker</motion.p>
            <motion.div variants={fadeUp} className="flex flex-col md:flex-row gap-8 items-start bg-gray-50 border border-gray-200 rounded-2xl p-8">
              <img src={tomBoydPhoto} alt="Tom Boyd" className="w-32 h-40 object-cover object-top rounded-xl flex-shrink-0" />
              <div>
                <h3 className="text-xl font-extrabold text-gray-950 mb-1">Tom Boyd</h3>
                <p className="text-sm text-teal-600 font-semibold mb-4">Head of Performance, Everperform</p>
                <p className="text-[15px] text-gray-600 leading-[1.8] mb-4">
                  Tom is Head of Performance at Everperform. As an ambassador for WorkSafe Victoria, Reclink Australia, Movember, and the Western Bulldogs Community Foundation, Tom uses his public profile to raise awareness for critical mental health outcomes. His role at Everperform is to support clients in leveraging technology to achieve better individual, team, and business outcomes — building psychologically safe, engaged, and high-performing workforces.
                </p>
                <a href="https://www.linkedin.com/in/tom-boyd/" target="_blank" rel="noopener noreferrer" className="text-sm text-teal-600 font-semibold hover:text-teal-700 transition-colors" data-testid="link-tom-linkedin">
                  View LinkedIn Profile →
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SPECIAL OFFER */}
      <section id="offer" className="relative px-6 md:px-12 py-16 md:py-20 overflow-hidden" style={{ background: "linear-gradient(135deg, #0F2B46 0%, #1A3A5A 50%, #0F2B46 100%)" }}>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500" />
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 rounded-full px-5 py-2 mb-5">
              <span className="text-amber-400 text-sm">⭐</span>
              <span className="text-amber-300 text-[12px] font-bold tracking-wide uppercase">Exclusive Conference Offer</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-[1.15] mb-3">25% Off Everperform Pro or Pro Plus</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/60 leading-relaxed max-w-2xl mx-auto">Exclusively for attendees of the Rod Blackburn Annual Healesville Conference 2026. New subscriptions only. Must be activated before 15 June 2026.</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/[0.06] border border-white/15 rounded-2xl p-8"
              data-testid="pricing-card-pro"
            >
              <h3 className="text-lg font-extrabold text-white mb-1">Everperform Pro</h3>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-extrabold text-teal-300">${PRO_DISCOUNT_PRICE.toFixed(2)}</span>
                <span className="text-white/40 line-through text-lg">${PRO_PRICE}</span>
                <span className="text-[12px] text-white/50">per user / month</span>
              </div>
              <ul className="list-none p-0 m-0 flex flex-col gap-3 mb-6">
                {proFeatures.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-[13px] text-white/75 leading-relaxed">
                    <span className="text-teal-400 mt-0.5 flex-shrink-0">✓</span>{f}
                  </li>
                ))}
              </ul>
              <div className="bg-teal-500/10 border border-teal-500/20 rounded-lg px-4 py-3">
                <p className="text-[13px] text-teal-300 font-semibold">Example: 20-person team = $5,400/year</p>
                <p className="text-[12px] text-white/50">Save $1,800 in the first year</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/[0.06] border border-amber-500/30 rounded-2xl p-8 relative"
              data-testid="pricing-card-pro-plus"
            >
              <div className="absolute -top-3 right-6 bg-amber-500 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">Recommended</div>
              <h3 className="text-lg font-extrabold text-white mb-1">Everperform Pro Plus</h3>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-extrabold text-amber-300">${PRO_PLUS_DISCOUNT_PRICE.toFixed(2)}</span>
                <span className="text-white/40 line-through text-lg">${PRO_PLUS_PRICE}</span>
                <span className="text-[12px] text-white/50">per user / month</span>
              </div>
              <ul className="list-none p-0 m-0 flex flex-col gap-3 mb-6">
                {proPlusFeatures.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-[13px] text-white/75 leading-relaxed">
                    <span className="text-amber-400 mt-0.5 flex-shrink-0">{f.startsWith("Everything") ? "★" : "✓"}</span>{f}
                  </li>
                ))}
              </ul>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg px-4 py-3">
                <p className="text-[13px] text-amber-300 font-semibold">Example: 20-person team = $8,100/year</p>
                <p className="text-[12px] text-white/50">Save $2,700 in the first year</p>
              </div>
            </motion.div>
          </div>

          <div className="text-center">
            <button onClick={() => scrollTo("contact")} className="bg-gradient-to-r from-amber-600 to-amber-500 text-white px-8 py-4 rounded-lg text-[15px] font-extrabold shadow-[0_4px_20px_rgba(232,168,56,0.35)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(232,168,56,0.45)] transition-all border-none cursor-pointer mb-6" data-testid="btn-claim-offer">
              Claim Your Conference Rate →
            </button>
            <div className="max-w-xl mx-auto">
              <p className="text-[11px] text-white/35 leading-relaxed">
                Offer valid for new Everperform subscriptions only. 25% discount applies to the first 12 months of subscription fees. Must be activated before 15 June 2026. Minimum 12-month commitment. Standard pricing applies from month 13. Not combinable with other offers. Prices shown in AUD, exclusive of GST.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEAD CAPTURE FORM */}
      <section id="contact" className="bg-gray-50 px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-2xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-teal-700 mb-3">Take the First Step</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-3">Register Your Interest</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-relaxed">Want to understand your practice&rsquo;s psychosocial risk profile? Register your interest for a complimentary conversation with Tom and the Everperform team.</motion.p>
          </motion.div>

          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-teal-200 rounded-2xl p-10 text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <span className="text-3xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-3">Thank You!</h3>
              <p className="text-base text-gray-600 leading-relaxed" data-testid="text-success-message">
                Tom and the Everperform team will be in touch within 48 hours to arrange your complimentary consultation.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={e => setFormData(p => ({ ...p, fullName: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    data-testid="input-full-name"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    data-testid="input-email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">Organisation *</label>
                  <select
                    required
                    value={formData.organisation}
                    onChange={e => setFormData(p => ({ ...p, organisation: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
                    data-testid="select-organisation"
                  >
                    <option value="">Select your organisation</option>
                    {ORGANISATIONS.map(org => (
                      <option key={org} value={org}>{org}</option>
                    ))}
                  </select>
                  {formData.organisation === "Other" && (
                    <input
                      type="text"
                      required
                      placeholder="Enter your organisation"
                      value={formData.customOrg}
                      onChange={e => setFormData(p => ({ ...p, customOrg: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent mt-2"
                      data-testid="input-custom-org"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">Role / Title</label>
                  <input
                    type="text"
                    value={formData.roleTitle}
                    onChange={e => setFormData(p => ({ ...p, roleTitle: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    data-testid="input-role"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">Team Size *</label>
                <select
                  required
                  value={formData.teamSize}
                  onChange={e => setFormData(p => ({ ...p, teamSize: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
                  data-testid="select-team-size"
                >
                  <option value="">Select team size</option>
                  {TEAM_SIZES.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>

              <div className="mb-5">
                <label className="block text-[13px] font-semibold text-gray-700 mb-2">Primary Interest *</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {INTEREST_OPTIONS.map(interest => (
                    <label
                      key={interest}
                      className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer transition-all text-sm ${formData.primaryInterest.includes(interest) ? "border-teal-400 bg-teal-50 text-teal-800" : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"}`}
                      data-testid={`checkbox-interest-${interest.replace(/\s/g, "-").toLowerCase()}`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.primaryInterest.includes(interest)}
                        onChange={() => handleInterestToggle(interest)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${formData.primaryInterest.includes(interest) ? "border-teal-500 bg-teal-500" : "border-gray-300"}`}>
                        {formData.primaryInterest.includes(interest) && <span className="text-white text-xs font-bold">✓</span>}
                      </div>
                      {interest}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">Message / Notes</label>
                <textarea
                  value={formData.message}
                  onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                  placeholder="Any specific challenges or questions?"
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
                  data-testid="textarea-message"
                />
              </div>

              <div className="mb-8">
                <label
                  className={`flex items-center gap-3 border rounded-lg px-4 py-3.5 cursor-pointer transition-all ${formData.claimDiscount ? "border-amber-400 bg-amber-50" : "border-gray-200 bg-white hover:border-gray-300"}`}
                  data-testid="checkbox-claim-discount"
                >
                  <input
                    type="checkbox"
                    checked={formData.claimDiscount}
                    onChange={e => setFormData(p => ({ ...p, claimDiscount: e.target.checked }))}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${formData.claimDiscount ? "border-amber-500 bg-amber-500" : "border-gray-300"}`}>
                    {formData.claimDiscount && <span className="text-white text-xs font-bold">✓</span>}
                  </div>
                  <span className="text-sm font-semibold text-gray-800">I&rsquo;d like to claim the 25% Conference Discount</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-teal-600 to-teal-500 text-white py-4 rounded-lg text-[15px] font-extrabold shadow-[0_4px_20px_rgba(10,126,140,0.3)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(10,126,140,0.4)] transition-all disabled:opacity-60 disabled:cursor-not-allowed border-none cursor-pointer"
                data-testid="btn-submit-form"
              >
                {submitting ? "Submitting..." : "Register My Interest"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ABOUT EVERPERFORM */}
      <section className="bg-white px-6 md:px-12 py-12 border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <img src={logoIcon} alt="Everperform" className="h-10 w-10 mx-auto mb-4" />
          <p className="text-[15px] text-gray-600 leading-[1.8] max-w-2xl mx-auto mb-4">
            Everperform tracks wellbeing, engagement and performance in real time — giving the right support to the right person, at the right moment. From frontline to boardroom, office to global teams, we make managing people, performance and risk proactive, data-driven and effortless.
          </p>
          <a href="https://www.everperform.com" target="_blank" rel="noopener noreferrer" className="text-sm text-teal-600 font-semibold hover:text-teal-700 transition-colors" data-testid="link-everperform">
            www.everperform.com →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-12 py-8" style={{ background: "#0A1628" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logoIcon} alt="Everperform" className="h-6 w-6 opacity-60" />
            <span className="text-[12px] text-white/40">© {new Date().getFullYear()} Everperform Pty Ltd. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.everperform.com" target="_blank" rel="noopener noreferrer" className="text-[12px] text-white/40 hover:text-white/60 transition-colors no-underline">everperform.com</a>
            <span className="text-white/20">|</span>
            <a href="mailto:simon.thomson@everperform.com" className="text-[12px] text-white/40 hover:text-white/60 transition-colors no-underline">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
