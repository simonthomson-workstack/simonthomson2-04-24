import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Radio, Search, Compass, Handshake, ShieldCheck, BarChart3, HeartPulse, Plane, Zap, Flag, MessageCircle, RefreshCw } from "lucide-react";
import { usePageMeta } from "@/hooks/use-page-meta";
import logoIcon from "@assets/image_1770743595788.png";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const steps = [
  {
    num: "01",
    label: "PULSE",
    title: "Listen",
    icon: Radio,
    color: "#1DB4A2",
    bgColor: "rgba(29,180,162,0.06)",
    desc: "Short, regular micro-pulses delivered via app or email. 5 questions, under 60 seconds. Covers energy, workload balance, team connection, psychological safety, and life demands.",
    who: "All AFLW players, coaching staff, high-performance team, and corporate/admin support.",
    freq: "Fortnightly (players) · Monthly (staff)",
  },
  {
    num: "02",
    label: "SURFACE",
    title: "Identify Signals",
    icon: Search,
    color: "#5B8DEF",
    bgColor: "rgba(91,141,239,0.06)",
    desc: "The platform analyses individual responses against personal baselines and cohort benchmarks. Declining trends, sudden drops, and critical thresholds are automatically surfaced.",
    who: "Everperform platform — automated signal detection with human review by designated wellbeing leads.",
    freq: "Real-time · Always on",
  },
  {
    num: "03",
    label: "ASSESS",
    title: "Understand Context",
    icon: Compass,
    color: "#8B5CF6",
    bgColor: "rgba(139,92,246,0.06)",
    desc: "Flagged signals are reviewed alongside contextual factors: fixture load, travel schedule, injury status, life events. Is this a normal dip or an emerging concern? The transparent model means we can ask directly.",
    who: "Player Development Manager (players) · GM AFLW (staff) · designated wellbeing leads.",
    freq: "Within 48 hours of a flag",
  },
  {
    num: "04",
    label: "ACT",
    title: "Engage & Support",
    icon: Handshake,
    color: "#E8734A",
    bgColor: "rgba(232,115,74,0.06)",
    desc: "A warm, human conversation — not a formal intervention. Check in. Listen. Connect the person with the right support: club psychologist, peer mentor, professional referral, or simply letting them know someone noticed.",
    who: "The right person for the situation — could be a teammate, coach, PDM, or external professional.",
    freq: "Immediate for critical flags · Within 1 week for trend flags",
  },
  {
    num: "05",
    label: "SUPPORT",
    title: "Manage & Control",
    icon: ShieldCheck,
    color: "#E74694",
    bgColor: "rgba(231,70,148,0.06)",
    desc: "If a psychosocial hazard is identified (excessive workload, role conflict, isolation, harassment), take action to control it. Adjust training loads, modify schedules, provide additional resources, escalate if needed.",
    who: "Club leadership, coaching staff, HR — depending on the hazard and severity.",
    freq: "Ongoing until the hazard is controlled",
  },
  {
    num: "06",
    label: "MONITOR",
    title: "Track & Close the Loop",
    icon: BarChart3,
    color: "#178F81",
    bgColor: "rgba(23,143,129,0.06)",
    desc: "Continue monitoring through subsequent pulses. Has the person's wellbeing recovered? Has the intervention worked? Are there systemic patterns across the team that need addressing? The loop never stops.",
    who: "Everperform platform + designated wellbeing leads + seasonal reporting to club leadership.",
    freq: "Continuous — the next pulse is always coming",
  },
];

const eventTriggers = [
  { event: "Significant Injury", pulse: "Recovery & mental health check at 1, 3, 6 weeks", icon: HeartPulse },
  { event: "Heavy Travel Block", pulse: "Life balance & fatigue assessment pre and post", icon: Plane },
  { event: "Mid-Season Pressure", pulse: "Team cohesion & psychological safety deep-dive", icon: Zap },
  { event: "End of Season", pulse: "Comprehensive wellbeing review & transition support", icon: Flag },
  { event: "External Life Event", pulse: "Proactive check-in triggered by self-report or peer flag", icon: MessageCircle },
];

const protectedGroups = [
  { group: "AFLW Players", detail: "Playing group — those juggling sport, work, and study", pulse: "Fortnightly", color: "#6C47FF" },
  { group: "Coaching Staff", detail: "Senior coach, assistants, development coaches", pulse: "Monthly", color: "#1DB4A2" },
  { group: "High-Performance Team", detail: "Medical, physio, S&C, psychology, nutrition", pulse: "Monthly", color: "#5B8DEF" },
  { group: "Corporate & Admin", detail: "Operations, marketing, admin — the people who make it all run", pulse: "Monthly", color: "#E8734A" },
];

const principles = [
  { title: "Transparent, Not Anonymous", desc: "Individual responses visible to designated wellbeing leads. When someone's struggling, the right person knows — and can act." },
  { title: "Continuous, Not Episodic", desc: "Regular micro-pulses replace annual surveys. A living safety net, not a snapshot that's outdated before the report is read." },
  { title: "Proactive, Not Reactive", desc: "We don't wait for someone to raise their hand. The system surfaces signals early so support arrives before crisis." },
  { title: "Care-First, Not Compliance-First", desc: "Built around the WHS duty of care framework but led by genuine care for people. Compliance is the floor, not the ceiling." },
];

function StepCard({ step, index, isActive, onToggle }: { step: typeof steps[0]; index: number; isActive: boolean; onToggle: () => void }) {
  const Icon = step.icon;
  const panelId = `step-panel-${step.num}`;
  const headingId = `step-heading-${step.num}`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-2xl border transition-all duration-200 hover:shadow-md"
      style={{
        background: isActive ? step.bgColor : "#fff",
        borderColor: isActive ? step.color : "rgba(0,0,0,0.06)",
        transform: isActive ? "scale(1.02)" : "scale(1)",
        boxShadow: isActive ? `0 4px 20px ${step.color}20` : undefined,
      }}
      data-testid={`step-card-${step.num}`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isActive}
        aria-controls={panelId}
        id={headingId}
        className="w-full text-left p-5 md:p-6 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-2xl"
        style={{ focusVisibleRingColor: step.color } as React.CSSProperties}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-bold px-2 py-0.5 rounded text-white tracking-wider" style={{ background: step.color }}>{step.num}</span>
            <span className="text-[11px] font-bold tracking-[0.15em] uppercase" style={{ color: step.color }}>{step.label}</span>
          </div>
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${step.color}12` }}>
            <Icon className="h-[18px] w-[18px]" style={{ color: step.color }} />
          </div>
        </div>
        <h3 className="text-[15px] font-bold text-gray-900 mb-2">{step.title}</h3>
        <p className="text-[13px] text-gray-600 leading-relaxed">
          {isActive ? step.desc : step.desc.substring(0, 100) + "..."}
        </p>
      </button>
      {isActive && (
        <motion.div
          id={panelId}
          role="region"
          aria-labelledby={headingId}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
          className="px-5 md:px-6 pb-5 md:pb-6 pt-0"
        >
          <div className="pt-4" style={{ borderTop: `1px solid ${step.color}25` }}>
            <div className="text-[13px] text-gray-600 mb-2">
              <span className="font-bold" style={{ color: step.color }}>WHO: </span>{step.who}
            </div>
            <div className="text-[13px] text-gray-600">
              <span className="font-bold" style={{ color: step.color }}>WHEN: </span>{step.freq}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function GuardianHawthornAFLW() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  usePageMeta({
    title: "The Team Health Pulse — Hawthorn AFLW | Everperform Guardian",
    description: "A continuous wellbeing safety net for Hawthorn AFLW athletes, staff, and support community. The Guardian Program by Everperform.",
    canonical: "https://everperform.com/guardian/HawthornAFLW/",
    ogTitle: "The Team Health Pulse — Hawthorn AFLW | Everperform Guardian",
    ogDescription: "Behind every performance is a person. The Team Health Pulse provides a continuous wellbeing loop for your AFLW community.",
  });

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#FAFBFE" }}>
      <header className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0F2B46, #0A1F33)" }}>
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 60% 50% at 90% 20%, rgba(29,180,162,0.08) 0%, transparent 70%)"
        }} />
        <div className="container px-4 md:px-6 py-8 md:py-10 relative">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/" className="flex items-center gap-2" data-testid="link-guardian-logo">
              <img src={logoIcon} alt="Everperform" className="h-6 w-6" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: "#1DB4A2" }}>Everperform</span>
            </Link>
            <span className="text-gray-500 text-[11px]">×</span>
            <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-gray-400">Hawthorn AFLW</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-[32px] md:text-[40px] lg:text-[48px] font-black tracking-[-0.03em] leading-[1.1] text-white mb-3"
            data-testid="heading-guardian-hero"
          >
            The Team Health Pulse
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[16px] md:text-[17px] text-gray-300 leading-relaxed max-w-2xl mb-1"
          >
            A continuous wellbeing safety net for your AFLW athletes, staff, and support community.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[14px] italic" style={{ color: "#1DB4A2" }}
          >
            Behind every performance is a person. We're watching out for them.
          </motion.p>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-10 md:py-14">
          <div className="container px-4 md:px-6 max-w-4xl">
            <motion.div
              {...fadeInUp}
              className="rounded-2xl p-6 md:p-8 border border-gray-100"
              style={{ background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
            >
              <h2 className="text-[20px] md:text-[22px] font-bold text-gray-900 mb-4" data-testid="heading-how-it-works">How It Works</h2>
              <p className="text-[15px] text-gray-600 leading-relaxed">
                The Team Health Pulse is a <strong className="text-gray-900">continuous wellbeing loop</strong> — not a one-off survey.
                Every fortnight, each person answers 5 short questions via their phone. The platform surfaces early
                warning signals. Designated wellbeing leads review, act, and monitor. The loop never stops. Drawing on
                established WHS risk management principles (identify → assess → control → review), we've built a
                care-first framework designed specifically for high-performance environments where people are
                conditioned to push through pain.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="pb-10 md:pb-14">
          <div className="container px-4 md:px-6 max-w-4xl">
            <motion.div {...fadeInUp} className="flex flex-col items-center mb-8">
              <div className="w-[140px] h-[140px] md:w-[160px] md:h-[160px] rounded-full flex flex-col items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #0F2B46, #0A1F33)",
                  boxShadow: "0 0 0 4px rgba(29,180,162,0.25), 0 8px 24px rgba(0,0,0,0.15)",
                }}
              >
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase" style={{ color: "#1DB4A2" }}>Continuous</span>
                <span className="text-[20px] md:text-[22px] font-extrabold text-white leading-tight mt-0.5">Wellbeing</span>
                <span className="text-[20px] md:text-[22px] font-extrabold leading-tight" style={{ color: "#1DB4A2" }}>Loop</span>
                <span className="flex items-center gap-1 text-[10px] text-gray-500 mt-1"><RefreshCw className="h-3 w-3" /> Never stops</span>
              </div>
              <p className="text-[12px] text-gray-400 mt-4 italic">Click any step to learn more</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-4">
              {steps.map((step, i) => (
                <StepCard
                  key={step.num}
                  step={step}
                  index={i}
                  isActive={activeStep === i}
                  onToggle={() => setActiveStep(activeStep === i ? null : i)}
                />
              ))}
            </div>

            <motion.div {...fadeInUp} className="flex justify-center mt-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold"
                style={{ background: "rgba(29,180,162,0.08)", color: "#178F81", border: "1px solid rgba(29,180,162,0.2)" }}
              >
                <RefreshCw className="h-4 w-4" />
                Loop repeats continuously — the next pulse is always coming
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-10 md:py-14" style={{ background: "#fff" }}>
          <div className="container px-4 md:px-6 max-w-4xl">
            <motion.div {...fadeInUp}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-1 h-6 rounded-sm" style={{ background: "#E8734A" }} />
                <h2 className="text-[20px] md:text-[22px] font-bold text-gray-900" data-testid="heading-event-triggers">Event-Triggered Pulses</h2>
              </div>
              <p className="text-[14px] text-gray-500 italic mb-6 ml-[19px]">— beyond the regular cycle</p>
              <p className="text-[15px] text-gray-600 leading-relaxed mb-8">
                In addition to the continuous loop, specific events trigger targeted wellbeing checks.
                These ensure critical moments don't slip through the regular monitoring cadence.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {eventTriggers.map((t, i) => {
                const Icon = t.icon;
                return (
                  <motion.div
                    key={t.event}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="rounded-xl p-4 border border-gray-100 text-center"
                    style={{ background: "#FAFBFE" }}
                    data-testid={`event-trigger-${i}`}
                  >
                    <div className="w-10 h-10 rounded-lg mx-auto mb-3 flex items-center justify-center" style={{ background: "rgba(108,71,255,0.06)" }}>
                      <Icon className="h-5 w-5" style={{ color: "#6C47FF" }} />
                    </div>
                    <p className="text-[12px] font-bold text-gray-900 mb-2 leading-tight">{t.event}</p>
                    <p className="text-[11px] text-gray-500 leading-snug">{t.pulse}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14" style={{ background: "#FAFBFE" }}>
          <div className="container px-4 md:px-6 max-w-4xl">
            <motion.div {...fadeInUp}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 rounded-sm" style={{ background: "#1DB4A2" }} />
                <h2 className="text-[20px] md:text-[22px] font-bold text-gray-900" data-testid="heading-whos-protected">Who's Protected</h2>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {protectedGroups.map((g, i) => (
                <motion.div
                  key={g.group}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-xl p-5 border border-gray-100"
                  style={{ background: "#fff", borderTop: `3px solid ${g.color}` }}
                  data-testid={`protected-group-${i}`}
                >
                  <p className="text-[14px] font-bold text-gray-900 mb-2">{g.group}</p>
                  <p className="text-[12px] text-gray-600 leading-relaxed mb-4">{g.detail}</p>
                  <span className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded"
                    style={{ color: g.color, background: `${g.color}10` }}
                  >
                    {g.pulse}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0F2B46, #0A1F33)" }}>
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(108,71,255,0.08) 0%, transparent 70%)"
          }} />
          <div className="container px-4 md:px-6 max-w-4xl relative">
            <motion.div {...fadeInUp}>
              <h2 className="text-[12px] font-bold tracking-[0.15em] uppercase mb-8" style={{ color: "#1DB4A2" }} data-testid="heading-different">
                How This Is Different
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {principles.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-3"
                  data-testid={`principle-${i}`}
                >
                  <div className="w-[3px] rounded-sm flex-shrink-0 mt-1" style={{ background: "#1DB4A2", minHeight: 40 }} />
                  <div>
                    <p className="text-[14px] font-bold text-white mb-1.5">{p.title}</p>
                    <p className="text-[13px] text-gray-300 leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 md:py-10">
          <div className="container px-4 md:px-6 max-w-4xl">
            <motion.div
              {...fadeInUp}
              className="rounded-xl p-5 md:p-6"
              style={{ background: "rgba(29,180,162,0.05)", borderLeft: "4px solid #1DB4A2" }}
            >
              <p className="text-[13px] text-gray-700 leading-relaxed">
                <strong className="text-gray-900">Regulatory Context: </strong>
                Victoria's Occupational Health & Safety (Psychological Health) Regulations 2025 require all
                organisations to identify, assess, and control psychosocial hazards with the same rigour as
                physical risks. The Team Health Pulse provides a structured, evidence-based framework for
                meeting this duty of care — while keeping the focus where it belongs: on the people.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-8" style={{ borderTop: "2px solid #1DB4A2" }}>
        <div className="container px-4 md:px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <img src={logoIcon} alt="Everperform" className="h-5 w-5" />
            <span className="text-[12px] font-bold tracking-[0.15em] text-gray-900 uppercase">Everperform</span>
            <span className="text-gray-400 text-[12px]">|</span>
            <span className="text-[12px] italic" style={{ color: "#1DB4A2" }}>The Guardian Program</span>
          </div>
          <p className="text-[12px] text-gray-500 mb-1">Protecting Those Who Protect Us</p>
          <p className="text-[11px] text-gray-400">
            <a href="https://everperform.com" className="hover:text-gray-600 transition-colors" data-testid="link-footer-site">everperform.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
