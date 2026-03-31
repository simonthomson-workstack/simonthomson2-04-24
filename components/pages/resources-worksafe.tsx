"use client";

import { useState, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Shield,
  Brain,
  Activity,
  Target,
  Users,
  TrendingUp,
  AlertTriangle,
  Eye,
  MessageSquare,
  ChevronRight,
  X,
  Zap,
  FileText,
  BarChart3,
  Heart,
  Clock,
  Scale,
  Ban,
  Frown,
  HelpCircle,
  UserX,
  Siren,
  Megaphone,
  Flame,
  Gauge,
  BatteryLow,
  HeartCrack,
  TrendingDown,
  DollarSign,
  Briefcase,
  ShieldAlert,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

interface Hazard {
  id: string;
  name: string;
  icon: typeof AlertTriangle;
  description: string;
  examples: string[];
  epDetection: string;
  epAction: string;
}

const hazards: Hazard[] = [
  {
    id: "aggression",
    name: "Aggression or Violence",
    icon: Siren,
    description: "Incidents in which a person is abused, threatened or assaulted in circumstances relating to their work.",
    examples: ["Physical assault or threats", "Verbal abuse or intimidation", "Customer aggression"],
    epDetection: "Pulse surveys detect fear, discomfort, and safety concerns. Sentiment analysis flags distress language patterns.",
    epAction: "Immediate manager alerts with guided response protocols. Escalation workflows trigger HR and safety officer notifications.",
  },
  {
    id: "bullying",
    name: "Bullying",
    icon: UserX,
    description: "Repeated, unreasonable behaviour directed at a person or group that creates a risk to health and safety.",
    examples: ["Persistent criticism or humiliation", "Exclusion from activities", "Spreading rumours or misinformation"],
    epDetection: "Continuous listening surfaces patterns of exclusion, disrespect, and interpersonal conflict through named insights.",
    epAction: "Managers receive conversation guides tailored to the specific signals. Full audit trail of actions taken.",
  },
  {
    id: "traumatic-events",
    name: "Exposure to Traumatic Events or Content",
    icon: HeartCrack,
    description: "Traumatic events may involve actual or perceived threats to life, experiencing or witnessing serious injuries or fatalities.",
    examples: ["Witnessing a serious injury", "Reviewing traumatic content", "Hearing others' traumatic stories"],
    epDetection: "Post-incident pulse checks automatically deployed. Wellbeing score tracking identifies delayed trauma responses.",
    epAction: "Triggered support pathways including EAP referrals. Manager guidance for sensitive follow-up conversations.",
  },
  {
    id: "gendered-violence",
    name: "Gendered Violence",
    icon: Ban,
    description: "Any behaviour directed at, or affecting, a person because of their sex, sexual orientation, gender or gender identity.",
    examples: ["Gender-based harassment", "Discriminatory behaviour", "Hostile work environment"],
    epDetection: "Demographic-aware analysis surfaces disparities in safety scores. Anonymous reporting channels capture sensitive concerns.",
    epAction: "Confidential escalation to HR with compliance documentation. System of record provides regulatory evidence.",
  },
  {
    id: "high-demands",
    name: "High Job Demands",
    icon: Flame,
    description: "Work involving sustained or repeated high physical, mental or emotional effort, or a combination of any of these.",
    examples: ["Excessive workload", "Unrealistic deadlines", "Sustained emotional labour"],
    epDetection: "Engagement and burnout indicators tracked continuously. Workload perception scores flagged when trending downward.",
    epAction: "Team-level workload insights for managers. Data-driven recommendations for resource reallocation.",
  },
  {
    id: "low-control",
    name: "Low Job Control",
    icon: Gauge,
    description: "Having little control or say over the work or aspects of the work, including how or when the job is done.",
    examples: ["No input on work methods", "Rigid scheduling", "Micromanagement"],
    epDetection: "Autonomy and empowerment dimensions measured in real-time. Individual-level insights surface disengagement signals.",
    epAction: "Manager coaching prompts to increase team autonomy. Leadership dashboards highlight control-related risk areas.",
  },
  {
    id: "low-demands",
    name: "Low Job Demands",
    icon: BatteryLow,
    description: "High or low physical, mental, or emotional effort that doesn't match capability or expectations.",
    examples: ["Understimulation", "Skills underutilisation", "Monotonous tasks"],
    epDetection: "Engagement tracking identifies boredom and disengagement patterns. EP Score components highlight underutilisation.",
    epAction: "Development opportunity recommendations. Manager prompts for growth and stretch assignment conversations.",
  },
  {
    id: "low-recognition",
    name: "Low Recognition and Reward",
    icon: Frown,
    description: "Where there is a low level or lack of acknowledgement, reward or recognition for an employee's contributions, achievements and efforts.",
    examples: ["Lack of feedback", "No acknowledgement of effort", "Inequitable rewards"],
    epDetection: "Recognition and value perception tracked across teams. Comparative analysis surfaces equity gaps between cohorts.",
    epAction: "Automated recognition prompts for managers. Team-level recognition gap reports with specific action suggestions.",
  },
  {
    id: "low-clarity",
    name: "Low Role Clarity",
    icon: HelpCircle,
    description: "Uncertainty about tasks and work standards, frequent changes, important task information unavailable, or conflicting roles and expectations.",
    examples: ["Unclear expectations", "Conflicting instructions", "Frequent restructuring"],
    epDetection: "Role clarity dimension scores tracked individually. Organisational change impact monitored in real-time.",
    epAction: "Manager guidance for role clarification conversations. Team alignment tools and clarity checkpoints.",
  },
  {
    id: "poor-environment",
    name: "Poor Environmental Conditions",
    icon: AlertTriangle,
    description: "Exposure to poor quality or hazardous working environments or conditions.",
    examples: ["Unsafe physical workspace", "Excessive noise or temperature", "Inadequate equipment"],
    epDetection: "Environmental satisfaction tracked through targeted pulse questions. Facility-specific risk patterns identified.",
    epAction: "Location-based risk reports for facilities management. Automated escalation to WHS officers.",
  },
  {
    id: "poor-change",
    name: "Poor Organisational Change Management",
    icon: Activity,
    description: "Situations where people in positions of authority do not apply processes fairly, relevant employees are not given necessary information, or employees are not treated with dignity and respect.",
    examples: ["Lack of consultation", "Poor communication of changes", "Unfair decision-making processes"],
    epDetection: "Change impact pulse surveys deployed pre and post restructure. Trust and fairness indices monitored continuously.",
    epAction: "Change readiness dashboards for leadership. Guided communication plans and feedback loop facilitation.",
  },
  {
    id: "poor-justice",
    name: "Poor Organisational Justice",
    icon: Scale,
    description: "When employees do not have adequate practical/emotional support from supervisors, information/training to support their work performance, or tools and resources to do their job.",
    examples: ["Unfair resource allocation", "Biased treatment", "Lack of procedural fairness"],
    epDetection: "Fairness and equity perception tracked at team and division level. Named insights reveal specific justice concerns.",
    epAction: "Leadership reports highlighting fairness gaps. Policy review recommendations based on aggregate signals.",
  },
  {
    id: "poor-support",
    name: "Poor Support",
    icon: Users,
    description: "Poor practical assistance and emotional support from supervisors, managers and co-workers.",
    examples: ["Absent or unhelpful management", "Isolation from colleagues", "No mentoring or guidance"],
    epDetection: "Manager effectiveness and support scores measured continuously. Team cohesion indicators tracked in real-time.",
    epAction: "Manager-specific coaching prompts and development recommendations. Team connection intervention suggestions.",
  },
  {
    id: "poor-relationships",
    name: "Poor Workplace Relationships",
    icon: MessageSquare,
    description: "Interactions in the workplace that might be harmful. These can start with low-intensity incivility. If unaddressed, they can escalate into more harmful interactions.",
    examples: ["Interpersonal conflict", "Low-level incivility", "Toxic team dynamics"],
    epDetection: "Relationship quality dimensions track interpersonal dynamics. Early warning signals surface before escalation.",
    epAction: "Conversation guides for difficult team dynamics. Mediation triggers and escalation protocols.",
  },
  {
    id: "remote-isolated",
    name: "Remote or Isolated Work",
    icon: Target,
    description: "Remote work at locations where access to resources and communications is difficult, travel times may be lengthy, there are no/few other people around.",
    examples: ["Geographic isolation", "Working alone", "Limited access to support"],
    epDetection: "Remote worker wellbeing tracked specifically. Connection and isolation indicators monitored for distributed teams.",
    epAction: "Remote-specific check-in prompts for managers. Virtual connection recommendations and support pathways.",
  },
  {
    id: "sexual-harassment",
    name: "Sexual Harassment",
    icon: ShieldAlert,
    description: "A person sexually harasses another person if they make an unwelcome sexual advance/request for sexual favours, or engage in other unwelcome conduct of a sexual nature.",
    examples: ["Unwanted advances", "Inappropriate comments", "Hostile sexual behaviour"],
    epDetection: "Safety and respect dimensions surface concerns through confidential channels. Pattern analysis across teams and timeframes.",
    epAction: "Confidential escalation with full compliance documentation. Regulatory-ready evidence packs for investigation support.",
  },
];

interface Outcome {
  id: string;
  name: string;
  icon: typeof TrendingUp;
  color: string;
  description: string;
}

const leadingTo: Outcome[] = [
  { id: "stress", name: "Increased Stress", icon: Flame, color: "text-red-400", description: "Chronic workplace stress from sustained exposure to psychosocial hazards" },
  { id: "fatigue", name: "Fatigue", icon: BatteryLow, color: "text-amber-400", description: "Mental and physical exhaustion reducing capacity and increasing error risk" },
  { id: "burnout", name: "Burnout", icon: HeartCrack, color: "text-orange-400", description: "Complete depletion of emotional, physical and mental resources" },
  { id: "engagement", name: "Reduced Engagement", icon: TrendingDown, color: "text-violet-400", description: "Withdrawal from work, colleagues and organisational goals" },
  { id: "motivation", name: "Reduced Motivation", icon: Gauge, color: "text-blue-400", description: "Loss of drive, purpose and commitment to work" },
  { id: "productivity", name: "Reduced Productivity", icon: BarChart3, color: "text-cyan-400", description: "Decreased output, quality and effectiveness" },
];

const resultingIn = [
  { id: "psych-injury", name: "Psychological Injuries and Illness", icon: Brain, color: "text-red-500", description: "Anxiety, depression, PTSD, and other mental health conditions directly caused by work" },
  { id: "physical-injury", name: "Physical Injuries and Disorders", icon: Heart, color: "text-rose-400", description: "Musculoskeletal conditions, cardiovascular problems, and immune system impacts from chronic stress" },
  { id: "business-loss", name: "Safety Incidents, Business Losses and Increased Turnover", icon: DollarSign, color: "text-amber-500", description: "Workplace incidents, regrettable departures, lost productivity, and reputational damage" },
  { id: "workers-comp", name: "Increased Workers' Compensation Claims", icon: Briefcase, color: "text-violet-500", description: "Rising claim frequency, duration, and cost — averaging $502K per mental health claim" },
];

const epPhases = [
  {
    id: "detect",
    title: "Everperform Surfaces Early Warning Signals",
    subtitle: "Detect",
    icon: Eye,
    color: "from-violet-600 to-purple-500",
    textColor: "text-violet-400",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
    description: "Continuous listening replaces episodic surveys. AI-driven analysis surfaces individual and team-level risk signals across all 16 psychosocial hazard dimensions in real-time.",
    capabilities: [
      "Named, individual-level hazard identification",
      "Team and division-level risk heat maps",
      "Trend analysis with early warning thresholds",
      "Continuous monitoring — not annual surveys",
    ],
  },
  {
    id: "alert",
    title: "Alerting Business & Managers for Intervention",
    subtitle: "Direct",
    icon: MessageSquare,
    color: "from-cyan-600 to-blue-500",
    textColor: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
    description: "When risks are detected, the right people are informed at the right time with the context they need to act. Managers receive guided conversation prompts, not just data.",
    capabilities: [
      "Real-time manager alerts with conversation guides",
      "Executive dashboards with division-level oversight",
      "Escalation workflows for critical risk situations",
      "Board-ready compliance reporting",
    ],
  },
  {
    id: "act",
    title: "Enabling Support and Action Which Mitigates Risk",
    subtitle: "Act",
    icon: Shield,
    color: "from-emerald-600 to-green-500",
    textColor: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    description: "Every action is documented, creating a defensible system of record. From the initial signal to the manager conversation to the resolution — fully traceable and auditable.",
    capabilities: [
      "Guided mitigation actions for each hazard type",
      "Full audit trail — every signal, conversation and action",
      "Regulator-ready evidence packs (WorkSafe aligned)",
      "System of record for PCBU and director obligations",
    ],
  },
];

export default function ResourcesWorksafe() {
  const [selectedHazard, setSelectedHazard] = useState<Hazard | null>(null);
  const [activePhase, setActivePhase] = useState<string>("detect");
  const [hoveredOutcome, setHoveredOutcome] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white overflow-x-hidden">
      <nav className="sticky top-0 z-50 bg-[#0a0e17]/80 backdrop-blur-xl border-b border-white/[0.06]" data-testid="nav-worksafe">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <img src="/assets/Everperform_Logo_White_&_Trans_1774342713551.png" alt="Everperform" className="h-5 md:h-6 w-auto" data-testid="img-ep-logo" />
            </Link>
            <div className="w-px h-8 bg-white/15" />
            <span className="text-xs text-white/40 hidden sm:block">Resources</span>
            <ChevronRight className="h-3 w-3 text-white/20 hidden sm:block" />
            <span className="text-xs text-white/60 hidden sm:block">WorkSafe Framework</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => document.getElementById("framework")?.scrollIntoView({ behavior: "smooth" })} className="text-sm font-medium text-white/50 hover:text-white transition-colors" data-testid="nav-framework">Framework</button>
            <button onClick={() => document.getElementById("hazards")?.scrollIntoView({ behavior: "smooth" })} className="text-sm font-medium text-white/50 hover:text-white transition-colors" data-testid="nav-hazards">Hazards</button>
            <button onClick={() => document.getElementById("everperform")?.scrollIntoView({ behavior: "smooth" })} className="text-sm font-medium text-white/50 hover:text-white transition-colors" data-testid="nav-everperform">Everperform</button>
            <Link href="/demo">
              <Button size="sm" className="gap-1.5 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 border-0" data-testid="button-nav-demo">
                Book a Demo <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden py-20 md:py-28" data-testid="section-hero">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.12)_0%,transparent_70%)]" />
          <div className="absolute bottom-0 right-1/4 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1000px] mx-auto px-6 md:px-12 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-5 py-2 mb-8">
              <Shield className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-bold tracking-[0.1em] uppercase text-amber-400">WorkSafe Victoria Framework</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6" data-testid="text-hero-headline">
              Psychosocial Hazards{" "}
              <span className="bg-gradient-to-r from-amber-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Interactive Model
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-base md:text-lg text-white/50 leading-relaxed max-w-3xl mx-auto mb-4">
              Understanding the WorkSafe Victoria framework for managing psychosocial hazards — and how Everperform provides the continuous intelligence layer that turns compliance obligation into proactive workforce protection.
            </motion.p>
            <motion.p variants={fadeUp} className="text-sm text-white/30 mb-10">
              Based on the <a href="https://www.worksafe.vic.gov.au/psychological-health" target="_blank" rel="noopener noreferrer" className="text-amber-400/60 hover:text-amber-400 underline underline-offset-2 transition-colors">WorkSafe Victoria Psychological Health</a> guidance
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="gap-2 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 border-0 text-white px-8"
                onClick={() => document.getElementById("framework")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="button-explore"
              >
                Explore the Framework <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="framework" className="relative py-20 md:py-28" data-testid="section-framework">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-amber-400 mb-3">WorkSafe Victoria Framework</motion.p>
            <motion.div variants={fadeUp} className="flex items-start mb-6">
              <img
                src="/assets/worksafe-logo.png"
                alt="WorkSafe Victoria"
                className="w-44 md:w-56 h-auto drop-shadow-lg shrink-0"
              />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4 mt-[-118px]" data-testid="text-framework-heading">
              From Hazard to Harm
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed max-w-3xl mx-auto">
              WorkSafe Victoria identifies 16 psychosocial hazards that, left unmanaged, lead to declining workforce health and ultimately result in injuries, claims, and business loss. This is the pathway Everperform interrupts.
            </motion.p>
          </motion.div>

          <div className="relative">
            <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_auto_1fr_auto_1fr] gap-4 lg:gap-3 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border-2 border-amber-400/60 bg-white/[0.95] dark:bg-white/[0.95]"
              >
                <div className="bg-amber-400 px-5 py-3 rounded-t-[14px]">
                  <p className="text-xs font-extrabold tracking-[0.15em] uppercase text-amber-900">Exposure to Psychosocial Hazards</p>
                </div>
                <div className="grid grid-cols-2 gap-1.5 p-3">
                  {hazards.map((h) => {
                    const Icon = h.icon;
                    return (
                      <button
                        key={h.id}
                        onClick={() => setSelectedHazard(h)}
                        className="flex items-center gap-2 text-left px-2.5 py-2 rounded-lg hover:bg-amber-50 border border-transparent hover:border-amber-300 transition-all group cursor-pointer"
                        data-testid={`hazard-${h.id}`}
                      >
                        <div className="w-6 h-6 rounded-md bg-amber-100 flex items-center justify-center shrink-0 group-hover:bg-amber-200 transition-colors">
                          <Icon className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                        </div>
                        <span className="text-[11px] font-medium text-slate-700 group-hover:text-amber-800 leading-tight transition-colors">{h.name}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              <div className="hidden lg:flex flex-col items-center justify-center gap-1 py-8">
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="flex items-center"
                >
                  <div className="w-8 h-[3px] bg-gradient-to-r from-amber-400 to-red-400 rounded-full" />
                  <div className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-red-400" />
                </motion.div>
              </div>
              <div className="lg:hidden flex items-center justify-center py-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-[3px] bg-gradient-to-r from-amber-400 to-red-400 rounded-full" />
                  <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[8px] border-t-red-400" />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="rounded-2xl overflow-hidden border-2 border-red-400/60 bg-white/[0.95] dark:bg-white/[0.95]"
              >
                <div className="bg-red-400 px-5 py-3">
                  <p className="text-xs font-extrabold tracking-[0.15em] uppercase text-white">Leading To</p>
                </div>
                <div className="p-3 space-y-1.5">
                  {leadingTo.map((outcome) => {
                    const Icon = outcome.icon;
                    return (
                      <div
                        key={outcome.id}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-50 transition-all cursor-default group"
                        onMouseEnter={() => setHoveredOutcome(outcome.id)}
                        onMouseLeave={() => setHoveredOutcome(null)}
                        data-testid={`outcome-${outcome.id}`}
                      >
                        <div className="w-7 h-7 rounded-md bg-red-100 flex items-center justify-center shrink-0 group-hover:bg-red-200 transition-colors">
                          <Icon className="h-4 w-4 text-red-500 shrink-0" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-700">{outcome.name}</p>
                          <AnimatePresence>
                            {hoveredOutcome === outcome.id && (
                              <motion.p
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="text-[11px] text-slate-500 mt-0.5 leading-relaxed"
                              >
                                {outcome.description}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              <div className="hidden lg:flex flex-col items-center justify-center gap-1 py-8">
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="flex items-center"
                >
                  <div className="w-8 h-[3px] bg-gradient-to-r from-red-400 to-rose-500 rounded-full" />
                  <div className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-rose-500" />
                </motion.div>
              </div>
              <div className="lg:hidden flex items-center justify-center py-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-[3px] bg-gradient-to-r from-red-400 to-rose-500 rounded-full" />
                  <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[8px] border-t-rose-500" />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="rounded-2xl overflow-hidden border-2 border-rose-500/60 bg-white/[0.95] dark:bg-white/[0.95]"
              >
                <div className="bg-rose-500 px-5 py-3">
                  <p className="text-xs font-extrabold tracking-[0.15em] uppercase text-white">Resulting In</p>
                </div>
                <div className="p-3 space-y-1.5">
                  {resultingIn.map((result) => {
                    const Icon = result.icon;
                    return (
                      <div
                        key={result.id}
                        className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-rose-50 transition-all group"
                        data-testid={`result-${result.id}`}
                      >
                        <div className="w-7 h-7 rounded-md bg-rose-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-rose-200 transition-colors">
                          <Icon className="h-4 w-4 text-rose-500 shrink-0" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-700">{result.name}</p>
                          <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">{result.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            <div className="mt-8 relative">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="flex flex-col items-center gap-2 mb-2"
              >
                <div className="flex items-center gap-3 w-full max-w-2xl mx-auto">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-500/40 to-red-500/60" />
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                    className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-4 py-1.5"
                  >
                    <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
                    <span className="text-[11px] font-bold text-red-400 uppercase tracking-wider">Without intervention, harm follows</span>
                    <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
                  </motion.div>
                  <div className="flex-1 h-px bg-gradient-to-r from-red-500/60 via-red-500/40 to-transparent" />
                </div>

                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.4 }}
                  className="w-px h-8 bg-gradient-to-b from-red-500/40 to-emerald-500/40 origin-top"
                />

                <motion.div
                  initial={{ scale: 0, rotate: -10 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.0, type: "spring", stiffness: 150, damping: 12 }}
                  className="flex items-center gap-3 bg-gradient-to-r from-violet-600/20 via-cyan-500/20 to-emerald-500/20 border border-emerald-500/30 rounded-full px-5 py-2"
                >
                  <Shield className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Everperform Intervenes Here</span>
                  <Shield className="h-4 w-4 text-emerald-400" />
                </motion.div>

                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2, duration: 0.3 }}
                  className="w-px h-6 bg-gradient-to-b from-emerald-500/40 to-violet-500/20 origin-top"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="relative overflow-hidden rounded-2xl border border-white/[0.08]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-violet-950 via-[#0c1a3a] to-emerald-950" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_50%,rgba(139,92,246,0.15),transparent_50%),radial-gradient(ellipse_at_50%_50%,rgba(6,182,212,0.12),transparent_50%),radial-gradient(ellipse_at_100%_50%,rgba(16,185,129,0.15),transparent_50%)]" />
                <motion.div
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.08),transparent_60%)]"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />

                <div className="relative z-10 p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
                    <div className="flex items-center gap-4">
                      <motion.div
                        animate={{ boxShadow: ["0 0 0 0 rgba(139,92,246,0.4)", "0 0 0 8px rgba(139,92,246,0)", "0 0 0 0 rgba(139,92,246,0.4)"] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shrink-0"
                      >
                        <img src="/assets/Everperform_Logo_White_&_Trans_1774342713551.png" alt="Everperform" className="h-6 w-auto" />
                      </motion.div>
                      <div>
                        <p className="text-base font-bold text-white">Detect. Direct. Act.</p>
                        <p className="text-xs text-white/40">Building signals and defence against harm — before hazards become injury</p>
                      </div>
                    </div>
                    <div className="md:ml-auto flex items-center gap-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ delay: 1.4, duration: 1.2, ease: "easeOut" }}
                        className="h-1.5 rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 max-w-[200px] overflow-hidden"
                      />
                      <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider whitespace-nowrap">Risk Mitigated</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
                    {[
                      {
                        phase: "Detect",
                        num: "01",
                        icon: Eye,
                        gradient: "from-violet-500/20 to-violet-600/5",
                        borderColor: "border-violet-500/30",
                        iconBg: "bg-violet-500/20",
                        iconColor: "text-violet-400",
                        accentBar: "bg-gradient-to-r from-violet-500 to-violet-400",
                        glowColor: "rgba(139,92,246,0.3)",
                        tagline: "Surface Early Warning Signals",
                        description: "Continuous listening across all 16 psychosocial hazard dimensions. AI-driven analysis identifies individual and team-level risk in real-time — replacing periodic surveys with always-on intelligence.",
                        connects: "Hazard exposure is identified before it escalates",
                        delay: 0,
                      },
                      {
                        phase: "Direct",
                        num: "02",
                        icon: MessageSquare,
                        gradient: "from-cyan-500/20 to-cyan-600/5",
                        borderColor: "border-cyan-500/30",
                        iconBg: "bg-cyan-500/20",
                        iconColor: "text-cyan-400",
                        accentBar: "bg-gradient-to-r from-cyan-500 to-cyan-400",
                        glowColor: "rgba(6,182,212,0.3)",
                        tagline: "Alert & Guide Managers",
                        description: "The right people are informed at the right time with guided conversation prompts. Managers receive specific, actionable guidance — not just data. Escalation workflows ensure nothing is missed.",
                        connects: "Managers intervene with confidence and context",
                        delay: 0.2,
                      },
                      {
                        phase: "Act",
                        num: "03",
                        icon: Shield,
                        gradient: "from-emerald-500/20 to-emerald-600/5",
                        borderColor: "border-emerald-500/30",
                        iconBg: "bg-emerald-500/20",
                        iconColor: "text-emerald-400",
                        accentBar: "bg-gradient-to-r from-emerald-500 to-emerald-400",
                        glowColor: "rgba(16,185,129,0.3)",
                        tagline: "Enable Action & Evidence",
                        description: "Every action is documented in a defensible system of record. From signal to conversation to resolution — fully traceable, auditable, and regulator-ready for WorkSafe compliance.",
                        connects: "Harm is mitigated with a full audit trail",
                        delay: 0.4,
                      },
                    ].map((step, idx) => {
                      const StepIcon = step.icon;
                      return (
                        <motion.div
                          key={step.phase}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: step.delay + 0.9, duration: 0.5 }}
                          className={`relative rounded-xl border ${step.borderColor} bg-gradient-to-br ${step.gradient} backdrop-blur-sm overflow-hidden group`}
                        >
                          <div className={`h-1 ${step.accentBar}`} />
                          <div className="p-5">
                            <div className="flex items-start gap-3 mb-4">
                              <motion.div
                                animate={{ boxShadow: [`0 0 0 0 ${step.glowColor}`, `0 0 12px 2px ${step.glowColor}`, `0 0 0 0 ${step.glowColor}`] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: step.delay }}
                                className={`w-10 h-10 rounded-lg ${step.iconBg} flex items-center justify-center shrink-0`}
                              >
                                <StepIcon className={`h-5 w-5 ${step.iconColor}`} />
                              </motion.div>
                              <div>
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span className={`text-[10px] font-mono font-bold ${step.iconColor} opacity-60`}>{step.num}</span>
                                  <span className={`text-xs font-bold uppercase tracking-[0.12em] ${step.iconColor}`}>{step.phase}</span>
                                </div>
                                <p className="text-sm font-semibold text-white">{step.tagline}</p>
                              </div>
                            </div>
                            <p className="text-[12px] text-white/50 leading-relaxed mb-4">{step.description}</p>
                            <div className="flex items-center gap-2 pt-3 border-t border-white/[0.06]">
                              <CheckCircle className={`h-3.5 w-3.5 ${step.iconColor} shrink-0`} />
                              <span className="text-[11px] text-white/60 font-medium">{step.connects}</span>
                            </div>
                          </div>
                          {idx < 2 && (
                            <div className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2 z-20">
                              <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: step.delay + 1.2 }}
                                className="flex items-center"
                              >
                                <div className="w-3 h-[2px] bg-white/15 rounded-full" />
                                <div className="w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-white/15" />
                              </motion.div>
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.8 }}
                    className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-white/[0.06]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-amber-400" />
                        <span className="text-[10px] text-white/30">Hazards</span>
                      </div>
                      <ArrowRight className="h-3 w-3 text-white/15" />
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-violet-400" />
                        <span className="text-[10px] text-white/30">Detected</span>
                      </div>
                      <ArrowRight className="h-3 w-3 text-white/15" />
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-cyan-400" />
                        <span className="text-[10px] text-white/30">Directed</span>
                      </div>
                      <ArrowRight className="h-3 w-3 text-white/15" />
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span className="text-[10px] text-white/30">Acted</span>
                      </div>
                      <ArrowRight className="h-3 w-3 text-white/15" />
                      <div className="flex items-center gap-1">
                        <motion.div
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-emerald-400"
                        />
                        <span className="text-[10px] text-emerald-400 font-bold">Mitigated</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-white/25 italic">A defensible, regulator-ready system of record at every step</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedHazard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
            onClick={() => setSelectedHazard(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#111827] border border-white/[0.1] rounded-2xl p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <selectedHazard.icon className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-amber-400">Psychosocial Hazard</p>
                    <h3 className="text-lg font-bold text-white">{selectedHazard.name}</h3>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedHazard(null)}
                  className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.1] transition-all"
                  data-testid="button-close-hazard"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm text-white/50 leading-relaxed mb-6">{selectedHazard.description}</p>

              <div className="mb-6">
                <p className="text-xs font-bold tracking-[0.15em] uppercase text-white/30 mb-3">Examples</p>
                <div className="space-y-2">
                  {selectedHazard.examples.map((ex) => (
                    <div key={ex} className="flex items-center gap-2 text-sm text-white/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400/60 shrink-0" />
                      {ex}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Eye className="h-4 w-4 text-violet-400" />
                    <p className="text-xs font-bold tracking-[0.1em] uppercase text-violet-400">How Everperform Detects</p>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed">{selectedHazard.epDetection}</p>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="h-4 w-4 text-emerald-400" />
                    <p className="text-xs font-bold tracking-[0.1em] uppercase text-emerald-400">How Everperform Enables Action</p>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed">{selectedHazard.epAction}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="hazards" className="relative py-20 md:py-28" data-testid="section-hazards">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(245,158,11,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-amber-400 mb-3">16 Psychosocial Hazards</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-hazards-heading">
              Explore Each Hazard
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed max-w-3xl mx-auto">
              Click any hazard to see its definition, examples, and how Everperform detects and addresses it. Based on the WorkSafe Victoria and Comcare Managing Psychosocial Hazards at Work Code of Practice.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {hazards.map((hazard, i) => {
              const Icon = hazard.icon;
              return (
                <motion.button
                  key={hazard.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setSelectedHazard(hazard)}
                  className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-5 text-left hover:bg-amber-500/10 hover:border-amber-500/20 transition-all group cursor-pointer"
                  data-testid={`hazard-card-${hazard.id}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-3 group-hover:bg-amber-500/20 transition-colors">
                    <Icon className="h-5 w-5 text-amber-400" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1.5 group-hover:text-amber-100 transition-colors">{hazard.name}</h3>
                  <p className="text-[11px] text-white/40 leading-relaxed line-clamp-2">{hazard.description}</p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="everperform" className="relative py-20 md:py-28" data-testid="section-everperform">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.1)_0%,transparent_70%)]" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-violet-400 mb-3">The Everperform Approach</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-ep-heading">
              Detect. Direct. Act.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed max-w-3xl mx-auto">
              Everperform provides the continuous intelligence layer that transforms WorkSafe compliance from a reactive obligation into a proactive system of workforce protection.
            </motion.p>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-3 mb-12">
            {epPhases.map((phase) => {
              const Icon = phase.icon;
              return (
                <button
                  key={phase.id}
                  onClick={() => setActivePhase(phase.id)}
                  className={`flex items-center gap-3 px-6 py-3 rounded-xl border transition-all ${
                    activePhase === phase.id
                      ? `${phase.bgColor} ${phase.borderColor} ${phase.textColor}`
                      : "bg-white/[0.03] border-white/[0.06] text-white/40 hover:bg-white/[0.06]"
                  }`}
                  data-testid={`phase-${phase.id}`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-sm font-bold">{phase.subtitle}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {epPhases.filter(p => p.id === activePhase).map((phase) => {
              const Icon = phase.icon;
              return (
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="max-w-[1000px] mx-auto"
                >
                  <div className={`bg-white/[0.04] border ${phase.borderColor} rounded-2xl p-8 md:p-10`}>
                    <div className="flex items-start gap-4 mb-8">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${phase.color} flex items-center justify-center shrink-0 shadow-lg`}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{phase.title}</h3>
                        <p className="text-sm text-white/50 leading-relaxed">{phase.description}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {phase.capabilities.map((cap) => (
                        <div key={cap} className="flex items-start gap-3 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                          <CheckCircle className={`h-5 w-5 ${phase.textColor} shrink-0 mt-0.5`} />
                          <span className="text-sm text-white/60">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </section>

      <section className="relative py-20 md:py-28" data-testid="section-system-of-record">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-emerald-400 mb-3">System of Record</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-sor-heading">
              From Signal to Evidence
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed max-w-3xl mx-auto">
              Every signal detected, every manager conversation guided, every action taken — fully documented and auditable. When WorkSafe asks "what did you do?", you have the answer.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-b from-violet-600/5 via-cyan-500/5 to-emerald-500/5 rounded-3xl" />
            <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { step: "1", title: "Signal Detected", desc: "Continuous listening surfaces a hazard signal from a team member's responses", icon: Eye, color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
                { step: "2", title: "Manager Informed", desc: "The relevant manager receives an alert with context and a guided conversation prompt", icon: MessageSquare, color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
                { step: "3", title: "Action Taken", desc: "Manager has the conversation, records the outcome, and follows the recommended action", icon: Shield, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
                { step: "4", title: "Evidence Created", desc: "Full audit trail: signal → alert → conversation → action → outcome. Regulator-ready.", icon: FileText, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 }}
                    className={`${item.bg} border ${item.border} rounded-2xl p-6 text-center`}
                  >
                    <div className="w-8 h-8 rounded-full bg-white/[0.1] flex items-center justify-center mx-auto mb-3">
                      <span className="text-sm font-bold text-white/60">{item.step}</span>
                    </div>
                    <Icon className={`h-6 w-6 ${item.color} mx-auto mb-3`} />
                    <h4 className="text-sm font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-[11px] text-white/40 leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 md:py-28" data-testid="section-cta">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.08)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-violet-400 mb-3">Get Started</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-cta-heading">
              Ready to Protect Your People?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-10">
              See how Everperform turns WorkSafe compliance from a reactive obligation into a proactive advantage. Book a demo to explore the platform with your team.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/demo">
                <Button size="lg" className="gap-2 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 border-0 text-white px-8" data-testid="button-cta-demo">
                  Book a Demo <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/resources/psychosocial-safety">
                <Button size="lg" variant="outline" className="gap-2 backdrop-blur-md bg-white/[0.05] text-white border-white/[0.15] hover:bg-white/[0.1]" data-testid="button-cta-resources">
                  Psychosocial Safety Centre
                </Button>
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-10 flex items-center justify-center gap-6">
              <img src="/assets/Everperform_Logo_White_&_Trans_1774342713551.png" alt="Everperform" className="h-5 w-auto opacity-40" />
            </motion.div>
            <motion.p variants={fadeUp} className="text-[10px] text-white/20 mt-6">
              Based on the <a href="https://www.worksafe.vic.gov.au/psychological-health" target="_blank" rel="noopener noreferrer" className="hover:text-white/40 transition-colors underline">WorkSafe Victoria</a> framework for managing psychosocial hazards at work.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
