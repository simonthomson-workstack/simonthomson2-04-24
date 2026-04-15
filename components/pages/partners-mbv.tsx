"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Shield,
  Heart,
  Brain,
  Activity,
  Target,
  Users,
  TrendingUp,
  CheckCircle,
  Calendar,
  Lock,
  BarChart3,
  Sparkles,
  Clock,
  AlertTriangle,
  Eye,
  MessageSquare,
  ShieldCheck,
  FileCheck,
  Globe,
  Zap,
  Award,
  HardHat,
  Building2,
  Phone,
  Smartphone,
  FileText,
  Layers,
  ChevronDown,
  ChevronUp,
  DollarSign,
  Scale,
  Gavel,
  Ban,
  TrendingDown,
  CircleDollarSign,
} from "lucide-react";
import { DashboardHeroGraphic } from "@/components/dashboard-hero-graphic";

const mbvLogo = "/assets/mbv-logo.png";
const everperformLogo = "/assets/Everperform_Logo_White_&_Trans_1774342713551.png";
const macbookFrame = "/assets/Macbook_Pro_Max_14_with_transparent_background_1773610459899.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const industryStats = [
  { value: "190", label: "Construction workers lost to suicide annually in Australia", source: "MATES in Construction", accent: "from-red-400 to-rose-500" },
  { value: "~30%", label: "Share of all Australian insolvencies from construction", source: "Forward Path Advisory", accent: "from-amber-300 to-amber-500" },
  { value: "619", label: "Victorian construction firms collapsed in 12 months to June 2023", source: "ABC / VBA", accent: "from-amber-300 to-amber-500" },
  { value: "+73.9%", label: "Year-on-year increase in Victorian construction insolvencies", source: "ScaleSuite", accent: "from-red-400 to-amber-400" },
  { value: "~$500K", label: "Average cost of a single serious psychosocial safety claim", source: "Pitcher Partners", accent: "from-amber-300 to-amber-500" },
  { value: "6×", label: "More likely to die from suicide than a workplace accident", source: "MATES in Construction", accent: "from-red-400 to-rose-500" },
  { value: "$17M+", label: "WorkSafe penalties issued to construction in 2025", source: "WorkSafe Victoria", accent: "from-red-400 to-amber-400" },
  { value: "32 wks", label: "Average paid time off per mental health claim", source: "Safe Work Australia", accent: "from-amber-300 to-amber-500" },
];

const phaseTimeline = [
  {
    week: "Week 1–2",
    phase: "DEPLOY",
    title: "Onboarding & Baseline",
    desc: "Automated setup across the Phase 1 starting group of 20 businesses. SMS-first pulse deployment calibrated for site-based workers. Baseline psychosocial risk assessment across all 17 hazard dimensions.",
    icon: HardHat,
    color: "from-amber-500 to-yellow-400",
    accent: "text-amber-400",
  },
  {
    week: "Month 1",
    phase: "DETECT",
    title: "Early Warning Signals",
    desc: "Continuous listening via simplified, construction-specific pulse surveys. Early warning signals for mental health crisis, substance use, DV exposure, and coercive management identified at individual and cohort level.",
    icon: AlertTriangle,
    color: "from-red-500 to-rose-400",
    accent: "text-red-400",
  },
  {
    week: "Month 2–3",
    phase: "DIRECT",
    title: "Manager Enablement",
    desc: "Business owners receive monthly risk reports and guided conversation frameworks. System of record captures every consultation, intervention, and follow-up action for compliance defensibility.",
    icon: MessageSquare,
    color: "from-violet-500 to-purple-400",
    accent: "text-violet-400",
  },
  {
    week: "Day 90",
    phase: "REVIEW",
    title: "90-Day Review & Validation",
    desc: "Formal review of Phase 1 outcomes: fit-for-purpose confirmation, member feedback, risk reduction metrics, and platform validation. Findings presented to MBV leadership to greenlight broader membership rollout.",
    icon: FileCheck,
    color: "from-emerald-500 to-green-400",
    accent: "text-emerald-400",
  },
  {
    week: "Month 4–6",
    phase: "EXPAND",
    title: "Open to Broader Membership",
    desc: "Following validated Phase 1 results, the program opens to the wider MBV membership. Onboarding pathways refined from Phase 1 learnings. Business co-investment model activates as value is proven.",
    icon: Users,
    color: "from-blue-500 to-cyan-400",
    accent: "text-blue-400",
  },
  {
    week: "Month 6–12",
    phase: "SCALE",
    title: "Industry Intelligence & Growth",
    desc: "Deidentified, aggregate industry insights delivered to MBV. Construction-sector benchmarking established across the growing membership base. Threat pattern analysis across trades, regions, and site conditions.",
    icon: TrendingUp,
    color: "from-teal-500 to-cyan-400",
    accent: "text-teal-400",
  },
];

const mbvPriorities = [
  {
    icon: Users,
    title: "Workforce Capacity",
    desc: "Understand the capacity of the workforce to deliver on Victorian construction needs at a macro level.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Heart,
    title: "Wellbeing & Retention",
    desc: "Support and where necessary intervene with the wellbeing and retention of the Victorian construction workforce.",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
  {
    icon: AlertTriangle,
    title: "Suicide Prevention",
    desc: "Prevent suicide, substance abuse, domestic violence, and other critical risks prevalent in construction.",
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  {
    icon: TrendingDown,
    title: "Business Survival",
    desc: "Prevent psychosocial claims that can push thin-margin builders into insolvency — especially under 2026 minimum financial requirements.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: BarChart3,
    title: "Workforce Intelligence",
    desc: "Capture data about how people work, where they work, what issues they face, and the risks they present.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: FileCheck,
    title: "Program Effectiveness",
    desc: "Evidence how programs have improved circumstances, mitigated psychosocial risks, and improved wellbeing.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Shield,
    title: "PCBU & Director Risk",
    desc: "Support members to reduce PCBU and director liability under the new WorkSafe psychosocial safety regulations.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
];

const reportingTiers = [
  {
    title: "Business Owners",
    icon: Building2,
    color: "from-amber-500 to-yellow-400",
    accent: "text-amber-400",
    borderColor: "border-amber-500/20",
    features: [
      "Monthly workforce risk reports",
      "Actionable insights per team or site",
      "System of record for manager consultations",
      "Claims prevention & resilience documentation",
      "WorkSafe compliance evidence pack",
      "Insolvency risk mitigation evidence",
    ],
  },
  {
    title: "MBV (Aggregate)",
    icon: Layers,
    color: "from-violet-500 to-purple-400",
    accent: "text-violet-400",
    borderColor: "border-violet-500/20",
    features: [
      "Deidentified cross-cohort analytics",
      "Industry-wide threat pattern analysis",
      "Regional and trade-specific benchmarks",
      "Program effectiveness evidence",
      "Policy and advocacy data support",
    ],
  },
  {
    title: "Insurance Partners",
    icon: ShieldCheck,
    color: "from-cyan-500 to-blue-400",
    accent: "text-cyan-400",
    borderColor: "border-cyan-500/20",
    features: [
      "Deidentified risk assessment lens",
      "Claims frequency trend analysis",
      "Proactive risk mitigation evidence",
      "Industry benchmarking data",
      "Premium reduction justification",
    ],
  },
];

const certifications = [
  { icon: ShieldCheck, title: "ISO 27001", desc: "Information security" },
  { icon: Shield, title: "SOC 2 Type II", desc: "Security controls" },
  { icon: FileCheck, title: "ISO 9001", desc: "Quality standards" },
  { icon: Globe, title: "GDPR", desc: "Privacy compliant" },
  { icon: Lock, title: "Australian Data", desc: "Sovereign hosting" },
  { icon: ShieldCheck, title: "WorkSafe Aligned", desc: "Regulatory mapping" },
];

function MiniMacbookDashboard() {
  const screenRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = screenRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;
    const sync = () => {
      const s = container.offsetWidth / 1080;
      inner.style.transform = `scale(${s})`;
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative w-full max-w-[700px] mx-auto">
      <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.15)_0%,rgba(245,158,11,0.05)_40%,transparent_75%)] z-[-1] rounded-3xl" />
      <img
        src={macbookFrame}
        alt="Everperform Dashboard"
        className="relative z-0 w-full h-auto pointer-events-none select-none drop-shadow-2xl"
        draggable={false}
      />
      <div
        ref={screenRef}
        className="absolute z-10 overflow-hidden"
        style={{
          top: "4.87%",
          left: "15.58%",
          width: "68.84%",
          height: "80.44%",
          borderRadius: "2% / 3.1%",
          background: "#ffffff",
        }}
      >
        <div ref={innerRef} style={{ width: 1080, height: 756, transformOrigin: "top left" }}>
          <DashboardHeroGraphic />
        </div>
      </div>
    </div>
  );
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function LeadCaptureForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organisation: "",
    role: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/mbv-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/[0.04] backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-10 text-center"
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 flex items-center justify-center mb-5">
          <CheckCircle className="h-8 w-8 text-emerald-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Thank You</h3>
        <p className="text-sm text-white/50">We'll be in touch shortly to discuss the partnership opportunity.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8 md:p-10 space-y-5" data-testid="form-mbv-lead">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Full Name *</label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500/50 transition-colors"
            placeholder="Your full name"
            data-testid="input-full-name"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Email *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500/50 transition-colors"
            placeholder="you@example.com"
            data-testid="input-email"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Phone</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500/50 transition-colors"
            placeholder="+61 4XX XXX XXX"
            data-testid="input-phone"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Organisation</label>
          <input
            type="text"
            value={formData.organisation}
            onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500/50 transition-colors"
            placeholder="Company name"
            data-testid="input-organisation"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-white/60 mb-2">Your Role</label>
        <input
          type="text"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500/50 transition-colors"
          placeholder="e.g. Business Owner, Safety Manager, HR"
          data-testid="input-role"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-white/60 mb-2">Message (optional)</label>
        <textarea
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={3}
          className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-500/50 transition-colors resize-none"
          placeholder="Tell us about your business or any questions..."
          data-testid="input-message"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">Something went wrong. Please try again or contact us directly.</p>
      )}

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 border-0 text-white py-6 text-base font-semibold rounded-xl"
        data-testid="button-submit-mbv-lead"
      >
        {status === "submitting" ? (
          "Submitting..."
        ) : (
          <>
            Request a Conversation <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <p className="text-[10px] text-white/20 text-center">
        Your information is secure and will only be used to connect you with the Everperform team.
      </p>
    </form>
  );
}

export default function PartnersMBV() {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);
  const [activeLoop, setActiveLoop] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white overflow-x-hidden">
      <nav className="sticky top-0 z-50 bg-[#0a0e17]/80 backdrop-blur-xl border-b border-white/[0.06]" data-testid="nav-mbv">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-5">
            <img src={mbvLogo} alt="Master Builders Victoria" className="h-10 md:h-12 w-auto" data-testid="img-mbv-logo-nav" />
            <div className="w-px h-8 bg-white/15" />
            <img src={everperformLogo} alt="Everperform" className="h-5 md:h-6 w-auto" data-testid="img-ep-logo-nav" />
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection("crisis")} className="text-sm font-semibold text-white/50 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/[0.06]" data-testid="nav-crisis">The Crisis</button>
            <button onClick={() => scrollToSection("solution")} className="text-sm font-semibold text-white/50 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/[0.06]" data-testid="nav-solution">Solution</button>
            <button onClick={() => scrollToSection("phase1")} className="text-sm font-semibold text-white/50 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/[0.06]" data-testid="nav-phase1">Phase 1</button>
            <button onClick={() => scrollToSection("platform")} className="text-sm font-semibold text-white/50 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/[0.06]" data-testid="nav-platform">Platform</button>
            <Button
              size="sm"
              className="gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 border-0"
              onClick={() => scrollToSection("contact")}
              data-testid="button-nav-contact"
            >
              Start a Conversation <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden" data-testid="section-mbv-hero">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.12)_0%,transparent_60%)]" />
          <div className="absolute bottom-0 right-1/4 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.06)_0%,transparent_70%)]" />
          <div className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center lg:justify-start lg:pl-0"
            >
              <img
                src="/assets/mbv-logo.png"
                alt="Master Builders Victoria"
                className="w-[280px] md:w-[380px] lg:w-[500px] h-auto lg:-ml-4"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-5 py-2 mb-8">
                <Shield className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-bold tracking-[0.1em] uppercase text-amber-400">Workforce Intelligence for Construction</span>
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.1]" data-testid="text-mbv-hero-heading">
                Protecting the People<br />
                <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent">Who Build Our State</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-lg md:text-xl text-white/50 max-w-2xl mb-6 leading-relaxed">
                Extending physical safety to individual wellbeing — body and mind. Everperform surfaces early warning signals for the people who need support, and prevents the psychosocial claims that can push construction businesses into insolvency.
              </motion.p>

              <motion.p variants={fadeUp} className="text-sm text-white/30 max-w-xl mb-10">
                A partnership proposal for Master Builders Victoria to deploy workforce intelligence technology across the Victorian construction sector — protecting both workers and the businesses that employ them.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-4">
                <Button
                  size="lg"
                  className="gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 border-0 text-white px-8 py-6 text-base"
                  onClick={() => scrollToSection("contact")}
                  data-testid="button-hero-cta"
                >
                  Start a Conversation <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white/[0.12] text-white/70 hover:text-white hover:bg-white/[0.06] px-8 py-6 text-base"
                  onClick={() => scrollToSection("crisis")}
                  data-testid="button-hero-learn"
                >
                  Understand the Crisis
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-[1400px] mx-auto px-6 md:px-12 pb-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industryStats.map((stat, idx) => (
              <div key={stat.label} className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 text-center backdrop-blur-sm" data-testid={`stat-card-${idx}`}>
                <p className={`text-3xl md:text-4xl font-bold bg-gradient-to-b ${stat.accent} bg-clip-text text-transparent mb-2`}>{stat.value}</p>
                <p className="text-xs text-white/50 leading-relaxed mb-1">{stat.label}</p>
                <p className="text-[9px] text-white/25">{stat.source}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="crisis" className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-crisis">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-0 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-center mb-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-5 py-2 mb-6">
                <AlertTriangle className="h-4 w-4 text-red-400" />
                <span className="text-xs font-bold tracking-[0.1em] uppercase text-red-400">The Crisis Facing Construction</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-5" data-testid="text-crisis-heading">
                An Industry in{" "}
                <span className="bg-gradient-to-r from-red-400 to-amber-400 bg-clip-text text-transparent">Silent Crisis</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base md:text-lg text-white/50 leading-relaxed">
                Construction workers are six times more likely to die from suicide than a workplace accident. But this human crisis is also an existential financial threat — the industry accounts for nearly a third of all Australian insolvencies, and a single psychosocial safety claim can push an already-struggling builder into administration.
              </motion.p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl max-w-[320px]">
                <img
                  src="/assets/construction-hardhat.jpg"
                  alt="Red construction hard hat on a building site"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17]/60 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20"
          >
            {[
              {
                icon: AlertTriangle,
                title: "Suicide & Mental Health",
                desc: "190 construction workers lost to suicide every year in Australia. The industry's masculine culture often prevents workers from seeking help until crisis point.",
                color: "text-red-400",
                bg: "bg-red-500/10",
                border: "border-red-500/15",
              },
              {
                icon: Activity,
                title: "Substance Abuse",
                desc: "Alcohol and drug misuse is significantly higher in construction. Long hours, physical pain, isolation from family, and job insecurity create compounding risk factors.",
                color: "text-amber-400",
                bg: "bg-amber-500/10",
                border: "border-amber-500/15",
              },
              {
                icon: Users,
                title: "Coercive Work Culture",
                desc: "Hierarchical, 'instructive' management styles can create psychologically unsafe environments. Workers often fear retaliation for reporting concerns.",
                color: "text-violet-400",
                bg: "bg-violet-500/10",
                border: "border-violet-500/15",
              },
              {
                icon: Brain,
                title: "Domestic Violence",
                desc: "High rates of relationship stress and family disruption from shift work, FIFO rosters, and financial pressure. Many workers carry invisible burdens to site every day.",
                color: "text-rose-400",
                bg: "bg-rose-500/10",
                border: "border-rose-500/15",
              },
              {
                icon: Shield,
                title: "Regulatory Pressure",
                desc: "WorkSafe Victoria's psychosocial safety regulations require employers to identify and control psychosocial hazards — but most small builders lack the tools to comply.",
                color: "text-cyan-400",
                bg: "bg-cyan-500/10",
                border: "border-cyan-500/15",
              },
              {
                icon: Building2,
                title: "Industry Reputation",
                desc: "The CFMEU crisis has damaged industry-wide trust. MBV members need visible, evidence-based action that demonstrates genuine care for workforce wellbeing.",
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
                border: "border-emerald-500/15",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} variants={fadeUp} className={`${item.bg} ${item.border} border rounded-2xl p-6`}>
                  <Icon className={`h-6 w-6 ${item.color} mb-4`} />
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mb-20"
          >
            <div className="max-w-3xl mx-auto text-center mb-12">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-5 py-2 mb-6">
                <TrendingDown className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-bold tracking-[0.1em] uppercase text-amber-400">Insolvency Crisis</span>
              </motion.div>
              <motion.h3 variants={fadeUp} className="text-2xl md:text-4xl font-bold mb-4" data-testid="text-insolvency-heading">
                Construction Is{" "}
                <span className="bg-gradient-to-r from-amber-400 to-red-400 bg-clip-text text-transparent">Collapsing From Within</span>
              </motion.h3>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
                Construction accounts for approximately 30% of all insolvencies nationally — far exceeding any other sector. Victoria is one of the hardest-hit states, with 619 firms collapsing in the 12 months to June 2023, a 73.9% year-on-year increase. MBV has acknowledged that elevated failure rates are continuing through 2026.
              </motion.p>
            </div>

            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {[
                { value: "~30%", label: "Of all Australian insolvencies come from construction — the highest of any sector", source: "Forward Path Advisory", icon: TrendingDown, color: "text-amber-400" },
                { value: "619", label: "Victorian construction firms entered external administration in 12 months to June 2023", source: "ABC / VBA", icon: Building2, color: "text-red-400" },
                { value: "+73.9%", label: "Year-on-year surge in Victorian construction insolvencies", source: "ScaleSuite", icon: TrendingUp, color: "text-red-400" },
                { value: "2026", label: "New minimum financial requirements from VBA will accelerate failures for undercapitalised builders", source: "VBA / MBV", icon: Scale, color: "text-amber-400" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.label} variants={fadeUp} className="bg-white/[0.04] border border-amber-500/15 rounded-2xl p-5" data-testid={`insolvency-stat-${item.value.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()}`}>
                    <Icon className={`h-5 w-5 ${item.color} mb-3`} />
                    <p className="text-2xl md:text-3xl font-bold bg-gradient-to-b from-amber-300 to-amber-500 bg-clip-text text-transparent mb-2">{item.value}</p>
                    <p className="text-xs text-white/50 leading-relaxed mb-1">{item.label}</p>
                    <p className="text-[9px] text-white/25">{item.source}</p>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div variants={fadeUp} className="bg-white/[0.03] border border-amber-500/10 rounded-2xl p-6 md:p-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0">
                  <Scale className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1">2026 Minimum Financial Requirements</h4>
                  <p className="text-sm text-white/50 leading-relaxed">
                    The VBA's new minimum financial requirements mean builders must maintain a current ratio above 1.0. Dropping below triggers mandatory regulatory notification. For businesses already operating on thin margins, a single unexpected cost — like a psychosocial safety claim — can breach this threshold and trigger a regulatory cascade that ends in administration.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mb-20"
          >
            <div className="max-w-3xl mx-auto text-center mb-12">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-5 py-2 mb-6">
                <CircleDollarSign className="h-4 w-4 text-red-400" />
                <span className="text-xs font-bold tracking-[0.1em] uppercase text-red-400">The Tipping Point</span>
              </motion.div>
              <motion.h3 variants={fadeUp} className="text-2xl md:text-4xl font-bold mb-4" data-testid="text-tipping-point-heading">
                How One Claim Can{" "}
                <span className="bg-gradient-to-r from-red-400 to-amber-400 bg-clip-text text-transparent">Destroy a Business</span>
              </motion.h3>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
                A single serious psychosocial safety claim can cost approximately $500,000 when combining all direct and indirect costs. For a builder already operating on margins of 2–5%, this is often the difference between survival and insolvency.
              </motion.p>
            </div>

            <motion.div variants={stagger} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
              {[
                { label: "Legal Defence", amount: "$80–150K", icon: Gavel, color: "text-red-400", bg: "bg-red-500/10" },
                { label: "Settlements", amount: "$100–200K", icon: DollarSign, color: "text-amber-400", bg: "bg-amber-500/10" },
                { label: "Regulatory Fines", amount: "$50–100K", icon: Ban, color: "text-rose-400", bg: "bg-rose-500/10" },
                { label: "Operational Downtime", amount: "$30–60K", icon: Clock, color: "text-violet-400", bg: "bg-violet-500/10" },
                { label: "Reputational Damage", amount: "$50–100K", icon: Building2, color: "text-cyan-400", bg: "bg-cyan-500/10" },
                { label: "Insurance Premiums", amount: "$40–80K", icon: ShieldCheck, color: "text-emerald-400", bg: "bg-emerald-500/10" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.label} variants={fadeUp} className={`${item.bg} border border-white/[0.08] rounded-xl p-4 text-center`} data-testid={`cost-${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
                    <Icon className={`h-5 w-5 ${item.color} mx-auto mb-2`} />
                    <p className="text-lg font-bold text-white mb-1">{item.amount}</p>
                    <p className="text-[10px] text-white/50 leading-tight">{item.label}</p>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div variants={fadeUp} className="bg-gradient-to-r from-red-500/10 to-amber-500/10 border border-red-500/20 rounded-2xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex items-center gap-4 shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center">
                    <AlertTriangle className="h-8 w-8 text-red-400" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">The Insolvency Trigger</h4>
                  <p className="text-sm text-white/60 leading-relaxed mb-3">
                    Under the VBA's 2026 minimum financial requirements, builders must maintain a current ratio above 1.0. A ~$500K psychosocial safety claim — combining legal defence, settlements, regulatory fines, operational downtime, reputational damage, and insurance premium increases — can instantly breach this threshold for a small-to-medium builder.
                  </p>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Once the current ratio drops below 1, the builder must notify the VBA. This triggers regulatory scrutiny, can freeze new project registrations, and often precipitates a loss of subcontractor and supplier confidence — creating a death spiral that ends in external administration.
                  </p>
                  <p className="text-[10px] text-white/25 mt-3">Sources: Pitcher Partners, VBA, Forward Path Advisory</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <div className="max-w-3xl mx-auto text-center mb-12">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-5 py-2 mb-6">
                <Gavel className="h-4 w-4 text-red-400" />
                <span className="text-xs font-bold tracking-[0.1em] uppercase text-red-400">WorkSafe Enforcement</span>
              </motion.div>
              <motion.h3 variants={fadeUp} className="text-2xl md:text-4xl font-bold mb-4" data-testid="text-worksafe-heading">
                Proactive Enforcement Is{" "}
                <span className="bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent">Already Here</span>
              </motion.h3>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
                WorkSafe Victoria has declared construction the "deadliest industry" and is actively prosecuting psychosocial safety failures — even where no incident has occurred. The financial exposure is real and growing.
              </motion.p>
            </div>

            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  icon: AlertTriangle,
                  value: "69",
                  label: "Construction fatalities in Victoria over the past five years",
                  desc: "Construction remains the deadliest industry in Victoria, driving WorkSafe's intensified enforcement posture across both physical and psychosocial hazards.",
                  source: "WorkSafe Victoria",
                  color: "text-red-400",
                  bg: "bg-red-500/10",
                  border: "border-red-500/15",
                },
                {
                  icon: DollarSign,
                  value: "$17M+",
                  label: "Penalties issued to construction businesses in 2025",
                  desc: "WorkSafe is issuing record penalties. Psychosocial safety failures now carry the same enforcement weight as physical safety breaches — with fines up to $3.6M per offence for body corporates.",
                  source: "WorkSafe Victoria",
                  color: "text-amber-400",
                  bg: "bg-amber-500/10",
                  border: "border-amber-500/15",
                },
                {
                  icon: Eye,
                  value: "Proactive",
                  label: "Prosecution without incident",
                  desc: "WorkSafe is now prosecuting businesses for failure to identify and control psychosocial hazards — even where no harm has occurred. This means every builder without a system of record is exposed to enforcement action at any time.",
                  source: "WorkSafe Victoria",
                  color: "text-rose-400",
                  bg: "bg-rose-500/10",
                  border: "border-rose-500/15",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.label} variants={fadeUp} className={`${item.bg} ${item.border} border rounded-2xl p-6`} data-testid={`worksafe-card-${item.value.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()}`}>
                    <Icon className={`h-6 w-6 ${item.color} mb-3`} />
                    <p className={`text-2xl font-bold ${item.color} mb-2`}>{item.value}</p>
                    <h4 className="text-sm font-bold text-white mb-2">{item.label}</h4>
                    <p className="text-xs text-white/50 leading-relaxed mb-2">{item.desc}</p>
                    <p className="text-[9px] text-white/25">{item.source}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-mbv-priorities">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-amber-400 mb-3">MBV Strategic Priorities</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-5">
              What MBV{" "}
              <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">Needs to Achieve</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              Everperform is purpose-built to address every strategic priority MBV has identified — from individual wellbeing to industry-wide workforce intelligence.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {mbvPriorities.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} variants={fadeUp} className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 hover:bg-white/[0.06] transition-colors">
                  <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>
                    <Icon className={`h-5 w-5 ${item.color}`} />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section id="solution" className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-solution">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-0 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-5 py-2 mb-6">
                <Sparkles className="h-4 w-4 text-violet-400" />
                <span className="text-xs font-bold tracking-[0.1em] uppercase text-violet-400">How Everperform Works</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-5" data-testid="text-solution-heading">
                Wellbeing Platform.{" "}
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Business Survival Tool.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-4">
                Everperform isn't just a wellbeing platform — it's a business survival tool. By proactively managing psychosocial risks, Everperform prevents the claims that can push thin-margin builders into insolvency, while building the defensible system of record that protects against WorkSafe enforcement.
              </motion.p>
              <motion.p variants={fadeUp} className="text-sm text-amber-400/80 leading-relaxed mb-8 font-medium">
                Prevent the ~$500K claim that could destroy your business. Protect your workers. Protect your livelihood.
              </motion.p>

              <motion.div variants={stagger} className="space-y-4">
                {[
                  {
                    icon: Smartphone,
                    title: "SMS-First Pulse Surveys",
                    desc: "Designed for site-based workers. Simple, construction-specific questions delivered via SMS — no app download, no login barrier. Multilingual support available.",
                    color: "text-amber-400",
                  },
                  {
                    icon: AlertTriangle,
                    title: "Early Warning Signals",
                    desc: "AI-powered detection of high-risk signals — mental health crisis, substance use indicators, DV exposure, and coercive management patterns. Actionable before crisis, before a claim.",
                    color: "text-red-400",
                  },
                  {
                    icon: Shield,
                    title: "Claims Prevention",
                    desc: "Proactive psychosocial risk management prevents the incidents that lead to ~$500K claims. Early intervention protects both workers and the financial health of the business.",
                    color: "text-amber-400",
                  },
                  {
                    icon: MessageSquare,
                    title: "Manager Enablement",
                    desc: "Guided conversation frameworks help business owners respond effectively. Every consultation and action is timestamped as compliance evidence.",
                    color: "text-violet-400",
                  },
                  {
                    icon: FileText,
                    title: "System of Record",
                    desc: "Captures the feedback loop between pulse data, manager response, and intervention — building the defensible evidence trail that protects against WorkSafe prosecution.",
                    color: "text-cyan-400",
                  },
                  {
                    icon: BarChart3,
                    title: "Industry Intelligence",
                    desc: "Deidentified aggregate data gives MBV visibility of workforce-wide trends, threat patterns, and program effectiveness across the sector.",
                    color: "text-emerald-400",
                  },
                ].map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div key={feature.title} variants={fadeUp} className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className={`h-4.5 w-4.5 ${feature.color}`} />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-1">{feature.title}</h4>
                        <p className="text-xs text-white/45 leading-relaxed">{feature.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <MiniMacbookDashboard />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-construction-specific">
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-5 py-2 mb-6">
              <HardHat className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-bold tracking-[0.1em] uppercase text-amber-400">Built for Construction</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-5">
              Not a Corporate Tool.{" "}
              <span className="bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">A Site-Ready Platform.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              Standard knowledge-worker surveys don't work on construction sites. We've calibrated everything — language, delivery, content — for the realities of the building industry.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <motion.div variants={fadeUp} className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
                  <Smartphone className="h-5 w-5 text-amber-400" />
                </div>
                <h3 className="text-base font-bold text-white">SMS Delivery</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "No app download required — works with any web-enabled phone",
                  "30-second pulse surveys via text message",
                  "Reaches workers on site, in transit, or on break",
                  "Proven scalable to 300+ respondents across multiple businesses",
                  "Response rates via SMS higher for blue collar workforce",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-white/60">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-violet-400" />
                </div>
                <h3 className="text-base font-bold text-white">Construction-Specific Content</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Physical demand and workload sustainability questions",
                  "Simplified language for varied literacy levels",
                  "Multilingual support for diverse workforce backgrounds",
                  "Culture-specific questions for coercive management detection",
                  "Early warning signal questions for high-risk social issues",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-white/60">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-reporting">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-violet-400 mb-3">Three-Tier Intelligence</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-5">
              Reporting That Serves{" "}
              <span className="bg-gradient-to-r from-amber-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">Every Stakeholder</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              Individual businesses get actionable risk insights. MBV gets industry-wide intelligence. Insurance partners get deidentified risk data. One platform, three perspectives.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {reportingTiers.map((tier) => {
              const Icon = tier.icon;
              return (
                <motion.div key={tier.title} variants={fadeUp} className={`bg-white/[0.04] ${tier.borderColor} border rounded-2xl p-6 md:p-8`}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tier.color} flex items-center justify-center mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className={`text-lg font-bold ${tier.accent} mb-4`}>{tier.title}</h3>
                  <ul className="space-y-3">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle className={`h-4 w-4 ${tier.accent} shrink-0 mt-0.5`} />
                        <span className="text-sm text-white/50">{f}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section id="phase1" className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-phase1">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.06)_0%,transparent_70%)]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.05)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-5 py-2 mb-6">
              <Calendar className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-bold tracking-[0.1em] uppercase text-amber-400">Phase 1 — Starting Group</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-5" data-testid="text-phase1-heading">
              Prove the Model.{" "}
              <span className="bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">Then expand support to all members.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              20 member businesses. ~300 workers. 90 days to validate fit for purpose — then open the program to the broader MBV membership with confidence.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
            {[
              { value: "20", label: "Starting Group", sub: "Small-medium construction firms", delay: 0 },
              { value: "~300", label: "Workers Covered", sub: "~15 employees per business", delay: 0.15 },
              { value: "6,000+", label: "Broader Membership", sub: "MBV member businesses Victoria-wide", delay: 0.3 },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: stat.delay }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 text-center cursor-default group"
              >
                <motion.p
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-b from-amber-300 to-amber-500 bg-clip-text text-transparent mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: stat.delay + 0.2, type: "spring", stiffness: 200 }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-sm font-semibold text-white mb-0.5 group-hover:text-amber-200 transition-colors">{stat.label}</p>
                <p className="text-[10px] text-white/35">{stat.sub}</p>
              </motion.div>
            ))}
          </div>

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-[19px] md:left-[19px] top-0 bottom-0 w-[2px]">
              <motion.div
                className="w-full h-full bg-gradient-to-b from-amber-500/60 via-red-500/40 via-violet-500/40 via-emerald-500/40 to-cyan-500/60"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                style={{ transformOrigin: "top" }}
              />
            </div>

            <div className="flex flex-col gap-0">
              {phaseTimeline.map((item, i) => {
                const Icon = item.icon;
                const isActive = expandedPhase === i;
                const hasActive = expandedPhase !== null;
                const isCondensed = hasActive && !isActive;
                return (
                  <motion.div
                    key={item.title}
                    className="relative flex items-start gap-0"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                  >
                    <div className="relative z-10 flex flex-col items-center shrink-0" style={{ width: 40 }}>
                      <motion.div
                        className={`rounded-full flex items-center justify-center ${
                          isActive
                            ? `bg-gradient-to-br ${item.color} border-2 border-white/40`
                            : `bg-[#0a0e17] border-2 ${isCondensed ? "border-white/15" : "border-white/30"}`
                        }`}
                        animate={{
                          width: isActive ? 40 : isCondensed ? 10 : 14,
                          height: isActive ? 40 : isCondensed ? 10 : 14,
                          marginTop: isActive ? 16 : isCondensed ? 14 : 12,
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      >
                        {isActive && <Icon className="h-4 w-4 text-white" />}
                      </motion.div>
                    </div>

                    <motion.div
                      className="flex-1 min-w-0"
                      animate={{
                        paddingTop: isActive ? 8 : isCondensed ? 4 : 4,
                        paddingBottom: isActive ? 12 : isCondensed ? 4 : 4,
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                      <motion.button
                        onClick={() => setExpandedPhase(isActive ? null : i)}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.99 }}
                        className={`w-full text-left transition-all duration-300 border ${
                          isActive
                            ? `rounded-2xl p-5 bg-gradient-to-r from-white/[0.06] to-white/[0.02] border-white/[0.15] shadow-lg shadow-black/20`
                            : isCondensed
                            ? "rounded-lg px-4 py-2 bg-transparent border-transparent hover:bg-white/[0.03]"
                            : "rounded-xl px-4 py-3 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] hover:border-white/[0.1]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {!isActive && (
                            <motion.div
                              className={`rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0`}
                              animate={{
                                width: isCondensed ? 24 : 32,
                                height: isCondensed ? 24 : 32,
                                opacity: isCondensed ? 0.5 : 1,
                              }}
                              transition={{ duration: 0.25 }}
                            >
                              <Icon className={`text-white ${isCondensed ? "h-3 w-3" : "h-4 w-4"}`} />
                            </motion.div>
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <motion.span
                                className={`font-bold tracking-wider uppercase ${item.accent}`}
                                animate={{ fontSize: isActive ? "11px" : isCondensed ? "9px" : "10px" }}
                                transition={{ duration: 0.2 }}
                              >
                                {item.phase} · {item.week}
                              </motion.span>
                              <motion.div animate={{ rotate: isActive ? 180 : 0, opacity: isCondensed ? 0.3 : 0.5 }} transition={{ duration: 0.3 }}>
                                <ChevronDown className={`text-white/30 ${isCondensed ? "h-3 w-3" : "h-4 w-4"}`} />
                              </motion.div>
                            </div>
                            <motion.h3
                              className="font-bold text-white"
                              animate={{
                                fontSize: isActive ? "15px" : isCondensed ? "11px" : "13px",
                                opacity: isCondensed ? 0.5 : 1,
                              }}
                              transition={{ duration: 0.2 }}
                            >
                              {item.title}
                            </motion.h3>
                          </div>
                        </div>

                        <motion.div
                          initial={false}
                          animate={{
                            height: isActive ? "auto" : 0,
                            opacity: isActive ? 1 : 0,
                          }}
                          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="text-xs text-white/50 leading-relaxed pt-3">
                            {item.desc}
                          </p>
                          <div className="flex items-center gap-3 mt-4">
                            <div className={`h-1.5 rounded-full bg-gradient-to-r ${item.color} flex-1 max-w-[140px] overflow-hidden`}>
                              <motion.div
                                className="h-full rounded-full bg-white/25"
                                initial={{ width: "0%" }}
                                animate={{ width: isActive ? "100%" : "0%" }}
                                transition={{ duration: 1.2, delay: 0.15, ease: "easeOut" }}
                              />
                            </div>
                            <span className="text-[10px] text-white/30 font-medium">{item.week}</span>
                          </div>
                        </motion.div>
                      </motion.button>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-12 text-center"
            >
              <div className="inline-flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-6 py-3">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </div>
                <span className="text-xs font-semibold text-emerald-400">Phase 1 can begin within 2 weeks of agreement</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-compliance">
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-5 py-2 mb-6">
                <Shield className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-bold tracking-[0.1em] uppercase text-emerald-400">Compliance & Defence</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-5">
                From Obligation to{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Defensible Evidence</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-8">
                WorkSafe Victoria requires employers to identify, assess, and control psychosocial hazards. Most small builders don't have the tools, time, or expertise to comply. Everperform builds the defensible system of record that protects business owners and their people.
              </motion.p>

              <motion.div variants={stagger} className="space-y-4">
                {[
                  { title: "17 Hazard Coverage", desc: "All 17 Comcare psychosocial hazards assessed through construction-calibrated pulse surveys", icon: Target },
                  { title: "Timestamped Evidence", desc: "Every pulse response, manager action, and intervention recorded with audit-ready timestamps", icon: Clock },
                  { title: "Consultation Trail", desc: "Documented proof of employer-worker consultation — the key defence in any PSH claim", icon: FileCheck },
                  { title: "Director Protection", desc: "Reduces PCBU and director personal liability through proactive, documented risk management", icon: ShieldCheck },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={item.title} variants={fadeUp} className="flex items-start gap-4 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                      <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="h-4 w-4 text-emerald-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                        <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-emerald-500/10 via-white/[0.03] to-cyan-500/10 border border-white/[0.08] rounded-3xl p-8 md:p-10"
            >
              <h3 className="text-lg font-bold text-white mb-8 text-center">The Compliance Loop</h3>
              {(() => {
                const loopItems = [
                  { step: "01", title: "Identify", desc: "Continuous pulse surveys detect psychosocial hazards across the workforce", color: "border-amber-400", bg: "bg-amber-400/10", text: "text-amber-400", glow: "rgba(245,158,11,0.3)", angle: 270 },
                  { step: "02", title: "Assess", desc: "AI-powered risk scoring prioritises hazards by severity and urgency", color: "border-red-400", bg: "bg-red-400/10", text: "text-red-400", glow: "rgba(239,68,68,0.3)", angle: 0 },
                  { step: "03", title: "Control", desc: "Manager-guided interventions and support pathways activated", color: "border-violet-400", bg: "bg-violet-400/10", text: "text-violet-400", glow: "rgba(139,92,246,0.3)", angle: 90 },
                  { step: "04", title: "Record", desc: "Every action timestamped and stored as compliance evidence", color: "border-emerald-400", bg: "bg-emerald-400/10", text: "text-emerald-400", glow: "rgba(16,185,129,0.3)", angle: 180 },
                ];
                return (
                  <div className="relative w-[300px] h-[300px] md:w-[360px] md:h-[360px] mx-auto">
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 360 360">
                      <motion.circle
                        cx="180"
                        cy="180"
                        r="130"
                        fill="none"
                        stroke="url(#loopGradient)"
                        strokeWidth="2"
                        strokeDasharray="8 6"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, ease: "easeOut" }}
                      />
                      <motion.circle
                        cx="180"
                        cy="180"
                        r="130"
                        fill="none"
                        stroke="url(#loopGradient)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="40 777"
                        initial={{ rotate: 0 }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        style={{ transformOrigin: "180px 180px" }}
                        opacity={0.6}
                      />
                      <defs>
                        <linearGradient id="loopGradient" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#f59e0b" />
                          <stop offset="33%" stopColor="#ef4444" />
                          <stop offset="66%" stopColor="#8b5cf6" />
                          <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <motion.div
                        className="text-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, type: "spring" }}
                      >
                        <div className="relative flex h-3 w-3 mx-auto mb-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                        </div>
                        <p className="text-[9px] font-bold tracking-widest uppercase text-white/30">Continuous</p>
                        <p className="text-[9px] font-bold tracking-widest uppercase text-white/30">Compliance</p>
                      </motion.div>
                    </div>

                    {loopItems.map((item, i) => {
                      const r = 130;
                      const rad = (item.angle * Math.PI) / 180;
                      const cx = 50 + (r / 180) * 50 * Math.cos(rad);
                      const cy = 50 + (r / 180) * 50 * Math.sin(rad);
                      const isActive = activeLoop === i;
                      const hasActive = activeLoop !== null;
                      const isCondensed = hasActive && !isActive;
                      return (
                        <motion.div
                          key={item.step}
                          className="absolute z-10"
                          style={{
                            left: `${cx}%`,
                            top: `${cy}%`,
                          }}
                          initial={{ opacity: 0, scale: 0, x: "-50%", y: "-50%" }}
                          whileInView={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.2, type: "spring", stiffness: 200 }}
                        >
                          <motion.button
                            onClick={() => setActiveLoop(isActive ? null : i)}
                            animate={{
                              scale: isActive ? 1.25 : isCondensed ? 0.7 : 1,
                              opacity: isCondensed ? 0.5 : 1,
                            }}
                            whileHover={{ scale: isActive ? 1.3 : isCondensed ? 0.8 : 1.1 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className={`relative rounded-full ${item.bg} border-2 ${item.color} flex flex-col items-center justify-center backdrop-blur-sm cursor-pointer`}
                            style={{
                              width: isActive ? 90 : 72,
                              height: isActive ? 90 : 72,
                              boxShadow: isActive ? `0 0 30px ${item.glow}, 0 0 60px ${item.glow}` : "none",
                              transition: "width 0.3s, height 0.3s, box-shadow 0.3s",
                            }}
                          >
                            <span className={`text-[10px] font-bold ${item.text}`}>{item.step}</span>
                            <span className={`font-bold ${item.text} ${isActive ? "text-[12px]" : "text-[10px]"}`}>{item.title}</span>
                            {isCondensed && (
                              <motion.div
                                className="absolute inset-0 rounded-full bg-black/30"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.2 }}
                              />
                            )}
                          </motion.button>

                          <motion.div
                            initial={false}
                            animate={{
                              opacity: isActive ? 1 : 0,
                              scale: isActive ? 1 : 0.8,
                              y: isActive ? 0 : -5,
                            }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
                            style={{
                              top: item.angle === 180 || item.angle === 90 || item.angle === 0 ? undefined : "calc(100% + 12px)",
                              bottom: item.angle === 180 ? "calc(100% + 12px)" : undefined,
                              ...(item.angle === 90 ? { top: "calc(100% + 12px)" } : {}),
                              ...(item.angle === 0 ? { top: "50%", left: "calc(100% + 16px)", transform: "translateY(-50%)" } : {}),
                            }}
                          >
                            {isActive && (
                              <div className="bg-black/90 border border-white/10 rounded-xl px-4 py-3 w-[180px] md:w-[200px]">
                                <p className={`text-[10px] font-bold ${item.text} mb-1`}>{item.title}</p>
                                <p className="text-[10px] text-white/60 leading-relaxed">{item.desc}</p>
                              </div>
                            )}
                          </motion.div>
                        </motion.div>
                      );
                    })}
                  </div>
                );
              })()}
            </motion.div>
          </div>
        </div>
      </section>

      <section id="platform" className="relative py-16 md:py-20 border-t border-white/[0.06]" data-testid="section-platform">
        <div className="relative max-w-[900px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/[0.03] border border-cyan-500/10 rounded-2xl p-8 md:p-10 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-5">
              <ShieldCheck className="h-6 w-6 text-cyan-400" />
              <p className="text-xs font-bold tracking-[0.15em] uppercase text-cyan-400">WorkSafe Aligned &middot; Australian Sovereign</p>
            </div>
            <p className="text-sm md:text-base text-white/55 leading-relaxed max-w-2xl mx-auto">
              Everperform is fully aligned with WorkSafe Victoria's psychosocial safety framework. All workforce data is hosted on sovereign Australian infrastructure — never offshore. The platform is built with privacy-first architecture, enterprise-grade encryption, and full individual consent controls. Private. Secure. Compliant.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-scale">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-5 py-2 mb-6">
              <TrendingUp className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-bold tracking-[0.1em] uppercase text-emerald-400">Beyond Phase 1</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-5">
              20 Businesses Today.{" "}
              <span className="bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">6,000 Tomorrow.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              Phase 1 isn't just about compliance — it's the foundation for industry-wide workforce intelligence that positions MBV as the national leader in construction wellbeing. After the 90-day review confirms fit for purpose, the program opens to the full membership.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              {
                icon: BarChart3,
                title: "Industry Intelligence Platform",
                desc: "Aggregate, deidentified data across Phase 1 creates industry-wide threat pattern intelligence. This is Everperform as a business intelligence platform for the entire construction sector — not just an HR tool.",
                color: "text-amber-400",
                bg: "bg-amber-500/10",
              },
              {
                icon: Award,
                title: "National Construction Reference",
                desc: "A validated Phase 1 becomes the credible national reference for workforce wellbeing across the entire Australian construction industry. First-mover advantage that establishes the standard.",
                color: "text-violet-400",
                bg: "bg-violet-500/10",
              },
              {
                icon: Users,
                title: "Union & Industry Alignment",
                desc: "As the industry landscape shifts post-CFMEU, there's an emerging window where employers, unions, and industry bodies can align on worker wellbeing. Everperform sits at that intersection.",
                color: "text-cyan-400",
                bg: "bg-cyan-500/10",
              },
              {
                icon: Shield,
                title: "Insurance Channel",
                desc: "Strengthens the insurance referral relationship and creates evidence-based pathways for premium reduction based on proactive risk management and compliance posture.",
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} variants={fadeUp} className={`${item.bg} border border-white/[0.08] rounded-2xl p-6 md:p-8`}>
                  <Icon className={`h-7 w-7 ${item.color} mb-4`} />
                  <h3 className="text-base font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="relative py-16 border-t border-white/[0.06]" data-testid="section-quote">
        <div className="relative max-w-3xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-white/[0.03] to-white/[0.06] border border-white/[0.08] rounded-2xl p-8 md:p-12"
          >

            <p className="text-2xl md:text-3xl font-bold text-white/80 leading-snug mb-6">
              Protecting the future of those<br />who build <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">our</span> future.
            </p>
            <p className="text-base md:text-lg text-white/40 italic leading-relaxed mb-6">
              Every construction worker who walks onto a site deserves to walk off it safely — not just physically, but mentally. We can't keep losing people to a crisis we have the tools to detect.
            </p>
            <div className="flex items-center justify-center gap-2">
              <div className="h-px w-8 bg-amber-500/30" />
              <p className="text-xs text-amber-400/60 font-medium tracking-wider uppercase">Master Builders Victoria × Everperform</p>
              <div className="h-px w-8 bg-amber-500/30" />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-contact">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.08)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[700px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-10"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-5 py-2 mb-6">
              <Heart className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-bold tracking-[0.1em] uppercase text-amber-400">Start the Conversation</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-4">
              Let's Protect{" "}
              <span className="bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">Victoria's Builders</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              Interested in learning more about how Everperform can support your workforce? Leave your details and we'll connect you with our team.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <LeadCaptureForm />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-10 bg-gradient-to-r from-amber-600/15 via-violet-500/10 to-amber-600/15 border border-white/[0.12] rounded-2xl p-8 backdrop-blur-sm"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="text-center md:text-left">
                <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-amber-400 mb-3">Everperform</p>
                <p className="text-sm text-white font-semibold">Matt Von der Muhll</p>
                <p className="text-xs text-white/50">matt.vondermuhll@everperform.com</p>
                <p className="text-xs text-white/50">+61 409 133 561</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-amber-400 mb-3">Everperform</p>
                <p className="text-sm text-white font-semibold">Simon Thomson</p>
                <p className="text-xs text-white/50">simon.thomson@everperform.com</p>
                <p className="text-xs text-white/50">+61 409 355 508</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 flex items-center justify-center gap-6"
          >
            <img src={mbvLogo} alt="Master Builders Victoria" className="h-10 w-auto opacity-50" />
            <img src={everperformLogo} alt="Everperform" className="h-5 w-auto opacity-50" />
          </motion.div>

          <p className="text-[10px] text-white/20 mt-8 text-center">
            This document is confidential and intended for authorised Master Builders Victoria representatives. © 2026 Everperform.
          </p>
        </div>
      </section>
    </div>
  );
}
