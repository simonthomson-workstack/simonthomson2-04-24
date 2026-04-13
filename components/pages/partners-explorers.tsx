"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Shield,
  Heart,
  Brain,
  Activity,
  Users,
  TrendingUp,
  CheckCircle,
  Sparkles,
  Clock,
  AlertTriangle,
  Eye,
  MessageSquare,
  ShieldCheck,
  FileCheck,
  Leaf,
  Building2,
  Smartphone,
  Phone,
  BarChart3,
  ChevronRight,
  ArrowUpRight,
  RefreshCw,
  UserCheck,
  Scale,
  BookOpen,
  Mail,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const explorersLogo = "/assets/explorers-logo.png";
const everperformLogo = "/assets/Everperform_Logo_White_&_Trans_1774342713551.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const problemCards = [
  {
    icon: AlertTriangle,
    signal: "Psychosocial injury rates 2\u00d7 the national average",
    stat: "14.2",
    statLabel: "claims per million hours",
    reality: "ECEC workers experience psychosocial injury claim rates more than double the all-industry rate of 6.5. This isn\u2019t a perception problem. It\u2019s a measured, compensable harm.",
    source: "Jobs & Skills Australia, 2024",
    color: "text-red-400",
    iconBg: "bg-gradient-to-br from-red-500 to-rose-600",
    gradient: "from-red-500/15 to-red-500/5",
    border: "border-red-500/25",
    glow: "rgba(239,68,68,0.1)",
    barColor: "bg-red-500",
  },
  {
    icon: Eye,
    signal: "You can\u2019t manage what you can\u2019t see",
    stat: "268K",
    statLabel: "ECEC workers nationally",
    reality: "91% female workforce facing systemic psychosocial risks \u2014 high job demands, exposure to trauma, violence, and bullying. Centre managers may not surface concerns until it\u2019s too late.",
    source: "2024 National ECEC Workforce Census",
    color: "text-amber-400",
    iconBg: "bg-gradient-to-br from-amber-500 to-orange-600",
    gradient: "from-amber-500/15 to-amber-500/5",
    border: "border-amber-500/25",
    glow: "rgba(245,158,11,0.1)",
    barColor: "bg-amber-500",
  },
  {
    icon: Clock,
    signal: "Annual surveys are too slow",
    stat: "12mo",
    statLabel: "blind spot per cycle",
    reality: "Research shows educators in lower-wellbeing profiles report significantly higher intentions to resign. By the time an annual survey reveals a problem, your best educators have already left.",
    source: "Early Childhood Education & Development, 2024",
    color: "text-orange-400",
    iconBg: "bg-gradient-to-br from-orange-500 to-amber-600",
    gradient: "from-orange-500/15 to-orange-500/5",
    border: "border-orange-500/25",
    glow: "rgba(249,115,22,0.1)",
    barColor: "bg-orange-500",
  },
  {
    icon: Scale,
    signal: "Victorian policy now mandates psychosocial risk registers",
    stat: "5",
    statLabel: "core risks required in OHS registers",
    reality: "Victorian education policy requires services to identify psychosocial hazards \u2014 work-related violence, bullying, sexual harassment, exposure to trauma, and high job demands.",
    source: "Victorian DET Psychological Health & Safety Policy",
    color: "text-violet-400",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    gradient: "from-violet-500/15 to-violet-500/5",
    border: "border-violet-500/25",
    glow: "rgba(139,92,246,0.1)",
    barColor: "bg-violet-500",
  },
  {
    icon: ShieldCheck,
    signal: "Director risk is personal",
    stat: "$58.6K",
    statLabel: "median cost per mental health claim",
    reality: "WHS officer duties are non-delegable. If an educator makes a psychosocial injury claim and you can\u2019t show you had a system in place, the exposure is personal.",
    source: "Safe Work Australia",
    color: "text-rose-400",
    iconBg: "bg-gradient-to-br from-rose-500 to-pink-600",
    gradient: "from-rose-500/15 to-rose-500/5",
    border: "border-rose-500/25",
    glow: "rgba(244,63,94,0.1)",
    barColor: "bg-rose-500",
  },
  {
    icon: Users,
    signal: "4,500+ vacancies and rising",
    stat: "11%",
    statLabel: "EC teacher registration growth in one year",
    reality: "The sector is in \u201ccrisis\u201d with over 4,500 vacancies at any given time. Demand is accelerating faster than supply across Victoria.",
    source: "Child Care Alliance / VIT Registration Data",
    color: "text-blue-400",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    gradient: "from-blue-500/15 to-blue-500/5",
    border: "border-blue-500/25",
    glow: "rgba(59,130,246,0.1)",
    barColor: "bg-blue-500",
  },
];

const pillars = [
  {
    icon: Shield,
    pillar: "Compliance & Risk Mitigation",
    headline: "Meet your psychosocial safety obligations \u2014 documented and defensible",
    color: "from-[#1B2A4A] to-[#263b5e]",
    accent: "text-sky-400",
    border: "border-sky-500/20",
    iconBg: "bg-sky-500/15",
    bullets: [
      "Weekly pulse data creates a continuous, time-stamped record of educator wellbeing signals across every centre",
      "Named, transparent data means you can identify exactly which teams, centres, or individuals need support",
      "Fully auditable System of Record protects directors by demonstrating proactive identification and response",
      "If a claim is made, you have documented evidence that you had a system in place, you saw the signals, and you acted",
      "Satisfies Victorian requirements to include five core psychosocial risks in OHS registers and demonstrate systematic controls",
    ],
  },
  {
    icon: Heart,
    pillar: "Wellbeing & Early Warning",
    headline: "See what\u2019s really happening \u2014 before it becomes a crisis",
    color: "from-[#0d2e2a] to-[#143d36]",
    accent: "text-emerald-400",
    border: "border-emerald-500/20",
    iconBg: "bg-emerald-500/15",
    bullets: [
      "Pulse engine surfaces early warning signals for burnout, disengagement, workload stress, and relationship breakdown",
      "Centre managers receive AI-guided conversation prompts \u2014 the right conversation, with the right person, at the right time",
      "Moves your approach from reactive (\u201cthey just resigned\u201d) to proactive (\u201clet\u2019s check in on Sarah\u201d)",
      "Research confirms: educators in higher-wellbeing profiles show significantly lower intention to resign \u2014 wellbeing directly predicts retention",
      "Named transparency means leadership can see where managers are supporting teams \u2014 and where they aren\u2019t",
    ],
  },
  {
    icon: TrendingUp,
    pillar: "Performance & Engagement",
    headline: "Wellbeing-led performance \u2014 the sustainable way to grow",
    color: "from-[#1a1a40] to-[#252560]",
    accent: "text-blue-400",
    border: "border-blue-500/20",
    iconBg: "bg-blue-500/15",
    bullets: [
      "When educators feel supported, seen, and heard, they deliver better outcomes for children and families",
      "Unify pulse sentiment with operational metrics to understand the connection between wellbeing and performance",
      "Identify high performers carrying unsustainable loads \u2014 the most dangerous attrition risk",
      "Lift underperformance with insight rather than guesswork",
      "Services with better retention invest in protected non-contact time, clear role boundaries, and structured support \u2014 Everperform tracks whether those levers are working",
    ],
  },
];

const stats = [
  { value: "14.2", label: "psychosocial claims per million hours in ECEC \u2014 vs 6.5 all-industry", source: "Jobs & Skills Australia" },
  { value: "268K", label: "ECEC workers nationally, 91% female \u2014 systemic psychosocial exposure", source: "2024 National Census" },
  { value: "4,500+", label: "ECEC vacancies advertised at any point in time across Australia", source: "Child Care Alliance" },
  { value: "11%", label: "growth in Victorian EC teacher registrations in a single year", source: "VIT Workforce Data 2023" },
  { value: "$58,615", label: "median cost per mental health workers\u2019 compensation claim", source: "Safe Work Australia" },
  { value: "5", label: "core psychosocial risks Victorian services must now include in OHS registers", source: "Victorian DET" },
];

const comparisonRows = [
  { survey: "Once a year \u2014 problems fester for 12 months", ep: "Weekly \u2014 issues surfaced in days" },
  { survey: "Anonymous \u2014 can\u2019t action at individual level", ep: "Named and transparent \u2014 support the right person" },
  { survey: "Aggregated \u2014 hides centre-level variation", ep: "Centre-by-centre, team-by-team, person-by-person" },
  { survey: "No compliance trail \u2014 just a snapshot", ep: "Continuous, time-stamped System of Record" },
  { survey: "No conversation guidance", ep: "AI-guided prompts for managers" },
  { survey: "Reactive by design", ep: "Proactive by design" },
  { survey: "Survey fatigue \u2014 response rates declining", ep: "60-second pulse \u2014 consistently high engagement" },
];

const timelinePhases = [
  {
    phase: "1",
    title: "Configure",
    timeframe: "Week 1\u20132",
    desc: "Everperform maps your centre structure, teams, and reporting hierarchy. We configure pulse questions relevant to early childhood education and your specific priorities.",
    icon: Building2,
    color: "from-violet-500 to-purple-400",
    accent: "text-violet-400",
  },
  {
    phase: "2",
    title: "Launch",
    timeframe: "Week 3",
    desc: "Educators receive their first weekly pulse \u2014 a simple, 60-second check-in via mobile. Centre managers are briefed on how to read and act on insights.",
    icon: Smartphone,
    color: "from-emerald-500 to-green-400",
    accent: "text-emerald-400",
  },
  {
    phase: "3",
    title: "First Signals",
    timeframe: "Week 4\u20136",
    desc: "Within 2\u20134 weeks of pulse data, patterns emerge. Leadership sees centre-by-centre wellbeing trends and receives AI-guided conversation recommendations.",
    icon: Activity,
    color: "from-amber-500 to-yellow-400",
    accent: "text-amber-400",
  },
  {
    phase: "4",
    title: "System of Record",
    timeframe: "Week 8+",
    desc: "A documented, auditable trail of proactive psychosocial hazard identification and management response \u2014 the foundation of your compliance defence.",
    icon: FileCheck,
    color: "from-blue-500 to-cyan-400",
    accent: "text-blue-400",
  },
  {
    phase: "5",
    title: "Ongoing Intelligence",
    timeframe: "Ongoing",
    desc: "Continuous data builds richer insight \u2014 seasonal patterns, post-incident responses, team dynamics, leadership effectiveness, and strategic workforce planning.",
    icon: Brain,
    color: "from-rose-500 to-pink-400",
    accent: "text-rose-400",
  },
];

const stakeholderBenefits = [
  {
    title: "For Directors",
    icon: Building2,
    color: "text-violet-400",
    border: "border-violet-500/20",
    gradient: "from-violet-500/10 to-violet-500/5",
    benefits: [
      "Real-time visibility across all 20+ centres \u2014 no more relying on centre managers to self-report",
      "Documented compliance with psychosocial safety regulations \u2014 auditable, defensible, time-stamped",
      "Personal risk mitigation \u2014 demonstrate proactive due diligence as WHS officers",
      "Early warning of retention risks, burnout patterns, and centre-level culture issues",
      "Data to support strategic decisions about centre resourcing, leadership development, and growth",
    ],
  },
  {
    title: "For Centre Managers",
    icon: UserCheck,
    color: "text-emerald-400",
    border: "border-emerald-500/20",
    gradient: "from-emerald-500/10 to-emerald-500/5",
    benefits: [
      "AI-guided conversation starters \u2014 know what to say and when to say it",
      "Shift from guessing to knowing \u2014 understand each educator\u2019s wellbeing trajectory",
      "Build stronger relationships through structured, supported check-ins",
      "Identify educators who need support before it becomes a performance or attendance issue",
      "Demonstrate leadership effectiveness through measurable team outcomes",
    ],
  },
  {
    title: "For Educators",
    icon: Heart,
    color: "text-rose-400",
    border: "border-rose-500/20",
    gradient: "from-rose-500/10 to-rose-500/5",
    benefits: [
      "A weekly voice that\u2019s actually heard \u2014 not an anonymous form that disappears into a spreadsheet",
      "Confidence that leadership sees their challenges and is acting on them",
      "Earlier support when things get tough \u2014 before burnout sets in",
      "A workplace that practises what it preaches about care",
      "Transparent, fair treatment across all centres \u2014 consistency of experience",
    ],
  },
];

const complianceDefencePoints = [
  { icon: Clock, label: "Time-stamped pulse data", desc: "showing you were continuously monitoring educator wellbeing" },
  { icon: Eye, label: "Named transparency", desc: "proving you could identify individuals at risk \u2014 not hiding behind anonymous aggregates" },
  { icon: MessageSquare, label: "Conversation records", desc: "showing managers were prompted to \u2014 and did \u2014 engage with educators showing warning signals" },
  { icon: ArrowUpRight, label: "Escalation documentation", desc: "demonstrating appropriate response to deteriorating signals" },
  { icon: TrendingUp, label: "Trend data", desc: "proving sustained, systematic approach \u2014 not ad hoc or reactive" },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function LeadCaptureForm() {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organisation: "Explorers Early Learning",
    role: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => { setMounted(true); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/explorers-lead", {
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

  if (!mounted) {
    return (
      <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8 md:p-10 min-h-[400px] flex items-center justify-center">
        <div className="text-sm text-white/30">Loading form...</div>
      </div>
    );
  }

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
        <h3 className="text-xl font-bold text-white mb-2" data-testid="text-form-success">Thank You</h3>
        <p className="text-sm text-white/50">We\u2019ll be in touch shortly to discuss how Everperform can support Explorers Early Learning.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8 md:p-10 space-y-5" data-testid="form-explorers-lead" suppressHydrationWarning>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Full Name *</label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500/50 transition-colors"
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
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500/50 transition-colors"
            placeholder="you@explorers.com.au"
            data-testid="input-email"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Phone</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500/50 transition-colors"
            placeholder="+61 4XX XXX XXX"
            data-testid="input-phone"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Your Role</label>
          <input
            type="text"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500/50 transition-colors"
            placeholder="e.g. Director, Centre Manager"
            data-testid="input-role"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-white/60 mb-2">Message (optional)</label>
        <textarea
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={3}
          className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500/50 transition-colors resize-none"
          placeholder="Any questions or specific areas you'd like to discuss..."
          data-testid="input-message"
        />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-400">Something went wrong. Please try again or contact us directly.</p>
      )}
      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full gap-2 bg-gradient-to-r from-[#8144EC] to-[#5058FF] hover:from-[#9258f5] hover:to-[#6068ff] border-0 text-white py-6 text-base font-semibold rounded-xl"
        data-testid="button-submit-explorers-lead"
      >
        {status === "submitting" ? (
          "Submitting..."
        ) : (
          <>
            Book a Demo <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
      <p className="text-[10px] text-white/20 text-center">
        Your information is secure and will only be used to connect you with the Everperform team.
      </p>
    </form>
  );
}

export default function PartnersExplorers() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <div className="min-h-screen text-white overflow-x-hidden relative dark">
      <Navigation />

      <div className="sticky top-16 z-[45] bg-[#0a0a14]/95 backdrop-blur-xl border-b border-white/[0.06]" data-testid="subnav-explorers">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={explorersLogo} alt="Explorers Early Learning" className="h-7 w-auto" data-testid="img-explorers-logo-subnav" />
            <div className="w-px h-5 bg-white/15" />
            <span className="text-[11px] font-semibold text-white/40 tracking-wide uppercase hidden sm:block">Partner Page</span>
          </div>
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide -mx-2 px-2">
            <button onClick={() => scrollToSection("challenge")} className="text-[13px] font-medium text-white/50 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/[0.06] whitespace-nowrap" data-testid="nav-challenge">The Challenge</button>
            <button onClick={() => scrollToSection("pillars")} className="text-[13px] font-medium text-white/50 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/[0.06] whitespace-nowrap" data-testid="nav-pillars">How It Works</button>
            <button onClick={() => scrollToSection("explorers")} className="text-[13px] font-medium text-white/50 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/[0.06] whitespace-nowrap" data-testid="nav-explorers-benefits">For Explorers</button>
            <button onClick={() => scrollToSection("defence")} className="text-[13px] font-medium text-white/50 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/[0.06] whitespace-nowrap" data-testid="nav-defence">Compliance</button>
            <button onClick={() => scrollToSection("contact")} className="text-[13px] font-medium text-white/50 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/[0.06] whitespace-nowrap" data-testid="nav-contact">Contact</button>
          </div>
        </div>
      </div>

      <div className="bg-[#0a0a14]">
      {/* HERO */}
      <section className="relative overflow-hidden" data-testid="section-explorers-hero">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(129,68,236,0.12)_0%,transparent_60%)]" />
          <div className="absolute bottom-0 right-1/4 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(35,193,151,0.08)_0%,transparent_70%)]" />
          <div className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#8144EC]/20 to-transparent" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-[#8144EC]/10 border border-[#8144EC]/20 rounded-full px-5 py-2 mb-8">
                <Leaf className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-bold tracking-[0.1em] uppercase text-[#8144EC]">Prepared for Explorers Early Learning</span>
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl lg:text-[56px] font-bold mb-6 leading-[1.08] tracking-[-0.02em]" data-testid="text-hero-heading">
                Your educators care for<br />Victoria&apos;s future.<br />
                <span className="bg-gradient-to-r from-[#8144EC] via-[#5058FF] to-[#23C197] bg-clip-text text-transparent">
                  How can we care for them?
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-lg md:text-xl text-white/50 max-w-2xl mb-6 leading-relaxed">
                Explorers Early Learning has built something rare &mdash; a family-owned childcare group where quality and culture genuinely come first. Everperform helps protect that culture by giving your leadership team the visibility to support educators before burnout, disengagement, or compliance risks take hold.
              </motion.p>

              <motion.p variants={fadeUp} className="text-sm text-white/30 max-w-xl mb-10">
                A bespoke proposal for the Explorers Early Learning leadership team &mdash; April 2026
              </motion.p>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col gap-4"
            >
              <div className="rounded-2xl overflow-hidden border border-white/[0.08] aspect-[16/10] mb-4">
                <img src="/assets/educator-classroom.jpg" alt="Educator in a bright early learning classroom" className="w-full h-full object-cover" data-testid="img-hero-educator" />
              </div>
              <div className="relative bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 md:p-8 backdrop-blur-sm">
                <div className="flex items-center gap-4 mb-6">
                  <img src={explorersLogo} alt="Explorers" className="h-20 lg:h-28 w-auto" data-testid="img-explorers-logo-hero" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { val: "20+", label: "Purpose-built centres across Victoria", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
                    { val: "500+", label: "Educators and staff \u2014 96%+ women", color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
                    { val: "4.8\u2605", label: "From 1,000+ family reviews", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
                    { val: "2004", label: "Family-owned since founding", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
                  ].map((card) => (
                    <div key={card.val} className={`${card.bg} border rounded-xl p-3 md:p-4 flex flex-col gap-1.5`} data-testid={`card-hero-stat-${card.val}`}>
                      <div className={`text-xl md:text-[28px] font-extrabold leading-none tracking-[-0.04em] ${card.color}`}>{card.val}</div>
                      <div className="text-[10px] md:text-[11px] font-medium text-white/50 leading-snug">{card.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTOR CONTEXT BAR */}
      <div className="bg-white/[0.02] border-y border-white/[0.06] px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { icon: AlertTriangle, text: "Psychosocial injury claims 2\u00d7 all-industry rate in ECEC" },
            { icon: Scale, text: "Victorian policy: 5 psychosocial risks mandatory in OHS registers" },
            { icon: Users, text: "268,000 ECEC workers nationally \u2014 91% female" },
            { icon: Heart, text: "Lower wellbeing = higher resignation intention (peer-reviewed)" },
            { icon: ShieldCheck, text: "Non-delegable director duties under WHS law" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-3 sm:py-4 px-4 sm:px-5 border-b sm:border-b-0 lg:border-r border-white/[0.06] last:border-b-0 last:border-r-0 text-[12px] font-medium text-white/50">
              <item.icon className="h-4 w-4 text-[#8144EC] shrink-0" />
              {item.text}
            </div>
          ))}
        </div>
      </div>

      {/* THE PROBLEM */}
      <section id="challenge" className="relative px-6 md:px-12 py-24" data-testid="section-challenge">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(129,68,236,0.06)_0%,transparent_65%)] pointer-events-none" />
        <div className="max-w-[1400px] mx-auto relative z-[1]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-[#8144EC] mb-3">
              The Critical Challenge
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
              The challenge no one talks about in early learning
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              Australia&apos;s ECEC workforce is in crisis. With 268,000 workers nationally facing psychosocial injury claim rates more than double the all-industry average, and over 4,500 vacancies advertised at any given time, the sector is under unprecedented pressure. Educators face a unique cocktail of hazards &mdash; high job demands, exposure to traumatic events, aggression, and bullying. When they burn out, children suffer. And the regulatory landscape has fundamentally changed.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {problemCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative overflow-hidden bg-gradient-to-b ${card.gradient} border ${card.border} rounded-2xl p-7 cursor-default`}
                style={{ boxShadow: `0 4px 40px ${card.glow}` }}
                data-testid={`card-problem-${i}`}
              >
                <div className={`absolute top-0 left-0 w-full h-1 ${card.barColor}`} />
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center shadow-lg`}>
                    <card.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-extrabold leading-none tracking-tight ${card.color}`}>{card.stat}</div>
                    <div className="text-[10px] text-white/35 mt-0.5">{card.statLabel}</div>
                  </div>
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-snug">{card.signal}</h3>
                <p className="text-[13px] text-white/45 leading-relaxed mb-4">{card.reality}</p>
                {card.source && (
                  <div className="flex items-center gap-2 pt-3 border-t border-white/[0.06]">
                    <BookOpen className="h-3 w-3 text-white/20 shrink-0" />
                    <p className="text-[10px] text-white/25 font-medium">{card.source}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* THREE PILLARS */}
      <section id="pillars" className="relative overflow-hidden px-6 md:px-12 py-24" data-testid="section-pillars">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(35,193,151,0.06)_0%,transparent_65%)] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(40,102,214,0.06)_0%,transparent_65%)] pointer-events-none" />
        </div>
        <div className="max-w-[1400px] mx-auto relative z-[1]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-[#23C197] mb-3">
              The Everperform Intelligence Platform
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
              One platform. Three outcomes that matter.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              Everperform transforms weekly pulse signals into precise, prioritised intelligence &mdash; giving Explorers&apos; leadership team the clarity to meet compliance obligations, protect educator wellbeing, and drive sustainable performance across every centre.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`bg-gradient-to-b ${pillar.color} border ${pillar.border} rounded-2xl p-8 flex flex-col`}
                data-testid={`card-pillar-${i}`}
              >
                <div className={`w-12 h-12 rounded-xl ${pillar.iconBg} flex items-center justify-center mb-5`}>
                  <pillar.icon className={`h-6 w-6 ${pillar.accent}`} />
                </div>
                <p className={`text-xs font-bold tracking-[0.1em] uppercase ${pillar.accent} mb-2`}>{pillar.pillar}</p>
                <h3 className="text-xl font-bold text-white mb-5 leading-snug">{pillar.headline}</h3>
                <ul className="space-y-3 flex-1">
                  {pillar.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-sm text-white/50 leading-relaxed">
                      <CheckCircle className={`h-4 w-4 ${pillar.accent} shrink-0 mt-0.5`} />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTELLIGENCE ENGINE — ANIMATED */}
      <section className="relative overflow-hidden px-6 md:px-12 py-24" style={{ background: "linear-gradient(135deg, #0f0a1e 0%, #1a0f3c 30%, #0d1a2e 70%, #050d14 100%)" }} data-testid="section-engine">
        <div className="absolute -top-32 -right-32 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(129,68,236,0.2)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(35,193,151,0.12)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div className="max-w-[1400px] mx-auto relative z-[1]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-violet-400 mb-3">
              The Everperform Intelligence Engine
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-5 max-w-3xl">
              Continuous intelligence. Not a point-in-time snapshot.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed max-w-2xl">
              Everperform replaces the annual survey cycle with a continuous intelligence loop &mdash; giving Explorers&apos; leadership team real-time visibility into educator wellbeing, compliance posture, and centre-level performance across all 20+ locations.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16 items-center">
            {/* Animated Orbiting Cycle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center order-2 lg:order-1"
            >
              <div className="relative w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] md:w-[420px] md:h-[420px]">
                {/* Outer ring */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                  <circle cx="200" cy="200" r="170" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
                  <motion.circle
                    cx="200" cy="200" r="170"
                    fill="none"
                    stroke="url(#gradient-ring)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="1068"
                    initial={{ strokeDashoffset: 1068 }}
                    whileInView={{ strokeDashoffset: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2.5, ease: "easeInOut" }}
                  />
                  <defs>
                    <linearGradient id="gradient-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8144EC" />
                      <stop offset="33%" stopColor="#23C197" />
                      <stop offset="66%" stopColor="#2866D6" />
                      <stop offset="100%" stopColor="#8144EC" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Inner ring */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                  <circle cx="200" cy="200" r="110" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" />
                </svg>

                {/* Centre label */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      animate={prefersReducedMotion ? {} : { scale: [1, 1.05, 1] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#8144EC] to-[#23C197] bg-clip-text text-transparent mb-1"
                    >
                      EP
                    </motion.div>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Continuous Loop</p>
                  </div>
                </div>

                {/* Orbiting nodes */}
                {[
                  { label: "Identify", angle: 0, icon: Eye, color: "from-violet-500 to-violet-600", delay: 0 },
                  { label: "Assess", angle: 90, icon: Activity, color: "from-emerald-500 to-emerald-600", delay: 0.3 },
                  { label: "Control", angle: 180, icon: Shield, color: "from-blue-500 to-blue-600", delay: 0.6 },
                  { label: "Record", angle: 270, icon: FileCheck, color: "from-amber-500 to-amber-600", delay: 0.9 },
                ].map((node) => {
                  const rad = (node.angle - 90) * (Math.PI / 180);
                  const rPct = 42.5;
                  const xPct = 50 + rPct * Math.cos(rad);
                  const yPct = 50 + rPct * Math.sin(rad);
                  return (
                    <div
                      key={node.label}
                      className="absolute"
                      style={{ left: `${xPct}%`, top: `${yPct}%` }}
                    >
                      <motion.div
                        className="relative"
                        style={{ transform: "translate(-50%, -50%)" }}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: node.delay + 0.8, type: "spring", stiffness: 200 }}
                      >
                        <motion.div
                          whileHover={{ scale: 1.15 }}
                          className={`w-16 h-16 md:w-[72px] md:h-[72px] rounded-2xl bg-gradient-to-br ${node.color} flex flex-col items-center justify-center shadow-lg cursor-default`}
                        >
                          <node.icon className="h-5 w-5 text-white mb-0.5" />
                          <span className="text-[9px] font-bold text-white/90 uppercase tracking-wide">{node.label}</span>
                        </motion.div>
                      </motion.div>
                    </div>
                  );
                })}

                {/* Orbiting dot — true circular path via rotating wrapper */}
                {!prefersReducedMotion && (
                  <motion.div
                    className="absolute inset-0"
                    style={{ transformOrigin: "center center" }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    aria-hidden="true"
                  >
                    <div
                      className="absolute w-3 h-3 rounded-full bg-[#8144EC] shadow-[0_0_12px_rgba(129,68,236,0.6)]"
                      style={{ left: "calc(50% - 6px)", top: "7.5%" }}
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Engine feature cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 order-1 lg:order-2">
              {[
                {
                  icon: Smartphone,
                  title: "60-Second Weekly Pulse",
                  desc: "Educators complete a quick mobile check-in each week. No apps to install, no training required. Data flows automatically into your centre dashboards.",
                  color: "text-violet-400",
                  border: "border-violet-500/20",
                  glow: "rgba(129,68,236,0.08)",
                },
                {
                  icon: Brain,
                  title: "AI-Guided Conversations",
                  desc: "Centre managers receive intelligent conversation prompts based on real-time signals. The right conversation, with the right educator, at the right time.",
                  color: "text-emerald-400",
                  border: "border-emerald-500/20",
                  glow: "rgba(35,193,151,0.08)",
                },
                {
                  icon: BarChart3,
                  title: "Centre-by-Centre Dashboards",
                  desc: "Directors see every centre\u2019s wellbeing trajectory in one view. Spot outliers, track trends, and compare performance across your entire network.",
                  color: "text-blue-400",
                  border: "border-blue-500/20",
                  glow: "rgba(40,102,214,0.08)",
                },
                {
                  icon: ShieldCheck,
                  title: "Auditable System of Record",
                  desc: "Every pulse response, conversation, and intervention is time-stamped and documented. Your compliance defence builds automatically, week by week.",
                  color: "text-amber-400",
                  border: "border-amber-500/20",
                  glow: "rgba(245,158,11,0.08)",
                },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`bg-white/[0.04] border ${card.border} rounded-2xl p-6 flex flex-col gap-3 cursor-default`}
                  style={{ boxShadow: `0 4px 32px ${card.glow}` }}
                  data-testid={`card-engine-${i}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center`}>
                      <card.icon className={`h-5 w-5 ${card.color}`} />
                    </div>
                    <p className="text-sm font-bold text-white">{card.title}</p>
                  </div>
                  <p className="text-[12px] text-white/50 leading-relaxed">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WELLBEING-PERFORMANCE CYCLE */}
      <section className="bg-white/[0.02] border-y border-white/[0.06] px-6 md:px-12 py-24" data-testid="section-cycle">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center max-w-3xl mx-auto mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-[#2866D6] mb-3">
              The Virtuous Cycle
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
              Better wellbeing. Better outcomes. Better business.
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-2">
              {[
                { label: "Educator feels supported", gradient: "from-[#8144EC] to-[#6B3FCF]" },
                { label: "Engagement increases", gradient: "from-[#6B3FCF] to-[#5058FF]" },
                { label: "Performance improves", gradient: "from-[#5058FF] to-[#2866D6]" },
                { label: "Children thrive", gradient: "from-[#2866D6] to-[#1E9E7F]" },
                { label: "Families stay", gradient: "from-[#1E9E7F] to-[#23C197]" },
                { label: "Centre reputation grows", gradient: "from-[#23C197] to-[#2BCBA3]" },
                { label: "Business grows", gradient: "from-[#2BCBA3] to-[#5058FF]" },
                { label: "Reinvest in educators", gradient: "from-[#5058FF] to-[#8144EC]" },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`bg-gradient-to-r ${step.gradient} border border-white/[0.15] rounded-xl px-3 py-2.5 md:px-4 md:py-3 text-xs md:text-sm font-semibold text-white whitespace-nowrap shadow-lg`}>
                    {step.label}
                  </div>
                  {i < 7 && <ArrowRight className="h-4 w-4 text-white/40 shrink-0 hidden lg:block" />}
                  {i === 7 && <RefreshCw className="h-4 w-4 text-[#23C197] shrink-0 hidden lg:block" />}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-5 text-center"
                data-testid={`card-stat-${i}`}
              >
                <div className="text-2xl md:text-3xl font-extrabold text-white mb-1 tracking-tight">{stat.value}</div>
                <div className="text-[11px] text-white/40 leading-snug mb-2">{stat.label}</div>
                <div className="text-[9px] text-white/20 uppercase tracking-wider">{stat.source}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STAKEHOLDER BENEFITS */}
      <section id="explorers" className="px-6 md:px-12 py-24" data-testid="section-stakeholders">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-emerald-400 mb-3">
              Tailored for Explorers
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
              What this looks like for your group
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {stakeholderBenefits.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className={`bg-gradient-to-b ${s.gradient} border ${s.border} rounded-2xl p-8`}
                data-testid={`card-stakeholder-${i}`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <s.icon className={`h-6 w-6 ${s.color}`} />
                  <h3 className="text-lg font-bold text-white">{s.title}</h3>
                </div>
                <ul className="space-y-3">
                  {s.benefits.map((b, j) => (
                    <li key={j} className="flex gap-3 text-sm text-white/50 leading-relaxed">
                      <CheckCircle className={`h-4 w-4 ${s.color} shrink-0 mt-0.5`} />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HUMANITY IMAGE BAND */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {[
            { src: "/assets/educator-classroom.jpg", alt: "Educator smiling in a creative early learning space" },
            { src: "/assets/toddler-playing.jpg", alt: "Toddler engaged in play-based learning" },
            { src: "/assets/child-blocks.jpg", alt: "Young child building with colourful blocks" },
            { src: "/assets/child-building.jpg", alt: "Child developing fine motor skills with building blocks" },
          ].map((img, i) => (
            <div key={i} className="aspect-[16/9] overflow-hidden relative group">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-testid={`img-band-${i}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a14]/60 to-transparent" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <p className="text-white/80 text-lg md:text-2xl font-bold tracking-tight text-center drop-shadow-lg px-4">
            Because every educator deserves to thrive
          </p>
        </div>
      </motion.div>

      {/* IMPLEMENTATION TIMELINE */}
      <section className="bg-white/[0.02] border-y border-white/[0.06] px-6 md:px-12 py-24" data-testid="section-timeline">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-amber-400 mb-3">
              Implementation
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
              Simple to start. Fast to see results.
            </motion.h2>
          </motion.div>

          <div className="relative">
            <div className="hidden lg:block absolute top-[32px] left-[5%] right-[5%] h-[2px] bg-white/[0.06] z-0" />
            <motion.div
              className="hidden lg:block absolute top-[32px] left-[5%] right-[5%] h-[2px] z-[1] origin-left"
              style={{ background: "linear-gradient(to right, #8144EC, #23C197, #f59e0b, #2866D6, #f43f5e)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-[1]">
              {timelinePhases.map((phase, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  data-testid={`card-timeline-${i}`}
                >
                  <div className="flex flex-col items-center text-center">
                    <motion.div
                      className={`relative w-16 h-16 rounded-full bg-gradient-to-br ${phase.color} flex items-center justify-center mb-4 shadow-lg`}
                      whileHover={{ scale: 1.1 }}
                    >
                      <phase.icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <span className={`text-[10px] font-bold tracking-wide uppercase ${phase.accent} mb-1`}>{phase.timeframe}</span>
                    <h3 className="text-base font-bold text-white mb-2">{phase.title}</h3>
                    <p className="text-[12px] text-white/40 leading-relaxed">{phase.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {[
              { val: "< 4 weeks", label: "Time to first actionable insight", icon: Sparkles },
              { val: "60 seconds", label: "Educator time commitment per week", icon: Clock },
              { val: "Any device", label: "No additional software for educators", icon: Smartphone },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-r from-[#8144EC]/10 to-[#5058FF]/10 border border-[#8144EC]/20 rounded-xl p-6 flex items-center gap-4" data-testid={`card-callout-${i}`}>
                <item.icon className="h-8 w-8 text-[#8144EC] shrink-0" />
                <div>
                  <div className="text-xl font-bold text-white">{item.val}</div>
                  <div className="text-xs text-white/40">{item.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ANNUAL SURVEY COMPARISON */}
      <section className="px-6 md:px-12 py-24" data-testid="section-comparison">
        <div className="max-w-[1000px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center max-w-3xl mx-auto mb-16">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-rose-400 mb-3">
              The Better Approach
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
              Why annual surveys can&apos;t solve this
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/[0.03] border border-white/[0.08] rounded-2xl overflow-hidden"
            data-testid="table-comparison"
          >
            <div className="hidden sm:grid grid-cols-2 border-b border-white/[0.08]">
              <div className="px-6 py-4 text-sm font-bold text-white/30 uppercase tracking-wider">Annual Survey</div>
              <div className="px-6 py-4 text-sm font-bold text-[#8144EC] uppercase tracking-wider">Everperform</div>
            </div>
            {comparisonRows.map((row, i) => (
              <div key={i} className={`${i < comparisonRows.length - 1 ? "border-b border-white/[0.06]" : ""}`}>
                <div className="hidden sm:grid grid-cols-2">
                  <div className="px-6 py-4 text-sm text-white/30 leading-relaxed">{row.survey}</div>
                  <div className="px-6 py-4 text-sm text-white/70 leading-relaxed flex gap-2 items-start">
                    <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    {row.ep}
                  </div>
                </div>
                <div className="sm:hidden px-5 py-4 space-y-2">
                  <p className="text-xs text-white/25 leading-relaxed line-through decoration-white/10">{row.survey}</p>
                  <div className="flex gap-2 items-start text-sm text-white/70 leading-relaxed">
                    <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    {row.ep}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* COMPLIANCE DEFENCE */}
      <section id="defence" className="relative overflow-hidden px-6 md:px-12 py-24" data-testid="section-defence">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #1B073C 0%, #0f0a1e 40%, #0a0a14 100%)" }} />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(129,68,236,0.1)_0%,transparent_65%)] pointer-events-none" />
        <div className="max-w-[1400px] mx-auto relative z-[1]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-rose-400 mb-3">
                Director &amp; PCBU Obligations
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] mb-6">
                If a claim lands on your desk tomorrow, what&apos;s your defence?
              </motion.h2>
              <motion.div variants={fadeUp} className="space-y-4 text-sm text-white/50 leading-relaxed">
                <p>
                  Psychosocial injury claims are rising sharply across Australia. Workers compensation claims for mental health injuries average <strong className="text-white/80">$58,615</strong> in cost and <strong className="text-white/80">34.2 weeks</strong> of lost time &mdash; and insurers are increasingly paying out regardless of merit, then recovering costs through higher employer premiums.
                </p>
                <p>
                  For Explorers&apos; directors, the question is simple: if an educator makes a claim tomorrow and alleges that you failed to identify and respond to psychosocial hazards in their workplace, what documented evidence do you have that you were proactively managing those risks?
                </p>
                <p className="text-white/70 font-medium">
                  This isn&apos;t about catching people out. It&apos;s about proving you did the right thing &mdash; and protecting yourself when someone claims you didn&apos;t.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#8144EC] mb-5">
                Everperform&apos;s System of Record provides
              </p>
              <div className="space-y-4">
                {complianceDefencePoints.map((point, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex gap-4 items-start bg-white/[0.03] border border-white/[0.08] rounded-xl p-5 hover:border-[#8144EC]/30 transition-colors"
                    data-testid={`card-defence-${i}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#8144EC]/15 flex items-center justify-center shrink-0">
                      <point.icon className="h-5 w-5 text-[#8144EC]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white mb-1">{point.label}</p>
                      <p className="text-xs text-white/40 leading-relaxed">{point.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="px-6 md:px-12 py-24 border-b border-white/[0.06]" data-testid="section-social-proof">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center max-w-3xl mx-auto mb-12">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-white/30 mb-3">
              Trusted Platform
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] mb-5">
              Trusted by organisations who take their people seriously
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 md:p-10 max-w-3xl mx-auto text-center"
          >
            <p className="text-lg text-white/70 italic leading-relaxed mb-4">
              &ldquo;91.6% of managers believe providing clarity to teams is a strength &mdash; but Everperform data shows far fewer are actually engaging with their team&apos;s wellbeing signals.&rdquo;
            </p>
            <p className="text-xs text-white/30 uppercase tracking-wider">Everperform Platform Data</p>
          </motion.div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section id="contact" className="relative overflow-hidden px-6 md:px-12 py-24" data-testid="section-contact">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(129,68,236,0.1)_0%,transparent_65%)] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(35,193,151,0.06)_0%,transparent_65%)] pointer-events-none" />
        </div>
        <div className="max-w-[1100px] mx-auto relative z-[1]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.15em] uppercase text-[#8144EC] mb-3">
                Next Steps
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] mb-6">
                Let&apos;s talk about what Everperform could do for Explorers
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-8">
                We&apos;ve prepared this page specifically for the Explorers Early Learning leadership team. We&apos;d love to walk you through a live demo tailored to your centre structure and show you exactly what early warning signals and compliance documentation would look like for your group.
              </motion.p>
              <motion.div variants={fadeUp} className="space-y-6">
                <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-5">
                  <p className="text-base font-bold text-white mb-0.5" data-testid="text-contact-matt">Matt Von der Muhll</p>
                  <p className="text-xs text-white/40 mb-3">Co-CEO &mdash; Commercial &amp; Operations</p>
                  <div className="flex flex-col gap-1.5">
                    <a href="tel:+61409133561" className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors no-underline" data-testid="link-matt-phone">
                      <Phone className="h-3.5 w-3.5 text-[#8144EC]" /> +61 409 133 561
                    </a>
                    <a href="mailto:matt.vondermuhll@everperform.com" className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors no-underline" data-testid="link-matt-email">
                      <Mail className="h-3.5 w-3.5 text-[#8144EC]" /> matt.vondermuhll@everperform.com
                    </a>
                  </div>
                </div>
                <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-5">
                  <p className="text-base font-bold text-white mb-0.5" data-testid="text-contact-wade">Wade Keenan</p>
                  <p className="text-xs text-white/40 mb-3">Founder, Co-CEO &mdash; Product</p>
                  <div className="flex flex-col gap-1.5">
                    <a href="tel:+61419599261" className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors no-underline" data-testid="link-wade-phone">
                      <Phone className="h-3.5 w-3.5 text-emerald-400" /> +61 419 599 261
                    </a>
                    <a href="mailto:wade.keenan@everperform.com" className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors no-underline" data-testid="link-wade-email">
                      <Mail className="h-3.5 w-3.5 text-emerald-400" /> wade.keenan@everperform.com
                    </a>
                  </div>
                </div>
              </motion.div>
              <motion.div variants={fadeUp} className="mt-6 rounded-2xl overflow-hidden border border-white/[0.08]">
                <img src="/assets/child-building.jpg" alt="Children learning through play" className="w-full h-48 object-cover" data-testid="img-cta-children" />
              </motion.div>
            </motion.div>

            <LeadCaptureForm />
          </div>
        </div>
      </section>

      </div>
      <div className="bg-[#0a0a14] border-t border-white/[0.06] px-6 md:px-12 py-4">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={explorersLogo} alt="Explorers" className="h-7 w-auto" />
            <div className="w-px h-4 bg-white/10" />
            <img src={everperformLogo} alt="Everperform" className="h-4 w-auto" />
          </div>
          <p className="text-[11px] text-white/20 text-center md:text-right italic">
            This page has been prepared exclusively for Explorers Early Learning and is not publicly listed on everperform.com.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
