"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/navigation";
import {
  ShieldCheck, TrendingUp, Users, Heart, AlertTriangle, Scale,
  CheckCircle, ArrowRight, ChevronLeft, ChevronRight,
  Flame, Battery, Lock, LifeBuoy, HelpCircle, RefreshCw,
  ThumbsDown, Wifi, Building, Sword, ShieldAlert, Ban, Swords, Clock,
  ClipboardList, FileText, Shield,
} from "lucide-react";

const logoIcon = "/assets/image_1770743595788.png";
const tomBoydPhoto = "/assets/tom-boyd-panel.png";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.09 } },
};

const TEAM_SIZES = ["1–10", "11–25", "26–50", "51–100", "100+"];

const INTEREST_OPTIONS = [
  "Psychosocial Safety Compliance",
  "Wellbeing Monitoring",
  "Performance Intelligence",
  "All of the above",
];

const CORE_PRICE = 20;
const CORE_DISCOUNT_PRICE = 15;
const PRO_PRICE = 30;
const PRO_DISCOUNT_PRICE = 22.50;
const PRO_PLUS_PRICE = 35;
const PRO_PLUS_DISCOUNT_PRICE = 26.25;

const speakers = [
  {
    name: "Tom Boyd",
    title: "Everperform Head of Performance",
    role: "WorkSafe Ambassador",
    bio: "Leads client performance programs and champions workplace wellbeing through partnerships with WorkSafe Victoria, Movember and community foundations.",
    photo: tomBoydPhoto,
  },
  {
    name: "Kate Mannix",
    title: "CEO AFS & Associates",
    role: "Panel Speaker",
    bio: "Built her organisation on feedback and trust, demonstrating that listening, acting, and investing in people drives sustainable performance.",
    photo: "/assets/kate-mannix-panel.png",
  },
  {
    name: "Peta Sitcheff",
    title: "Beyond Blue Speaker, Author, Everperform Customer Lead",
    role: "Panel Speaker",
    bio: "Sales and partnerships executive with 25 years in health and med-tech, recognised for values-led growth and wellbeing advocacy.",
    photo: "/assets/peta-sitcheff-panel.png",
  },
  {
    name: "Shehan Peiris",
    title: "Partner — People Risk @ Howden",
    role: "Psychologist (MAPS)",
    bio: "Specialist in psychosocial risk management, helping organisations navigate the intersection of compliance, culture, and psychological safety.",
    photo: "/assets/shehan-peiris-panel.png",
  },
];

const latestStats = [
  { value: "12%", label: "of all serious workers' comp claims are now mental health related", source: "Safe Work Australia, Oct 2025" },
  { value: "$502K", label: "total cost impact per psychological injury claim", source: "Safe Work Australia" },
  { value: "5×", label: "longer median time lost for psychological injuries vs physical", source: "Safe Work Australia, Oct 2025" },
  { value: "$3.3M", label: "maximum penalty for organisations under Victorian regulations", source: "WorkSafe Victoria" },
  { value: "34.2 wks", label: "average time lost per mental health claim", source: "Safe Work Australia" },
  { value: "42%", label: "of workers with a mental injury return to work within 6 months (vs 75% physical)", source: "Victorian Government, Dec 2025" },
];

const hazards = [
  { num: 1, title: "High job demands", icon: Flame, color: "text-red-500", bg: "bg-red-50", desc: "Unreasonable time pressures, excessive workloads, or emotionally demanding tasks that exceed an employee's capacity. Chronic high demands without adequate recovery lead to burnout, anxiety, and reduced performance.", example: "Consistently working overtime, unrealistic deadlines, high-stakes emotional labour" },
  { num: 2, title: "Low job demands", icon: Battery, color: "text-slate-500", bg: "bg-slate-50", desc: "Tasks that are monotonous, repetitive, or too simple, leaving employees disengaged. Underutilisation of skills can cause boredom, frustration, and a decline in mental wellbeing.", example: "Repetitive data entry with no variety, being overqualified for tasks assigned" },
  { num: 3, title: "Low job control", icon: Lock, color: "text-orange-500", bg: "bg-orange-50", desc: "Limited ability to influence how, when, or where work is done. When employees have no say over their schedule, methods, or pace, stress and disengagement increase significantly.", example: "No input on workflow, rigid micromanagement, inability to take breaks" },
  { num: 4, title: "Poor support", icon: LifeBuoy, color: "text-blue-500", bg: "bg-blue-50", desc: "Inadequate emotional, informational, or practical support from supervisors and colleagues. Employees who feel unsupported are more vulnerable to stress and less likely to seek help.", example: "No regular check-ins, lack of mentoring, no access to EAP or wellbeing resources" },
  { num: 5, title: "Lack of role clarity", icon: HelpCircle, color: "text-purple-500", bg: "bg-purple-50", desc: "Unclear expectations about responsibilities, authority, or performance standards. Role ambiguity creates anxiety, conflict, and reduced productivity as employees struggle to understand priorities.", example: "Overlapping responsibilities, contradictory instructions from managers, undefined KPIs" },
  { num: 6, title: "Poor change management", icon: RefreshCw, color: "text-amber-500", bg: "bg-amber-50", desc: "Organisational changes implemented without adequate communication, consultation, or support. Poorly managed change erodes trust, increases uncertainty, and raises psychosocial risk.", example: "Restructures announced without warning, technology changes without training, job insecurity" },
  { num: 7, title: "Low recognition", icon: ThumbsDown, color: "text-rose-500", bg: "bg-rose-50", desc: "Insufficient acknowledgment of effort, skill, or achievement. When employees feel their contributions go unnoticed, motivation drops and resentment builds, impacting team dynamics.", example: "No feedback on performance, others taking credit, lack of career progression" },
  { num: 8, title: "Poor organisational justice", icon: Scale, color: "text-indigo-500", bg: "bg-indigo-50", desc: "Perceived unfairness in decisions, processes, or distribution of resources. Inequitable treatment damages trust in leadership and creates a toxic cultural environment.", example: "Favouritism in promotions, inconsistent policy enforcement, opaque decision-making" },
  { num: 9, title: "Traumatic events", icon: AlertTriangle, color: "text-yellow-600", bg: "bg-yellow-50", desc: "Exposure to or involvement in distressing events such as workplace accidents, aggression, death, or emergency situations. Without proper support, trauma can have lasting psychological effects.", example: "Witnessing a serious injury, exposure to threatening behaviour, first responder roles" },
  { num: 10, title: "Remote or isolated work", icon: Wifi, color: "text-cyan-500", bg: "bg-cyan-50", desc: "Working alone, in remote locations, or in isolation from colleagues and supervisors. Isolation can amplify stress, delay access to help, and erode social connections critical to wellbeing.", example: "Solo field workers, fly-in fly-out arrangements, permanent work-from-home without team contact" },
  { num: 11, title: "Poor physical environment", icon: Building, color: "text-stone-500", bg: "bg-stone-50", desc: "Uncomfortable, unsafe, or inadequate physical working conditions. Noise, poor lighting, extreme temperatures, and cramped spaces contribute to both physical and psychological stress.", example: "Open-plan noise, inadequate ventilation, broken equipment, overcrowded workspaces" },
  { num: 12, title: "Violence and aggression", icon: Sword, color: "text-red-600", bg: "bg-red-50", desc: "Threats, physical assault, or intimidation from clients, customers, or coworkers. Workplaces with exposure to aggression must have robust prevention and response plans.", example: "Customer abuse in retail, threatening behaviour, physical confrontation" },
  { num: 13, title: "Bullying", icon: ShieldAlert, color: "text-rose-600", bg: "bg-rose-50", desc: "Repeated unreasonable behaviour directed at an employee that creates a risk to health and safety. Bullying can be overt or subtle and has severe impacts on mental health.", example: "Public humiliation, deliberate exclusion, sabotaging someone's work, spreading rumours" },
  { num: 14, title: "Harassment", icon: Ban, color: "text-fuchsia-500", bg: "bg-fuchsia-50", desc: "Unwelcome conduct that offends, humiliates, or intimidates based on protected attributes such as gender, race, or disability. Harassment creates hostile work environments and legal liability.", example: "Inappropriate comments, unwanted advances, offensive jokes, discriminatory behaviour" },
  { num: 15, title: "Gendered violence", icon: Users, color: "text-pink-500", bg: "bg-pink-50", desc: "Violence, harassment, or coercive behaviour linked to gender norms and power imbalances. This includes sexual harassment, domestic violence impacts at work, and gender-based discrimination.", example: "Sexual harassment, coercive control affecting work, gender pay gap frustration" },
  { num: 16, title: "Conflict or poor relationships", icon: Swords, color: "text-emerald-600", bg: "bg-emerald-50", desc: "Persistent interpersonal tension, unresolved disputes, or toxic team dynamics. Poor workplace relationships are one of the strongest predictors of psychological distress at work.", example: "Ongoing team conflicts, passive-aggressive behaviour, cliques and exclusion" },
  { num: 17, title: "Harmful work scheduling", icon: Clock, color: "text-violet-500", bg: "bg-violet-50", desc: "Shift patterns, long hours, or unpredictable schedules that disrupt work-life balance and recovery time. Poor scheduling is linked to fatigue, reduced safety, and chronic health issues.", example: "Rotating night shifts, on-call without notice, excessive overtime, no rest days" },
];

const authorities = [
  {
    name: "WorkSafe Victoria",
    description: "Actively enforcing psychosocial safety regulations since 1 Dec 2025. Inspectors are now auditing prevention plans and assessing whether businesses have identified and controlled psychosocial hazards.",
    link: "https://www.worksafe.vic.gov.au/psychological-health",
    highlight: "Fines up to $330K (individuals) and $3.3M (organisations)",
  },
  {
    name: "Safe Work Australia",
    description: "Published the Model Code of Practice for Managing Psychosocial Hazards at Work, establishing the national benchmark. All states are progressively adopting harmonised psychosocial safety laws.",
    link: "https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/mental-health/psychosocial-hazards",
    highlight: "National harmonisation driving compliance across all states",
  },
  {
    name: "Comcare",
    description: "Federal regulator requiring Commonwealth employers to proactively manage psychosocial risks. New guidance published in 2025 elevates psychosocial hazards to the same priority as physical safety.",
    link: "https://www.comcare.gov.au",
    highlight: "Federal employers must demonstrate proactive risk management",
  },
  {
    name: "ISO 45003",
    description: "The international standard for managing psychosocial risks in the workplace. Provides a globally recognised framework that many Australian boards and insurers now reference as best practice.",
    link: "https://www.iso.org/standard/64283.html",
    highlight: "Global standard increasingly adopted by Australian boards",
  },
  {
    name: "ASIC & Corporate Governance",
    description: "Directors face personal liability for psychosocial safety failures. The duty of care extends beyond physical safety — boards must demonstrate governance over psychosocial risk management.",
    link: "https://www.asic.gov.au",
    highlight: "Directors face personal liability for safety failures",
  },
  {
    name: "Fair Work Commission",
    description: "Psychosocial hazards are increasingly cited in unfair dismissal and adverse action claims. Organisations without documented prevention plans face greater exposure in tribunal proceedings.",
    link: "https://www.fwc.gov.au",
    highlight: "Documented prevention plans critical for legal defence",
  },
];

const performanceStats = [
  { value: "21%", label: "higher profitability in organisations with engaged employees", source: "Gallup, State of the Global Workplace 2024" },
  { value: "41%", label: "lower absenteeism in companies prioritising employee wellbeing", source: "Gallup, 2024" },
  { value: "59%", label: "less turnover in high-engagement business units", source: "Gallup, 2024" },
  { value: "4.2×", label: "revenue growth in companies that invest in employee experience", source: "MIT Sloan, 2023" },
  { value: "13%", label: "higher productivity among workers who are happy and well-supported", source: "Oxford University, 2023" },
  { value: "$4.70", label: "ROI for every $1 invested in workplace mental health programs", source: "PwC / Beyond Blue, 2024" },
];

const coreFeatures = [
  "Psychosocial safety baseline assessment",
  "Risk register & WorkSafe-ready reporting",
  "Auditable compliance documentation",
  "Prevention plan templates",
  "Hazard identification across all 17 dimensions",
];

const proFeatures = [
  "Everything in Core, plus:",
  "Real-time wellbeing & engagement monitoring",
  "Team performance dashboards",
  "AI-powered insights & action tracking",
  "Manager coaching prompts",
  "Burnout detection for high performers",
];

const proPlusFeatures = [
  "Everything in Pro, plus:",
  "Advanced performance intelligence & calibration",
  "Performance Passport (individual insights)",
  "Custom pulse survey configuration",
  "Priority onboarding & dedicated success manager",
  "Executive reporting suite",
];

export default function OfferPSHCompliance() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    organisation: "",
    roleTitle: "",
    teamSize: "",
    primaryInterest: [] as string[],
    message: "",
    claimDiscount: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [selectedHazard, setSelectedHazard] = useState<number | null>(null);
  const [carouselIdx, setCarouselIdx] = useState(0);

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
    setFormError("");
    if (formData.primaryInterest.length === 0) {
      setFormError("Please select at least one area of interest.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        organisation: formData.organisation,
        roleTitle: formData.roleTitle || undefined,
        teamSize: formData.teamSize,
        primaryInterest: formData.primaryInterest,
        message: formData.message || undefined,
        claimDiscount: formData.claimDiscount,
        source: "PSH-Compliance-Offer",
      };
      const res = await fetch("/api/cpa-event-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setFormError("Something went wrong. Please try again or contact support@everperform.com.");
      }
    } catch {
      setFormError("Something went wrong. Please try again or contact support@everperform.com.");
    } finally {
      setSubmitting(false);
    }
  };

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const nextAuthority = () => setCarouselIdx(i => (i + 1) % authorities.length);
  const prevAuthority = () => setCarouselIdx(i => (i - 1 + authorities.length) % authorities.length);

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navigation />

      {/* HERO */}
      <section className="relative overflow-hidden px-6 md:px-12 py-20 md:py-28" style={{ background: "linear-gradient(140deg, #1E1444 0%, #261952 40%, #2B1D63 70%, #261952 100%)" }}>
        <div className="absolute -top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(59,91,219,0.15)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-[-30%] left-[30%] w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(67,97,238,0.12)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div initial="hidden" animate="visible" variants={stagger} className="text-center lg:text-left">
              <motion.div variants={fadeUp} className="mb-5">
                <div className="flex items-center justify-center lg:justify-start gap-2.5">
                  <span className="w-5 h-px bg-blue-500/50" />
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-400">Sustainable Performance Review</span>
                  <span className="w-5 h-px bg-blue-500/50" />
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-wrap justify-center lg:justify-start gap-3 mb-7">
                <div className="flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 rounded-lg px-4 py-2 text-[13px] text-amber-300">
                  <span>📋</span>
                  <span className="font-semibold">6-Month Compliance Check & Exclusive Offer</span>
                </div>
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-3xl md:text-4xl xl:text-[44px] font-extrabold text-white leading-[1.1] tracking-[-0.02em] mb-5" data-testid="hero-headline">
                Got compliance proof for{" "}
                <span className="text-blue-300">psychosocial safety risks?</span>
                <br />
                <span className="text-xl md:text-2xl xl:text-[28px] font-semibold text-white/80 whitespace-nowrap">We can help in as little as <span className="inline-block bg-gradient-to-r from-white via-blue-300 to-white bg-[length:200%_100%] bg-clip-text text-transparent animate-[shimmer_3s_ease-in-out_infinite]">2&nbsp;weeks</span>.</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-base md:text-lg text-white/60 leading-relaxed mb-4">
                Thank you to the business leaders who participated in our November event &lsquo;Sustaining High Performance&rsquo; under the new Victorian PSH laws. As we approach 6&nbsp;months, we have a limited offer for participants to lead through compliance.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button onClick={() => scrollTo("offer")} className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-8 py-4 rounded-lg text-[15px] font-extrabold shadow-[0_4px_20px_rgba(59,91,219,0.3)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(59,91,219,0.4)] transition-all border-none cursor-pointer" data-testid="btn-hero-offer">
                  Get Your Compliance Assessment <ArrowRight className="inline w-4 h-4 ml-1" />
                </button>
                <button onClick={() => scrollTo("event-recap")} className="text-white/60 hover:text-white transition-colors text-sm font-semibold cursor-pointer bg-transparent border-none" data-testid="btn-hero-recap">
                  See Event Recap ↓
                </button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute -inset-3 bg-gradient-to-br from-blue-500/20 to-purple-500/10 rounded-2xl blur-xl" />
                <img
                  src="/assets/event-room-photo.png"
                  alt="Everperform Sustainable Performance Review"
                  className="relative rounded-2xl shadow-2xl w-full object-cover border border-white/10"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LATEST STATS */}
      <section className="px-6 md:px-12 py-14" style={{ background: "#1E1444" }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-blue-500 text-center mb-8">The Latest Data — Updated <span className="inline-block bg-gradient-to-r from-blue-400 via-white to-blue-400 bg-[length:200%_100%] bg-clip-text text-transparent animate-[shimmer_3s_ease-in-out_infinite]">MARCH 2026</span></p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {latestStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-center p-4"
              >
                <p className="text-2xl md:text-3xl font-extrabold text-blue-300 mb-2" data-testid={`stat-value-${i}`}>{stat.value}</p>
                <p className="text-[11px] text-white/70 leading-relaxed mb-1">{stat.label}</p>
                <p className="text-[10px] text-white/30 italic">{stat.source}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENT RECAP */}
      <section id="event-recap" className="bg-white px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-blue-700 mb-3">Event Recap — 26 November 2025</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-3">
              Sustainable Performance: Achieving business growth in the context of new Victorian psychosocial safety laws
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-relaxed mb-10 max-w-3xl">
              In November 2025, Everperform brought together industry leaders, psychologists, and business executives to prepare organisations for the new Victorian Psychosocial Safety Regulations. Here&rsquo;s what we covered and what&rsquo;s changed since.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {[
              { icon: ShieldCheck, title: "Understanding Psychosocial Hazards", desc: "The regulations identify 17 specific hazards including poor change management, excessive job demands, remote work, lack of role clarity, and inadequate reward and recognition. Organisations must identify, assess and control these hazards.", accent: "from-blue-500 to-indigo-600", bgGlow: "bg-blue-500/10", iconBg: "bg-blue-500", stat: "17", statLabel: "Identified Hazards" },
              { icon: AlertTriangle, title: "The Perfect Storm of 2026", desc: "AI transformation, flexible working arrangements, middle management pressure, rising expectations, and cost of living impacts are compounding the complexity of managing psychosocial risks effectively.", accent: "from-amber-500 to-orange-600", bgGlow: "bg-amber-500/10", iconBg: "bg-amber-500", stat: "5×", statLabel: "Compounding Factors" },
              { icon: TrendingUp, title: "'Quiet Cracking': High Performers at Risk", desc: "Top performers are often most vulnerable to burnout. The 'leave them alone' culture of continuously increasing workload without support can lead to catastrophic outcomes for individuals and businesses.", accent: "from-rose-500 to-pink-600", bgGlow: "bg-rose-500/10", iconBg: "bg-rose-500", stat: "#1", statLabel: "Hidden Risk" },
              { icon: Heart, title: "The Role of Trust and Connection", desc: "Building trust through consistent feedback loops, transparent communication and genuine investment in relationships is fundamental to effective psychosocial risk management and better engagement.", accent: "from-emerald-500 to-teal-600", bgGlow: "bg-emerald-500/10", iconBg: "bg-emerald-500", stat: "3×", statLabel: "Better Engagement" },
            ].map((theme, i) => {
              const Icon = theme.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group relative bg-white border border-gray-200/80 rounded-2xl p-6 overflow-hidden shadow-sm hover:shadow-xl hover:border-gray-300 transition-all duration-300"
                  data-testid={`theme-card-${i}`}
                >
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${theme.accent}`} />
                  <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full ${theme.bgGlow} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-11 h-11 rounded-xl ${theme.iconBg} text-white flex items-center justify-center shadow-lg`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-black bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent leading-none`}>{theme.stat}</div>
                        <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mt-0.5">{theme.statLabel}</div>
                      </div>
                    </div>
                    <h3 className="text-[15px] font-extrabold text-gray-950 mb-2 group-hover:text-gray-800 transition-colors">{theme.title}</h3>
                    <p className="text-[13px] text-gray-500 leading-relaxed">{theme.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 mb-12">
            <p className="text-lg font-extrabold text-gray-950 mb-2 text-center">&ldquo;The goal is not perfection, but progress.&rdquo;</p>
            <p className="text-sm text-blue-700 text-center font-semibold">Shehan Peiris MAPS, Howden</p>
            <p className="text-[13px] text-gray-600 text-center mt-3 max-w-2xl mx-auto leading-relaxed">
              Starting the journey toward better psychosocial safety is more important than having all the answers immediately. Organisations that view this as an opportunity to genuinely improve how work gets done — rather than just a compliance burden — will see the greatest benefits.
            </p>
          </div>

          {/* SPEAKERS */}
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-xs font-semibold tracking-[0.12em] uppercase text-blue-700 mb-4">Our Speakers & Panelists</motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {speakers.map((speaker, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white border border-gray-200 rounded-2xl p-5 text-center"
                data-testid={`speaker-card-${i}`}
              >
                <div className="w-28 h-28 mx-auto mb-3">
                  <img src={speaker.photo} alt={speaker.name} className="w-full h-full rounded-full" />
                </div>
                <h4 className="text-sm font-extrabold text-gray-950">{speaker.name}</h4>
                <p className="text-[11px] text-blue-600 font-semibold mb-1">{speaker.title}</p>
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide mb-2">{speaker.role}</p>
                <p className="text-[11px] text-gray-500 leading-relaxed">{speaker.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* KEY INSIGHTS FROM THE EVENT */}
      <section className="bg-gray-50 px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-blue-700 mb-3">Summary of Insights</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-8">
              What we learned and shared in November has gone from
              <br />
              &lsquo;Need to know&rsquo;... to &lsquo;Need to <span className="animate-[shimmer_3s_ease-in-out_infinite] bg-gradient-to-r from-gray-950 via-blue-600 to-gray-950 bg-[length:200%_100%] bg-clip-text text-transparent">act</span>&rsquo;.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Compliance & Safety",
                color: "text-blue-600",
                bg: "bg-blue-100",
                borderColor: "border-t-blue-500",
                points: [
                  "Compliance is an opportunity, not just an obligation",
                  "Assign clear ownership — accountability is required under legislation",
                  "Victorian fines reach $330K for individuals & $3.3M for organisations",
                  "Prevention plans are essential — EAPs alone do not meet the standard",
                ],
              },
              {
                icon: Heart,
                title: "Wellbeing",
                color: "text-rose-500",
                bg: "bg-rose-100",
                borderColor: "border-t-rose-500",
                points: [
                  "Monitor wellbeing during major organisational changes",
                  "Leaders are judged on how well they support employee mental health",
                  "Supporting teams with clear boundaries is critical",
                  "The earlier hazards are identified, the better the outcome for all",
                ],
              },
              {
                icon: TrendingUp,
                title: "Performance",
                color: "text-amber-600",
                bg: "bg-amber-100",
                borderColor: "border-t-amber-500",
                points: [
                  "Start simple and iterate — foundational behaviours compound over time",
                  "Deep role understanding improves performance clarity and capacity",
                  "Quality conversations between managers and employees are key",
                  "Role clarity aligned through good conversations drives engagement",
                ],
              },
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-white border border-gray-200 border-t-4 ${pillar.borderColor} rounded-2xl p-7`}
                data-testid={`insight-pillar-${i}`}
              >
                <div className={`w-10 h-10 rounded-xl ${pillar.bg} ${pillar.color} flex items-center justify-center mb-4`}>
                  <pillar.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-gray-950 mb-4">{pillar.title}</h3>
                <ul className="list-none p-0 m-0 flex flex-col gap-3">
                  {pillar.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-[13px] text-gray-600 leading-relaxed">
                      <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-500" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-8 mt-8 text-center">
            <p className="text-lg font-extrabold text-gray-950 mb-2">&ldquo;We built our organisation on feedback and trust. We listen and act, and our people perform.&rdquo;</p>
            <p className="text-sm text-blue-700 font-semibold">Kate Mannix, CEO — AFS & Associates</p>
          </div>
        </div>
      </section>

      {/* 17 HAZARDS ASSESSMENT */}
      <section className="bg-white px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-blue-700 mb-3">Psychosocial Safety Assessment</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-3">The 17 Psychosocial Hazards Your Business Must Address</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-relaxed max-w-2xl mx-auto">
              Victorian regulations require organisations to identify, assess, and control all 17 psychosocial hazards. How many has your business addressed?
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {hazards.map((hazard, i) => {
              const Icon = hazard.icon;
              const isSelected = selectedHazard === hazard.num;
              return (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => setSelectedHazard(isSelected ? null : hazard.num)}
                  className={`relative bg-white border rounded-xl p-3 text-center transition-all duration-200 cursor-pointer ${isSelected ? 'border-blue-400 shadow-lg ring-2 ring-blue-400/30 scale-[1.03]' : 'border-gray-200 hover:border-blue-300 hover:shadow-md'}`}
                  data-testid={`hazard-${hazard.num}`}
                >
                  <div className={`w-8 h-8 rounded-lg ${hazard.bg} ${hazard.color} flex items-center justify-center mx-auto mb-2`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-[11px] font-semibold text-gray-800 leading-snug">{hazard.title}</p>
                  {isSelected && <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b border-r border-blue-400 rotate-45" />}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {selectedHazard !== null && (() => {
              const h = hazards.find(hz => hz.num === selectedHazard)!;
              const Icon = h.icon;
              return (
                <motion.div
                  key={h.num}
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 overflow-hidden"
                >
                  <div className="bg-white border border-blue-200 rounded-2xl p-6 md:p-8 shadow-lg">
                    <div className="flex items-start gap-4 md:gap-6">
                      <div className={`w-14 h-14 rounded-xl ${h.bg} ${h.color} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-7 h-7" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600 mb-1 block">Hazard {h.num} of 17</span>
                            <h3 className="text-lg md:text-xl font-extrabold text-gray-950">{h.title}</h3>
                          </div>
                          <button
                            onClick={() => setSelectedHazard(null)}
                            className="text-gray-400 hover:text-gray-600 transition-colors p-1 flex-shrink-0"
                            data-testid="hazard-detail-close"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">{h.desc}</p>
                        <div className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
                          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Common examples</p>
                          <p className="text-sm text-gray-700 leading-relaxed">{h.example}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>

        </div>
      </section>

      {/* STRONG CTA — LET'S GET COMPLIANT */}
      <section className="px-6 md:px-12 py-20 md:py-28 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #261952, #1E1444 40%, #2B1D63)" }}>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[160px] opacity-15 animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-500 rounded-full blur-[140px] opacity-12" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400 rounded-full blur-[200px] opacity-[0.06]" />
        </div>
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-6">
              <span className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.15em] uppercase text-blue-300">
                <Shield className="w-3.5 h-3.5" /> Limited Time Offer
              </span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-[1.05] mb-5 text-center">
              Let&rsquo;s get{" "}
              <span className="animate-[shimmer_3s_ease-in-out_infinite] bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-[length:200%_100%] bg-clip-text text-transparent">compliant</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl mx-auto mb-10 text-center">
              Your obligations are live. The clock is ticking. Everperform can have your PSH baseline assessment completed and your compliance evidence ready — <span className="text-white font-semibold">fast</span>.
            </motion.p>

            <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12 max-w-3xl mx-auto">
              {[
                { text: "Full 17-hazard assessment", icon: ClipboardList, highlight: false },
                { text: "Psychosocial risk register", icon: FileText, highlight: false },
                { text: "Compliance-ready report", icon: ShieldCheck, highlight: false },
                { text: "Gap analysis & recommendations", icon: TrendingUp, highlight: false },
                { text: "Board-ready summary", icon: Users, highlight: false },
                { text: "Results in as little as 2 weeks", icon: Clock, highlight: true },
              ].map((item, i) => {
                const ItemIcon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className={`flex items-center gap-4 rounded-xl px-5 py-4 transition-all ${item.highlight ? 'bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-400/30' : 'bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] hover:border-white/20'}`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${item.highlight ? 'bg-blue-500 shadow-lg shadow-blue-500/30' : 'bg-white/10'}`}>
                      <ItemIcon className={`w-5 h-5 ${item.highlight ? 'text-white' : 'text-blue-300'}`} />
                    </div>
                    <div className="flex-1">
                      <span className={`text-sm font-semibold leading-snug ${item.highlight ? 'text-white' : 'text-white/80'}`}>{item.text}</span>
                    </div>
                    <svg className={`w-5 h-5 flex-shrink-0 ${item.highlight ? 'text-blue-300' : 'text-white/25'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col items-center gap-4">
              <motion.button
                onClick={() => scrollTo("contact")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="group relative bg-gradient-to-r from-blue-500 to-blue-600 text-white px-12 py-5 rounded-2xl text-lg font-extrabold shadow-[0_8px_32px_rgba(59,91,219,0.4)] hover:shadow-[0_12px_48px_rgba(59,91,219,0.55)] transition-all border-none cursor-pointer flex items-center gap-3 overflow-hidden"
                data-testid="btn-get-assessment"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative z-10 flex items-center gap-3">
                  Get your Compliance Assessment special offer
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>
              <p className="text-sm text-white/40 flex items-center gap-2">
                <Shield className="w-3.5 h-3.5" />
                No obligation — we&rsquo;ll walk you through what&rsquo;s involved
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* AUTHORITY CAROUSEL */}
      <section className="px-6 md:px-12 py-16 md:py-20" style={{ background: "#1E1444" }}>
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-blue-500 mb-3">Regulatory Landscape</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-[1.15] mb-3">Growing Requirements From Industry Authorities</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed max-w-2xl mx-auto">
              Regulators, insurers, and governance bodies are rapidly increasing expectations around proactive psychosocial risk management.
            </motion.p>
          </motion.div>

          <div className="relative">
            <motion.div
              key={carouselIdx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
              className="bg-white/[0.06] border border-white/15 rounded-2xl p-8 md:p-10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                  <Scale className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-white">{authorities[carouselIdx].name}</h3>
              </div>
              <p className="text-[14px] text-white/70 leading-relaxed mb-4">{authorities[carouselIdx].description}</p>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg px-4 py-3 mb-4">
                <p className="text-[13px] text-amber-300 font-semibold">{authorities[carouselIdx].highlight}</p>
              </div>
              <a href={authorities[carouselIdx].link} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-400 font-semibold hover:text-blue-300 transition-colors no-underline" data-testid={`link-authority-${carouselIdx}`}>
                Learn More →
              </a>
            </motion.div>

            <div className="flex items-center justify-center gap-4 mt-6">
              <button onClick={prevAuthority} aria-label="Previous authority" className="w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white/60 hover:bg-white/20 hover:text-white transition-all flex items-center justify-center cursor-pointer" data-testid="btn-carousel-prev">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                {authorities.map((auth, i) => (
                  <button
                    key={i}
                    onClick={() => setCarouselIdx(i)}
                    aria-label={`Go to ${auth.name}`}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer border-none ${i === carouselIdx ? "bg-blue-400 w-6" : "bg-white/20 hover:bg-white/40"}`}
                    data-testid={`carousel-dot-${i}`}
                  />
                ))}
              </div>
              <button onClick={nextAuthority} aria-label="Next authority" className="w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white/60 hover:bg-white/20 hover:text-white transition-all flex items-center justify-center cursor-pointer" data-testid="btn-carousel-next">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PERFORMANCE UPLIFTS */}
      <section className="bg-white px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-blue-700 mb-3">The Business Case</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-3">Wellbeing Drives Performance. The Data Proves It.</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-relaxed max-w-3xl mb-10">
              Organisations that prioritise psychosocial safety, wellbeing, and better manager-employee relationships don&rsquo;t just reduce risk — they unlock significant performance uplifts. Here&rsquo;s what the research shows.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-10">
            {performanceStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center"
                data-testid={`perf-stat-${i}`}
              >
                <p className="text-2xl md:text-3xl font-extrabold text-blue-600 mb-2">{stat.value}</p>
                <p className="text-[12px] text-gray-700 leading-snug mb-2">{stat.label}</p>
                <p className="text-[10px] text-gray-400 italic">{stat.source}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 text-center">
            <p className="text-lg font-extrabold text-gray-950 mb-2">&ldquo;The data shows, organisations who prioritise wellbeing and connection for their people, are also rewarded with significantly increased performance.&rdquo;</p>
            <p className="text-sm text-blue-700 font-semibold">Tom Boyd, Head of Performance — Everperform</p>
          </div>
        </div>
      </section>

      {/* SPECIAL OFFER */}
      <section id="offer" className="relative px-6 md:px-12 py-16 md:py-20 overflow-hidden" style={{ background: "linear-gradient(135deg, #1E1444 0%, #261952 50%, #1E1444 100%)" }}>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500" />
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 rounded-full px-5 py-2 mb-5">
              <span className="text-amber-400 text-sm">⭐</span>
              <span className="text-amber-300 text-[12px] font-bold tracking-wide uppercase">Exclusive Attendee Offer — 25% Off</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-[1.15] mb-3">25% Off Core, Pro or Pro Plus</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/60 leading-relaxed max-w-2xl mx-auto">
              As a valued attendee of our Sustainable Performance Review, you&rsquo;re eligible for 25% off your first year on any Everperform plan. We&rsquo;re on a mission to help every organisation become compliant and proactively manage wellbeing for their people.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/[0.06] border border-white/15 rounded-2xl p-7"
              data-testid="pricing-card-core"
            >
              <h3 className="text-lg font-extrabold text-white mb-1">Everperform Core</h3>
              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-3xl font-extrabold text-emerald-300">${CORE_DISCOUNT_PRICE.toFixed(2)}</span>
                <span className="text-white/40 line-through text-lg">${CORE_PRICE}</span>
                <span className="text-[12px] text-white/50">per user / month</span>
              </div>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5 mb-5">
                {coreFeatures.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-[12px] text-white/75 leading-relaxed">
                    <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>{f}
                  </li>
                ))}
              </ul>
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-4 py-3">
                <p className="text-[12px] text-emerald-300 font-semibold">20-person team = $3,600/year</p>
                <p className="text-[11px] text-white/50">Save $1,200 in the first year</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="bg-white/[0.06] border border-white/15 rounded-2xl p-7"
              data-testid="pricing-card-pro"
            >
              <h3 className="text-lg font-extrabold text-white mb-1">Everperform Pro</h3>
              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-3xl font-extrabold text-blue-300">${PRO_DISCOUNT_PRICE.toFixed(2)}</span>
                <span className="text-white/40 line-through text-lg">${PRO_PRICE}</span>
                <span className="text-[12px] text-white/50">per user / month</span>
              </div>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5 mb-5">
                {proFeatures.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-[12px] text-white/75 leading-relaxed">
                    <span className="text-blue-400 mt-0.5 flex-shrink-0">{f.startsWith("Everything") ? "★" : "✓"}</span>{f}
                  </li>
                ))}
              </ul>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg px-4 py-3">
                <p className="text-[12px] text-blue-300 font-semibold">20-person team = $5,400/year</p>
                <p className="text-[11px] text-white/50">Save $1,800 in the first year</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="bg-white/[0.06] border border-amber-500/30 rounded-2xl p-7 relative"
              data-testid="pricing-card-pro-plus"
            >
              <div className="absolute -top-3 right-6 bg-amber-500 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">Recommended</div>
              <h3 className="text-lg font-extrabold text-white mb-1">Everperform Pro Plus</h3>
              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-3xl font-extrabold text-amber-300">${PRO_PLUS_DISCOUNT_PRICE.toFixed(2)}</span>
                <span className="text-white/40 line-through text-lg">${PRO_PLUS_PRICE}</span>
                <span className="text-[12px] text-white/50">per user / month</span>
              </div>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5 mb-5">
                {proPlusFeatures.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-[12px] text-white/75 leading-relaxed">
                    <span className="text-amber-400 mt-0.5 flex-shrink-0">{f.startsWith("Everything") ? "★" : "✓"}</span>{f}
                  </li>
                ))}
              </ul>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg px-4 py-3">
                <p className="text-[12px] text-amber-300 font-semibold">20-person team = $6,300/year</p>
                <p className="text-[11px] text-white/50">Save $2,100 in the first year</p>
              </div>
            </motion.div>
          </div>

          <div className="text-center">
            <button onClick={() => scrollTo("contact")} className="bg-gradient-to-r from-amber-600 to-amber-500 text-white px-8 py-4 rounded-lg text-[15px] font-extrabold shadow-[0_4px_20px_rgba(232,168,56,0.35)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(232,168,56,0.45)] transition-all border-none cursor-pointer mb-6" data-testid="btn-claim-offer">
              Claim Your 25% Attendee Discount →
            </button>
            <div className="max-w-xl mx-auto">
              <p className="text-[11px] text-white/35 leading-relaxed">
                Offer valid for new Everperform subscriptions only. 25% discount applies to the first 12 months of subscription fees. Must be activated before 30 June 2026. Minimum 12-month commitment. Standard pricing applies from month 13. Not combinable with other offers. Prices shown in AUD, exclusive of GST.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACTION PLAN */}
      <section className="bg-white px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-blue-700 mb-3">What Now?</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-3">Recommended Action Plan</motion.h2>
          </motion.div>

          <div className="flex flex-col gap-6">
            {[
              { num: "1", title: "Conduct a priority hazard assessment", desc: "Complete the 'People at Work' Survey or 'Prevention plans for psychosocial hazards' for your organisation. Use Everperform's platform to assess all 17 hazard dimensions." },
              { num: "2", title: "Consult and share at all levels", desc: "Meet with executive, managers and frontline team members to identify the top 5 psychosocial hazards in your specific work context. Document and share throughout your organisation." },
              { num: "3", title: "Support your managers", desc: "Enable managers to have better, frequent conversations with their people in a supportive and empathetic way. The research is clear — the quality of these conversations is the most important thing." },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 bg-gray-50 border border-gray-200 rounded-2xl p-6"
                data-testid={`action-step-${i}`}
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-xl font-extrabold">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-[15px] font-extrabold text-gray-950 mb-1">{step.title}</h3>
                  <p className="text-[13px] text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD CAPTURE FORM */}
      <section id="contact" className="bg-gray-50 px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-2xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.12em] uppercase text-blue-700 mb-3">Book a Time</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight leading-[1.15] mb-3">Help Your People Thrive</motion.h2>
            <motion.p variants={fadeUp} className="text-base text-gray-500 leading-relaxed">
              Everperform is on a mission to enable as many organisations as possible to become compliant and proactively manage wellbeing for their people. Book a time to discuss how we can help your team.
            </motion.p>
          </motion.div>

          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-blue-200 rounded-2xl p-10 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <span className="text-3xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-3">Thank You!</h3>
              <p className="text-base text-gray-600 leading-relaxed" data-testid="text-success-message">
                The Everperform team will be in touch within 48 hours to arrange your consultation and help you get started on your compliance journey.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              {formError && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-5" role="alert" data-testid="form-error">
                  <p className="text-sm text-red-700 font-semibold">{formError}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="offer-full-name" className="block text-[13px] font-semibold text-gray-700 mb-1.5">Full Name *</label>
                  <input
                    id="offer-full-name"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={e => setFormData(p => ({ ...p, fullName: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    data-testid="input-full-name"
                  />
                </div>
                <div>
                  <label htmlFor="offer-email" className="block text-[13px] font-semibold text-gray-700 mb-1.5">Email Address *</label>
                  <input
                    id="offer-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    data-testid="input-email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="offer-organisation" className="block text-[13px] font-semibold text-gray-700 mb-1.5">Organisation *</label>
                  <input
                    id="offer-organisation"
                    type="text"
                    required
                    value={formData.organisation}
                    onChange={e => setFormData(p => ({ ...p, organisation: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    data-testid="input-organisation"
                  />
                </div>
                <div>
                  <label htmlFor="offer-role" className="block text-[13px] font-semibold text-gray-700 mb-1.5">Role / Title</label>
                  <input
                    id="offer-role"
                    type="text"
                    value={formData.roleTitle}
                    onChange={e => setFormData(p => ({ ...p, roleTitle: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    data-testid="input-role"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="offer-team-size" className="block text-[13px] font-semibold text-gray-700 mb-1.5">Team Size *</label>
                <select
                  id="offer-team-size"
                  required
                  value={formData.teamSize}
                  onChange={e => setFormData(p => ({ ...p, teamSize: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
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
                      className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer transition-all text-sm ${formData.primaryInterest.includes(interest) ? "border-blue-400 bg-blue-50 text-blue-800" : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"}`}
                      data-testid={`checkbox-interest-${interest.replace(/\s/g, "-").toLowerCase()}`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.primaryInterest.includes(interest)}
                        onChange={() => handleInterestToggle(interest)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${formData.primaryInterest.includes(interest) ? "border-blue-500 bg-blue-500" : "border-gray-300"}`}>
                        {formData.primaryInterest.includes(interest) && <span className="text-white text-xs font-bold">✓</span>}
                      </div>
                      {interest}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="offer-message" className="block text-[13px] font-semibold text-gray-700 mb-1.5">Message / Notes</label>
                <textarea
                  id="offer-message"
                  value={formData.message}
                  onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                  placeholder="Any specific challenges or questions about compliance?"
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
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
                  <span className="text-sm font-semibold text-gray-800">I&rsquo;d like to claim the 25% Attendee Discount</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-4 rounded-lg text-[15px] font-extrabold shadow-[0_4px_20px_rgba(59,91,219,0.3)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(59,91,219,0.4)] transition-all disabled:opacity-60 disabled:cursor-not-allowed border-none cursor-pointer"
                data-testid="btn-submit-form"
              >
                {submitting ? "Submitting..." : "Book a Time — Let's Help Your People Thrive"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* RESOURCES */}
      <section className="bg-white px-6 md:px-12 py-12 border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-blue-700 mb-6 text-center">Helpful Resources</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: "WorkSafe Victoria", desc: "Templates, codes of practice, and guidance on psychosocial hazards", link: "https://www.worksafe.vic.gov.au/psychological-health" },
              { title: "People at Work", desc: "Free psychosocial risk assessment survey for Australian businesses", link: "https://www.peopleatwork.gov.au" },
              { title: "Safe Work Australia", desc: "National legislation overview, penalties and infringement categories", link: "https://www.safeworkaustralia.gov.au" },
              { title: "Everperform Platform", desc: "Performance, engagement, and wellbeing data to identify risks early", link: "https://www.everperform.com" },
            ].map((resource, i) => (
              <a key={i} href={resource.link} target="_blank" rel="noopener noreferrer" className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition-all no-underline group" data-testid={`resource-link-${i}`}>
                <h4 className="text-sm font-extrabold text-gray-950 group-hover:text-blue-700 transition-colors mb-1">{resource.title}</h4>
                <p className="text-[12px] text-gray-500 leading-relaxed">{resource.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT EVERPERFORM */}
      <section className="bg-gray-50 px-6 md:px-12 py-12 border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <img src={logoIcon} alt="Everperform" className="h-10 w-10 mx-auto mb-4" />
          <p className="text-[15px] text-gray-600 leading-[1.8] max-w-2xl mx-auto mb-4">
            Everperform tracks wellbeing, engagement and performance in real time — giving the right support to the right person, at the right moment. Our platform combines compliance, insights and automation to solve every company&rsquo;s biggest challenge: safe, sustainable people performance.
          </p>
          <a href="https://www.everperform.com" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 font-semibold hover:text-blue-700 transition-colors" data-testid="link-everperform">
            www.everperform.com →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-12 py-8" style={{ background: "#1E1444" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logoIcon} alt="Everperform" className="h-6 w-6 opacity-60" />
            <span className="text-[12px] text-white/40">© {new Date().getFullYear()} Everperform Pty Ltd. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.everperform.com" target="_blank" rel="noopener noreferrer" className="text-[12px] text-white/40 hover:text-white/60 transition-colors no-underline">everperform.com</a>
            <span className="text-white/20">|</span>
            <a href="mailto:support@everperform.com" className="text-[12px] text-white/40 hover:text-white/60 transition-colors no-underline">support@everperform.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
