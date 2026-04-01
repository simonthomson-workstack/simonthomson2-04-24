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
  ClipboardCheck,
  Search,
  BookOpen,
  Building2,
  ExternalLink,
  ChevronDown,
  ShieldCheck,
  ListChecks,
} from "lucide-react";
import Link from "next/link";
import { Navigation } from "@/components/navigation";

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
  const [activeHub, setActiveHub] = useState<string>("controls");
  const [expandedControl, setExpandedControl] = useState<string | null>(null);
  const [hoveredOutcome, setHoveredOutcome] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white overflow-x-hidden">
      <Navigation />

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
            <motion.div variants={fadeUp} className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-6">
              <img
                src="/assets/worksafe-logo.png"
                alt="WorkSafe Victoria"
                className="w-28 md:w-44 h-auto drop-shadow-lg shrink-0"
              />
              <h2 className="text-3xl md:text-5xl font-bold" data-testid="text-framework-heading">
                From Hazard to Harm
              </h2>
            </motion.div>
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

                <div className="relative z-10 p-6 md:p-8 pt-[0px] pb-[0px] mt-[-5px] mb-[-5px]">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
                    <div className="flex items-center gap-5">
                      <img src="/assets/Everperform_Logo_-_White_on_Trans_1774948721482.png" alt="Everperform" className="h-8 md:h-10 w-auto shrink-0" />
                      <div>
                        <p className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">Detect. Direct. Act.</p>
                        <p className="text-xs text-white/40 mt-1">Building signals and defence against harm — before hazards become injury</p>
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
                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-amber-400" />
                        <span className="text-sm font-medium text-white/50">Hazards</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-white/25" />
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-violet-400" />
                        <span className="text-sm font-medium text-white/50">Detected</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-white/25" />
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-cyan-400" />
                        <span className="text-sm font-medium text-white/50">Directed</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-white/25" />
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-emerald-400" />
                        <span className="text-sm font-medium text-white/50">Acted</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-white/25" />
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-3 h-3 rounded-full bg-emerald-400"
                        />
                        <span className="text-sm font-bold text-emerald-400">Mitigated</span>
                      </div>
                    </div>
                    <p className="text-sm text-white/30 italic">A defensible, regulator-ready system of record at every step</p>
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

      <section id="hub" className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-hub">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-cyan-400 mb-3">WorkSafe Resource Directory</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-hub-heading">
              Psychosocial Safety Hub
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed max-w-3xl mx-auto">
              Practical tools, risk controls, and compliance resources drawn from WorkSafe Victoria's guidance — organised by topic for quick reference.
            </motion.p>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-12" role="tablist" aria-label="Psychosocial Safety Hub topics">
            {[
              { id: "controls", label: "Risk Controls", icon: ShieldCheck },
              { id: "identification", label: "Hazard Identification", icon: Search },
              { id: "assessment", label: "Assessment Tools", icon: ClipboardCheck },
              { id: "obligations", label: "Employer Obligations", icon: ListChecks },
              { id: "guides", label: "Industry Guides", icon: Building2 },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  id={`hub-tab-${tab.id}`}
                  aria-selected={activeHub === tab.id}
                  aria-controls={`hub-panel-${tab.id}`}
                  onClick={() => { setActiveHub(tab.id); setExpandedControl(null); }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-semibold transition-all ${
                    activeHub === tab.id
                      ? "bg-cyan-500/15 border-cyan-500/30 text-cyan-300"
                      : "bg-white/[0.03] border-white/[0.06] text-white/40 hover:bg-white/[0.06] hover:text-white/60"
                  }`}
                  data-testid={`hub-tab-${tab.id}`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {activeHub === "controls" && (
              <motion.div
                key="controls"
                role="tabpanel"
                id="hub-panel-controls"
                aria-labelledby="hub-tab-controls"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="max-w-[1100px] mx-auto"
              >
                <p className="text-sm text-white/40 mb-6 text-center">
                  Example risk controls for each psychosocial hazard, from WorkSafe Victoria's Compliance Code Appendix C.
                </p>
                <div className="space-y-2">
                  {[
                    {
                      id: "ctrl-high-demands",
                      hazard: "High Job Demands",
                      icon: Flame,
                      color: "text-red-400",
                      borderColor: "border-red-400/20",
                      controls: [
                        "Design or re-design roles to identify and reduce sources of high job demands",
                        "Regular workforce planning to identify gaps in workload, skill mix, and resourcing",
                        "Provide adequate time to complete tasks within allocated hours; consult on timing and pace",
                        "Design rosters to reduce fatigue risk with adequate breaks between shifts",
                        "Monitor actual hours worked and overtime; intervene to prevent burnout",
                        "Distribute tasks equitably — avoid repeatedly assigning high-demand work to the same people",
                        "Support regular breaks for emotionally demanding or high-concentration roles",
                        "Provide clinical supervision for employees exposed to high emotional demands",
                      ],
                    },
                    {
                      id: "ctrl-aggression",
                      hazard: "Aggression or Violence",
                      icon: Siren,
                      color: "text-orange-400",
                      borderColor: "border-orange-400/20",
                      controls: [
                        "Eliminate high-risk tasks using technology where possible (e.g., online complaint lodgement)",
                        "Design workplace to separate employees from public — barriers, screens, secure areas",
                        "Design work to avoid employees working alone, particularly for higher-risk shifts",
                        "Clearly communicate zero-tolerance policies to clients and customers",
                        "Install and test duress alarm systems and communication devices",
                        "Develop incident reporting systems; encourage reporting, not acceptance as 'normal'",
                        "Provide post-incident support — psychological first aid, EAP referrals",
                        "Train employees in de-escalation, situational risk assessment, and emotional regulation",
                      ],
                    },
                    {
                      id: "ctrl-support",
                      hazard: "Poor Support",
                      icon: Users,
                      color: "text-blue-400",
                      borderColor: "border-blue-400/20",
                      controls: [
                        "Ensure supervisors are accessible and equipped to provide practical and emotional support",
                        "Implement structured processes for onboarding new, young, and migrant employees",
                        "Provide adequate tools, equipment, and resources for employees to do their job",
                        "Train supervisors on recognising signs of distress and responding appropriately",
                        "Regular one-on-one check-ins between managers and direct reports",
                        "Create peer support networks and mentoring programs",
                      ],
                    },
                    {
                      id: "ctrl-change",
                      hazard: "Poor Organisational Change Management",
                      icon: Activity,
                      color: "text-violet-400",
                      borderColor: "border-violet-400/20",
                      controls: [
                        "Consult employees before implementing major workplace changes",
                        "Communicate changes clearly — purpose, timeline, and impact on roles",
                        "Allow adequate time and training for employees to adjust to new tasks or roles",
                        "Monitor employee wellbeing during and after change periods",
                        "Provide clear expectations and responsibilities following any restructure",
                        "Use change-readiness assessments before rolling out significant changes",
                      ],
                    },
                    {
                      id: "ctrl-justice",
                      hazard: "Poor Organisational Justice",
                      icon: Scale,
                      color: "text-emerald-400",
                      borderColor: "border-emerald-400/20",
                      controls: [
                        "Apply policies and procedures consistently across all employees",
                        "Ensure decisions about work and resources are fair and transparent",
                        "Share information openly — avoid withholding key information from employees",
                        "Manage underperformance and harmful behaviours effectively and in a timely manner",
                        "Treat all employees with dignity and respect in every interaction",
                        "Provide clear and accessible grievance and appeals mechanisms",
                      ],
                    },
                    {
                      id: "ctrl-clarity",
                      hazard: "Low Role Clarity",
                      icon: HelpCircle,
                      color: "text-amber-400",
                      borderColor: "border-amber-400/20",
                      controls: [
                        "Provide clear, written position descriptions with defined responsibilities",
                        "Ensure task allocation doesn't create conflicting expectations between managers",
                        "Regularly communicate priorities and performance standards",
                        "When roles change, clearly outline new expectations and provide transition support",
                        "Ensure employees know who to go to for information and decisions",
                      ],
                    },
                  ].map((ctrl) => {
                    const Icon = ctrl.icon;
                    const isOpen = expandedControl === ctrl.id;
                    return (
                      <motion.div key={ctrl.id} layout>
                        <button
                          aria-expanded={isOpen}
                          aria-controls={`ctrl-panel-${ctrl.id}`}
                          onClick={() => setExpandedControl(isOpen ? null : ctrl.id)}
                          className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border transition-all text-left ${
                            isOpen
                              ? `bg-white/[0.06] ${ctrl.borderColor}`
                              : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.05]"
                          }`}
                        >
                          <div className={`w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0`}>
                            <Icon className={`h-4 w-4 ${ctrl.color}`} />
                          </div>
                          <span className={`text-sm font-semibold flex-1 ${isOpen ? "text-white" : "text-white/70"}`}>{ctrl.hazard}</span>
                          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                            <ChevronDown className="h-4 w-4 text-white/30" />
                          </motion.div>
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              id={`ctrl-panel-${ctrl.id}`}
                              role="region"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 px-5 py-4">
                                {ctrl.controls.map((c, ci) => (
                                  <div key={ci} className="flex items-start gap-2.5 bg-white/[0.02] border border-white/[0.04] rounded-lg p-3">
                                    <CheckCircle className={`h-4 w-4 ${ctrl.color} shrink-0 mt-0.5`} />
                                    <span className="text-xs text-white/55 leading-relaxed">{c}</span>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
                <div className="mt-6 text-center">
                  <a
                    href="https://www.worksafe.vic.gov.au/compliance-code-psychological-health-appendix-c-examples-psychosocial-hazards-and-risk-controls"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-cyan-400/70 hover:text-cyan-300 transition-colors"
                  >
                    View full Compliance Code Appendix C on WorkSafe Victoria <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>
            )}

            {activeHub === "identification" && (
              <motion.div
                key="identification"
                role="tabpanel"
                id="hub-panel-identification"
                aria-labelledby="hub-tab-identification"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="max-w-[1100px] mx-auto"
              >
                <p className="text-sm text-white/40 mb-6 text-center">
                  A two-step process for identifying psychosocial hazards in your workplace, from WorkSafe Victoria's Hazard Identification Tool.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white/[0.04] border border-cyan-500/15 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold tracking-widest uppercase text-cyan-400">Step 1</p>
                        <h4 className="text-sm font-bold text-white">Review Internal Information</h4>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {[
                        "Sick leave and unplanned absence trends",
                        "Hazard, incident and injury report patterns",
                        "Records of hours worked (excessive/unusual)",
                        "Workers' compensation claims for psychological injuries",
                        "Employee complaints and investigation reports",
                        "Exit interview trends and turnover data",
                        "Employee Assistance Program usage reports",
                        "Productivity changes or declining KPIs",
                        "Previous survey or assessment results",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="h-3.5 w-3.5 text-cyan-400/60 shrink-0 mt-0.5" />
                          <span className="text-xs text-white/50 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white/[0.04] border border-violet-500/15 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center">
                        <Search className="h-5 w-5 text-violet-400" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold tracking-widest uppercase text-violet-400">Step 2</p>
                        <h4 className="text-sm font-bold text-white">Observe & Consult Employees</h4>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {[
                        "Are employees working under significant time pressure?",
                        "Do employees skip breaks to complete work?",
                        "Do employees have little say over how work is done?",
                        "Are there conflicting roles or unclear expectations?",
                        "Are supervisors unavailable for practical support?",
                        "Is important information withheld or not shared openly?",
                        "Do employees face aggression, threats, or violence?",
                        "Do employees work in remote or isolated conditions?",
                        "Are there concerns about environmental safety?",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Search className="h-3.5 w-3.5 text-violet-400/60 shrink-0 mt-0.5" />
                          <span className="text-xs text-white/50 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-amber-500/10 via-red-500/5 to-violet-500/10 border border-white/[0.08] rounded-2xl p-6">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1">If a Hazard is Identified</h4>
                      <p className="text-xs text-white/50 leading-relaxed">
                        A "Yes" response to any question indicates a psychosocial hazard may be present. You must assess the associated risks, implement controls to eliminate or reduce the risk (so far as is reasonably practicable), and document the steps taken using a Prevention Plan.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <a
                    href="https://www.worksafe.vic.gov.au/psychosocial-hazard-identification-tool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-cyan-400/70 hover:text-cyan-300 transition-colors"
                  >
                    Download the full Hazard Identification Tool from WorkSafe Victoria <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>
            )}

            {activeHub === "assessment" && (
              <motion.div
                key="assessment"
                role="tabpanel"
                id="hub-panel-assessment"
                aria-labelledby="hub-tab-assessment"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="max-w-[1100px] mx-auto"
              >
                <p className="text-sm text-white/40 mb-6 text-center">
                  Comparing validated psychosocial risk assessment tools available in Australia and internationally.
                </p>
                <div className="overflow-x-auto -mx-6 px-6">
                  <table className="w-full min-w-[700px] text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/[0.08]">
                        <th className="py-3 px-4 text-[10px] font-bold tracking-widest uppercase text-white/30"></th>
                        {["People at Work", "APHIRM Toolkit", "ADDRESS", "COPSOQ III"].map((t) => (
                          <th key={t} className="py-3 px-3 text-[10px] font-bold tracking-wider uppercase text-cyan-400 text-center">{t}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="text-xs text-white/50">
                      {[
                        { label: "Who uses it", vals: ["HR / OHS managers", "HR / OHS managers", "APS HR / OHS", "HR / OHS managers"] },
                        { label: "Methodology", vals: ["15-20 min survey", "15-20 min survey", "APS Census tool", "Short/medium/long versions"] },
                        { label: "Suitability", vals: ["All industries, 20+ employees", "All industries, 20+ employees", "APS organisations", "Any size organisation"] },
                        { label: "Benchmarking", vals: ["Yes", "Yes", "No", "Yes"], highlight: true },
                        { label: "Validated", vals: ["Yes", "Yes", "No", "Yes"], highlight: true },
                        { label: "Anonymous", vals: ["Yes", "Yes", "Configurable", "Yes"] },
                        { label: "Cost", vals: ["Free", "Free", "Free", "Free"] },
                      ].map((row) => (
                        <tr key={row.label} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                          <td className="py-3 px-4 text-xs font-semibold text-white/60">{row.label}</td>
                          {row.vals.map((v, vi) => (
                            <td key={vi} className={`py-3 px-3 text-center ${row.highlight && v === "Yes" ? "text-emerald-400 font-semibold" : row.highlight && v === "No" ? "text-red-400/60" : ""}`}>{v}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 text-center">
                  <a
                    href="https://www.worksafe.vic.gov.au/psychosocial-risk-assessment-tools"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-cyan-400/70 hover:text-cyan-300 transition-colors"
                  >
                    View full comparison on WorkSafe Victoria <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>
            )}

            {activeHub === "obligations" && (
              <motion.div
                key="obligations"
                role="tabpanel"
                id="hub-panel-obligations"
                aria-labelledby="hub-tab-obligations"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="max-w-[1100px] mx-auto"
              >
                <p className="text-sm text-white/40 mb-6 text-center">
                  Key employer obligations under WorkSafe Victoria's Occupational Health and Safety Act and the Compliance Code: Psychological Health.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Identify Hazards",
                      desc: "You must identify psychosocial hazards that may create a risk to health and safety. Use the Hazard Identification Tool, review internal data, and consult with employees and HSRs.",
                      icon: Search,
                      color: "text-amber-400",
                      bg: "bg-amber-400/10",
                    },
                    {
                      title: "Assess Risks",
                      desc: "Assess the risks associated with identified hazards, considering how they combine and interact. Multiple hazards together create a greater risk of harm.",
                      icon: ClipboardCheck,
                      color: "text-red-400",
                      bg: "bg-red-400/10",
                    },
                    {
                      title: "Control Risks",
                      desc: "Implement controls to eliminate or reduce risk so far as is reasonably practicable. Use the hierarchy of controls — eliminate, substitute, isolate, engineer, then administrative.",
                      icon: ShieldCheck,
                      color: "text-violet-400",
                      bg: "bg-violet-400/10",
                    },
                    {
                      title: "Review Controls",
                      desc: "Review and revise controls regularly or after incidents, complaints, or significant workplace changes. Document the risk management process in a Prevention Plan.",
                      icon: ListChecks,
                      color: "text-emerald-400",
                      bg: "bg-emerald-400/10",
                    },
                    {
                      title: "Consult Employees",
                      desc: "You must consult with employees and Health and Safety Representatives (HSRs) when identifying hazards, assessing risks, and making decisions about controls.",
                      icon: Users,
                      color: "text-cyan-400",
                      bg: "bg-cyan-400/10",
                    },
                    {
                      title: "Document Everything",
                      desc: "Prevention Plans document identified hazards, risk assessments, and controls. This creates an evidence trail that demonstrates compliance with your PCBU and director obligations.",
                      icon: FileText,
                      color: "text-blue-400",
                      bg: "bg-blue-400/10",
                    },
                  ].map((ob) => {
                    const Icon = ob.icon;
                    return (
                      <motion.div
                        key={ob.title}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-5"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg ${ob.bg} flex items-center justify-center shrink-0`}>
                            <Icon className={`h-5 w-5 ${ob.color}`} />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white mb-1">{ob.title}</h4>
                            <p className="text-xs text-white/45 leading-relaxed">{ob.desc}</p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
                <div className="mt-6 text-center">
                  <a
                    href="https://www.worksafe.vic.gov.au/compliance-code-psychological-health"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-cyan-400/70 hover:text-cyan-300 transition-colors"
                  >
                    View the full Compliance Code: Psychological Health <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>
            )}

            {activeHub === "guides" && (
              <motion.div
                key="guides"
                role="tabpanel"
                id="hub-panel-guides"
                aria-labelledby="hub-tab-guides"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="max-w-[1100px] mx-auto"
              >
                <p className="text-sm text-white/40 mb-6 text-center">
                  WorkSafe Victoria provides industry-specific guidance and resources for managing psychosocial hazards.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      title: "Construction",
                      desc: "High-risk for job demands, remote work, aggression, and traumatic events. Workers are 6× more likely to die by suicide than a workplace accident.",
                      link: "https://www.worksafe.vic.gov.au/psychological-health-construction",
                      icon: Building2,
                      stat: "190 suicides/yr",
                    },
                    {
                      title: "Healthcare & Social Assistance",
                      desc: "High exposure to traumatic events, emotional demands, aggression from patients/clients, and shift work creating fatigue risks.",
                      link: "https://www.worksafe.vic.gov.au/psychological-health-healthcare",
                      icon: Heart,
                      stat: "Highest claims",
                    },
                    {
                      title: "Education & Training",
                      desc: "Workload pressures, student aggression, emotional demands, poor organisational change management, and role ambiguity.",
                      link: "https://www.worksafe.vic.gov.au/psychological-health-education",
                      icon: BookOpen,
                      stat: "Rising risk",
                    },
                    {
                      title: "Emergency Services",
                      desc: "Repeated exposure to traumatic events, high emotional demands, shift work fatigue, and cumulative stress from critical incidents.",
                      link: "https://www.worksafe.vic.gov.au/psychological-health-emergency-services",
                      icon: Siren,
                      stat: "High exposure",
                    },
                    {
                      title: "Retail & Hospitality",
                      desc: "Customer aggression, low job control, unpredictable hours, young worker vulnerability, and high emotional labour demands.",
                      link: "https://www.worksafe.vic.gov.au/psychological-health-retail",
                      icon: Users,
                      stat: "Young workers",
                    },
                    {
                      title: "Transport & Logistics",
                      desc: "Remote and isolated work, long hours, fatigue risk, job demands, and limited access to support and communication.",
                      link: "https://www.worksafe.vic.gov.au/psychological-health-transport",
                      icon: Target,
                      stat: "Isolation risk",
                    },
                  ].map((guide) => {
                    const Icon = guide.icon;
                    return (
                      <a
                        key={guide.title}
                        href={guide.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-white/[0.04] border border-white/[0.08] rounded-xl p-5 hover:bg-cyan-500/5 hover:border-cyan-500/15 transition-all block"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                            <Icon className="h-5 w-5 text-cyan-400" />
                          </div>
                          <span className="text-[10px] font-bold tracking-wider text-cyan-400/50 uppercase">{guide.stat}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white mb-1.5 group-hover:text-cyan-200 transition-colors">{guide.title}</h4>
                        <p className="text-[11px] text-white/40 leading-relaxed mb-3">{guide.desc}</p>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-cyan-400/60 group-hover:text-cyan-300 transition-colors">
                          View WorkSafe guide <ExternalLink className="h-3 w-3" />
                        </span>
                      </a>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section id="everperform" className="relative py-20 md:py-28" data-testid="section-everperform">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.1)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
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
