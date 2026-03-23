import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Radio,
  Search,
  Compass,
  Handshake,
  ShieldCheck,
  BarChart3,
  Activity,
  Plane,
  Zap,
  Flag,
  MessageCircle,
  Users,
  ClipboardList,
  Heart,
  Building2,
  Eye,
  RefreshCw,
  Sparkles,
  Mail,
  Phone,
} from "lucide-react";
import { usePageMeta } from "@/hooks/use-page-meta";
import logoIcon from "@assets/Everperform_Large_Circle_(Purple_&_Transparent)_1773982565707.png";
import logoHorizontal from "@assets/Everperform_Logo_-_Transparent_Background_HQ_1773981505415.png";
import hawthornLogo from "@assets/Hawthorn-football-club-brand.svg_1773977349873.png";
import aflwLogo from "@assets/aflw-logo-600x651_1773977349872.png";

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
    desc: "Continue monitoring through subsequent pulses. Has the person's wellbeing recovered? Has the intervention worked? Are there systemic patterns across the team that need addressing? The loop never stops.",
    who: "Everperform platform + designated wellbeing leads + seasonal reporting to club leadership.",
    freq: "Continuous — the next pulse is always coming",
  },
];

const eventTriggers = [
  { event: "Significant Injury", desc: "Recovery & mental health check at 1, 3, 6 weeks", icon: Activity },
  { event: "Heavy Travel Block", desc: "Life balance & fatigue assessment pre and post", icon: Plane },
  { event: "Mid-Season Pressure", desc: "Team cohesion & psychological safety deep-dive", icon: Zap },
  { event: "End of Season", desc: "Comprehensive wellbeing review & transition support", icon: Flag },
  { event: "External Life Event", desc: "Proactive check-in triggered by self-report or peer flag", icon: MessageCircle },
];

const cohorts = [
  { group: "AFLW Players", detail: "Playing group — those juggling sport, work, and study", pulse: "Fortnightly", icon: Users },
  { group: "Coaching Staff", detail: "Senior coach, assistants, development coaches", pulse: "Monthly", icon: ClipboardList },
  { group: "High-Performance Team", detail: "Medical, physio, S&C, psychology, nutrition", pulse: "Monthly", icon: Heart },
  { group: "Corporate & Admin", detail: "Operations, marketing, admin — the people who make it all run", pulse: "Monthly", icon: Building2 },
];

const principles = [
  { title: "Transparent, Not Anonymous", desc: "Individual responses visible to designated wellbeing leads. When someone's struggling, the right person knows — and can act.", icon: Eye },
  { title: "Continuous, Not Episodic", desc: "Regular micro-pulses replace annual surveys. A living safety net, not a snapshot that's outdated before the report is read.", icon: RefreshCw },
  { title: "Proactive, Not Reactive", desc: "We don't wait for someone to raise their hand. The system surfaces signals early so support arrives before crisis.", icon: Sparkles },
  { title: "Care-First, Not Compliance-First", desc: "Built around the WHS duty of care framework but led by genuine care for people. Compliance is the floor, not the ceiling.", icon: Heart },
];

function OrbitingLoop({ activeStep, onStepClick }: { activeStep: number | null; onStepClick: (i: number) => void }) {
  const orbitR = 130;
  const iconSize = 56;
  const half = iconSize / 2;

  const labelCfg: Record<number, { anchor: string; offset: React.CSSProperties }> = {
    0: { anchor: "items-center", offset: { bottom: "100%", left: "50%", transform: "translateX(-50%)", paddingBottom: 6 } },
    1: { anchor: "items-start",  offset: { top: "50%", left: "100%", transform: "translateY(-50%)", paddingLeft: 10 } },
    2: { anchor: "items-start",  offset: { top: "50%", left: "100%", transform: "translateY(-50%)", paddingLeft: 10 } },
    3: { anchor: "items-center", offset: { top: "100%", left: "50%", transform: "translateX(-50%)", paddingTop: 6 } },
    4: { anchor: "items-end",    offset: { top: "50%", right: "100%", transform: "translateY(-50%)", paddingRight: 10 } },
    5: { anchor: "items-end",    offset: { top: "50%", right: "100%", transform: "translateY(-50%)", paddingRight: 10 } },
  };

  return (
    <div className="flex justify-center py-10 px-20 md:px-24 overflow-visible">
      <div
        className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] overflow-visible"
        role="group"
        aria-label="Continuous Wellbeing Loop - 6 interactive steps"
      >
        <motion.svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 400 400"
          fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="200" cy="200" r="130" stroke="url(#orbitGrad)" strokeWidth="1.5" strokeDasharray="8 5" opacity="0.35" />
          <defs>
            <linearGradient id="orbitGrad" x1="0" y1="0" x2="400" y2="400">
              <stop offset="0%" stopColor="#6C47FF" />
              <stop offset="100%" stopColor="#1DB4A2" />
            </linearGradient>
          </defs>
        </motion.svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-[120px] h-[120px] md:w-[150px] md:h-[150px] rounded-full bg-white flex flex-col items-center justify-center shadow-xl z-10 border border-gray-100"
            style={{ boxShadow: "0 4px 30px rgba(108, 71, 255, 0.12), 0 0 60px rgba(29, 180, 162, 0.06)" }}
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="mb-1"
            >
              <RefreshCw className="h-5 w-5 md:h-6 md:w-6 text-primary" />
            </motion.div>
            <span className="text-[9px] md:text-[10px] text-primary font-bold tracking-[2px] uppercase">Continuous</span>
            <span className="text-lg md:text-xl font-extrabold text-gray-900 leading-tight">Wellbeing</span>
            <span className="text-lg md:text-xl font-extrabold text-primary leading-tight">Loop</span>
          </motion.div>
        </div>

        {steps.map((step, i) => {
          const angleDeg = i * 60 - 90;
          const angle = angleDeg * (Math.PI / 180);
          const cx = Math.cos(angle);
          const cy = Math.sin(angle);
          const StepIcon = step.icon;
          const isActive = activeStep === i;
          const label = labelCfg[i];

          return (
            <motion.button
              key={step.num}
              aria-pressed={isActive}
              aria-label={`Step ${step.num}: ${step.title} - ${step.label}`}
              className="absolute cursor-pointer z-20"
              style={{
                left: `calc(50% + ${cx * orbitR}px - ${half}px)`,
                top: `calc(50% + ${cy * orbitR}px - ${half}px)`,
                width: iconSize,
                height: iconSize,
              }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              onClick={() => onStepClick(i)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              data-testid={`orbit-step-${step.num}`}
            >
              <div
                className="rounded-full flex items-center justify-center border-2 transition-all duration-300 w-full h-full"
                style={{
                  background: "white",
                  borderColor: isActive ? step.color : "rgba(229, 231, 235, 1)",
                  boxShadow: isActive
                    ? `0 4px 16px ${step.color}30, 0 0 0 4px ${step.color}10`
                    : "0 2px 8px rgba(0,0,0,0.06)",
                }}
              >
                <StepIcon
                  className="h-5 w-5 md:h-6 md:w-6"
                  style={{ color: step.color }}
                />
              </div>
              <div
                className={`absolute flex flex-col ${label.anchor} pointer-events-none`}
                style={label.offset}
              >
                <span
                  className="text-[10px] md:text-xs font-bold tracking-wide whitespace-nowrap leading-tight"
                  style={{ color: isActive ? step.color : "rgba(107, 114, 128, 1)" }}
                >
                  {step.label}
                </span>
                <span
                  className="text-[9px] md:text-[11px] font-medium whitespace-nowrap leading-tight"
                  style={{ color: isActive ? "rgba(55, 65, 81, 1)" : "rgba(156, 163, 175, 1)" }}
                >
                  {step.title}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default function GuardianHawthornAFLW() {
  usePageMeta({
    title: "Hawthorn AFLW — Team Health Pulse | Everperform Guardian Program",
    description: "A continuous wellbeing safety net for Hawthorn AFLW athletes, staff, and support community.",
    noIndex: true,
  });

  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/">
            <div className="flex items-center cursor-pointer" data-testid="link-home-logo">
              <img src={logoHorizontal} alt="Everperform" className="h-8 object-contain" />
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <img src={hawthornLogo} alt="Hawthorn Football Club" className="h-10 w-10 object-contain" />
            <img src={aflwLogo} alt="AFLW" className="h-10 object-contain" />
          </div>
        </div>
      </header>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2B46] via-[#0A1F33] to-[#0F2B46] py-20 md:py-28">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/8 rounded-full blur-[100px]" />
        <div className="container px-4 md:px-6 relative">
          <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
            <motion.div
              className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mb-10"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="flex flex-col items-center"
                whileHover={{ scale: 1.05 }}
              >
                <img src={logoIcon} alt="Everperform" className="h-20 md:h-28 mb-2 object-contain" />
              </motion.div>
              <div className="flex flex-col items-center">
                <span className="text-gray-500 text-2xl md:text-3xl font-light">×</span>
              </div>
              <motion.div
                className="flex flex-col items-center"
                whileHover={{ scale: 1.05 }}
              >
                <img src={hawthornLogo} alt="Hawthorn Football Club" className="h-14 w-14 md:h-20 md:w-20 mb-2 object-contain" />
                <span className="text-gray-300 font-semibold text-xs md:text-sm tracking-[1px]">Hawthorn</span>
              </motion.div>
              <motion.div
                className="flex flex-col items-center"
                whileHover={{ scale: 1.05 }}
              >
                <img src={aflwLogo} alt="AFLW" className="h-14 md:h-20 mb-2 object-contain" />
                <span className="text-gray-300 font-semibold text-xs md:text-sm tracking-[1px]">AFLW</span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <Badge variant="secondary" className="mb-6 text-xs tracking-wider">THE GUARDIAN PROGRAM</Badge>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight" data-testid="text-hero-heading">
              The Team Health Pulse
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-4 leading-relaxed max-w-2xl mx-auto">
              A continuous wellbeing safety net for your AFLW athletes, staff, and support community.
            </p>
            <p className="text-lg md:text-xl font-medium italic text-transparent bg-clip-text bg-gradient-to-r from-[#1DB4A2] to-[#8B5CF6]">
              Behind every performance is a person. We're watching out for them.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mt-10 max-w-2xl mx-auto">
              {[
                { val: "< 60 sec", label: "Per pulse response" },
                { val: "Real-time", label: "Wellbeing visibility" },
                { val: "Day 1", label: "Actionable insights" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.15, duration: 0.5 }}
                  className="flex"
                >
                  <Card className="p-4 md:p-6 text-center bg-white/5 border-white/10 backdrop-blur-sm flex flex-col items-center justify-center w-full sm:aspect-[4/3]" data-testid={`card-stat-${i}`}>
                    <p className="text-xl md:text-3xl font-bold text-white">{stat.val}</p>
                    <p className="text-[10px] md:text-sm text-gray-400 mt-1">{stat.label}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 max-w-3xl">
          <motion.div {...fadeInUp}>
            <Card className="p-8 md:p-10" data-testid="card-how-it-works">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">How It Works</h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                The Team Health Pulse is a <strong className="text-foreground">continuous wellbeing loop</strong> — not a one-off survey.
                Every fortnight, each person answers 5 short questions via their phone. The platform surfaces early warning signals.
                Designated wellbeing leads review, act, and monitor. The loop never stops.
              </p>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mt-4">
                Drawing on established WHS risk management
                principles (identify → assess → control → review), we've built a care-first framework designed specifically for
                high-performance environments where people are conditioned to push through.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-gradient-to-b from-background via-muted/20 to-background pt-[69px] pb-[69px]">
        <div className="container px-4 md:px-6 max-w-5xl">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <Badge variant="secondary" className="mb-4 text-xs tracking-wider" data-testid="badge-loop">CONTINUOUS WELLBEING LOOP</Badge>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Six Steps. One Continuous Cycle.</h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Click any step on the loop to explore how each stage protects your people.
            </p>
          </motion.div>

          <OrbitingLoop
            activeStep={activeStep}
            onStepClick={(i) => setActiveStep(activeStep === i ? null : i)}
          />

          <AnimatePresence mode="wait">
            {activeStep !== null && (
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 20, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                transition={{ duration: 0.35 }}
                className="mt-10 max-w-2xl mx-auto overflow-hidden"
              >
                <Card
                  className="p-6 md:p-8 border-l-4"
                  style={{ borderLeftColor: steps[activeStep].color }}
                  data-testid={`card-step-detail-${steps[activeStep].num}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="text-xs font-extrabold text-white px-3 py-1 rounded-full"
                      style={{ background: steps[activeStep].color }}
                    >
                      STEP {steps[activeStep].num}
                    </span>
                    <span
                      className="text-xs font-bold tracking-[2px] uppercase"
                      style={{ color: steps[activeStep].color }}
                    >
                      {steps[activeStep].label}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{steps[activeStep].title}</h3>
                  <p className="text-muted-foreground text-base leading-relaxed mb-4">
                    {steps[activeStep].desc}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t" style={{ borderColor: `${steps[activeStep].color}20` }}>
                    <div>
                      <p className="text-xs font-bold mb-1" style={{ color: steps[activeStep].color }}>WHO</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{steps[activeStep].who}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold mb-1" style={{ color: steps[activeStep].color }}>WHEN</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{steps[activeStep].freq}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {activeStep === null && (
            <div className="grid md:grid-cols-3 gap-4 mt-10">
              {steps.map((step, i) => {
                const StepIcon = step.icon;
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                  >
                    <Card
                      className="p-5 cursor-pointer transition-all duration-200 h-full hover:shadow-md hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-primary outline-none"
                      onClick={() => setActiveStep(i)}
                      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveStep(i); } }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Step ${step.num}: ${step.title}`}
                      data-testid={`card-step-${step.num}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[10px] font-extrabold text-white px-2 py-0.5 rounded"
                            style={{ background: step.color }}
                          >
                            {step.num}
                          </span>
                          <span
                            className="text-[10px] font-bold tracking-[1.5px] uppercase"
                            style={{ color: step.color }}
                          >
                            {step.label}
                          </span>
                        </div>
                        <StepIcon className="h-5 w-5" style={{ color: step.color }} />
                      </div>
                      <h3 className="font-bold text-base mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.desc.substring(0, 90)}...
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}

          <motion.div {...fadeInUp} className="text-center mt-8">
            <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/20 px-6 py-3 rounded-full">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <RefreshCw className="h-4 w-4 text-primary" />
              </motion.div>
              <span className="text-sm font-semibold text-primary">
                The loop repeats continuously — the next pulse is always coming
              </span>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 rounded bg-accent" />
              <h2 className="text-2xl md:text-3xl font-bold">Event-Triggered Pulses</h2>
            </div>
            <p className="text-muted-foreground text-base md:text-lg mb-8 leading-relaxed max-w-2xl">
              In addition to the continuous loop, specific events trigger targeted wellbeing checks. These ensure
              critical moments don't slip through the regular monitoring cadence.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {eventTriggers.map((t, i) => {
                const TriggerIcon = t.icon;
                return (
                  <motion.div
                    key={t.event}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                  >
                    <Card className="p-5 text-center h-full hover:shadow-md transition-shadow" data-testid={`card-trigger-${i}`}>
                      <TriggerIcon className="h-7 w-7 mx-auto mb-3 text-accent" />
                      <p className="text-sm font-bold mb-2 leading-snug">{t.event}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 rounded bg-primary" />
              <h2 className="text-2xl md:text-3xl font-bold">Who's Protected</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {cohorts.map((g, i) => {
                const GroupIcon = g.icon;
                return (
                  <motion.div
                    key={g.group}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                  >
                    <Card className="p-6 h-full border-t-[3px] border-t-primary hover:shadow-md transition-shadow" data-testid={`card-cohort-${i}`}>
                      <GroupIcon className="h-7 w-7 text-primary mb-4" />
                      <h3 className="text-base font-bold mb-2">{g.group}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{g.detail}</p>
                      <Badge variant="secondary" className="text-xs">{g.pulse}</Badge>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#0F2B46] via-[#0A1F33] to-[#0F2B46]">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">How This Is Different</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {principles.map((p, i) => {
                const PrinIcon = p.icon;
                return (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <PrinIcon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-white text-base font-bold mb-2">{p.title}</h3>
                      <p className="text-gray-300 text-sm leading-relaxed">{p.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container px-4 md:px-6 max-w-3xl">
          <motion.div {...fadeInUp}>
            <Card className="p-8 md:p-10 border-l-4 border-l-primary bg-primary/5" data-testid="card-regulatory">
              <h3 className="text-lg font-bold mb-4">Regulatory Context</h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                Victoria's Occupational Health & Safety
                (Psychological Health) Regulations 2025 require all organisations to identify, assess, and control psychosocial
                hazards with the same rigour as physical risks. The Team Health Pulse provides a structured, evidence-based
                framework for meeting this duty of care — while keeping the focus where it belongs: on the people.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 max-w-3xl">
          <motion.div {...fadeInUp}>
            <Card className="p-8 md:p-10 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 border-primary/20" data-testid="card-investment">
              <Badge variant="secondary" className="mb-6 text-xs tracking-wider">GUARDIAN PROGRAM PARTNERSHIP</Badge>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Investment</h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                As a Founding Guardian Partner, Hawthorn receives Everperform's core platform capability at a substantially
                subsidised rate. This is a purpose-led strategic partnership.
              </p>
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-5xl md:text-6xl font-black gradient-text">$10</span>
                <span className="text-muted-foreground text-base">per person / per month (~33c per day)</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Full platform access for AFLW",
                  "Dedicated onboarding and configuration",
                  "Leadership dashboard and real-time alerts",
                  "Quarterly wellbeing reviews with EP team",
                  "Seasonal reporting (pre / mid / end)",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-base">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                12-month partnership commitment. Commercial equivalent value: $20–$30 per person per month. The Guardian rate
                represents a 50–70% subsidy in recognition of the purpose-led nature of this partnership.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Next Steps</h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
              This isn't a pitch to sign today. It's an invitation to explore whether the Guardian Program
              is the right fit for your AFLW family.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                num: "01",
                title: "Conversation",
                desc: "An informal conversation between Simon Thomson (Everperform) and Andy Gowers and/or Keegan Brooksby to discuss the AFLW program's specific needs and pressures.",
              },
              {
                num: "02",
                title: "Platform Walkthrough",
                desc: "A 30-minute platform walkthrough showing exactly how the pulse system works, what the leadership dashboard looks like, and how intervention triggers operate.",
              },
              {
                num: "03",
                title: "Tailored Proposal",
                desc: "A tailored proposal with precise scope, cohort sizing, pulse design, and implementation timeline aligned to the 2026 AFLW season.",
              },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="p-6 md:p-8 h-full hover:shadow-md transition-shadow" data-testid={`card-next-${step.num}`}>
                  <span className="text-primary font-extrabold text-2xl">{step.num}</span>
                  <h3 className="font-bold text-lg mt-2 mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#0F2B46] via-[#0A1F33] to-[#0F2B46]">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp} className="text-center">
            <div className="flex items-center justify-center gap-6 mb-8">
              <img src={logoIcon} alt="Everperform" className="h-14 object-contain opacity-80" />
              <img src={hawthornLogo} alt="Hawthorn" className="h-12 w-12 object-contain opacity-80" />
              <img src={aflwLogo} alt="AFLW" className="h-10 object-contain opacity-80" />
            </div>
            <p className="text-primary italic text-lg md:text-xl mb-10 leading-relaxed">
              Behind every performance is a high performing team.<br />
              We're here to watch out for them.
            </p>
            <div className="grid sm:grid-cols-2 gap-8 max-w-xl mx-auto">
              <div className="text-center">
                <p className="text-white font-bold text-base">Matt Von der Muhll</p>
                <p className="text-gray-400 text-sm mb-3">Co-CEO | Commercial & Operations</p>
                <div className="flex items-center justify-center gap-2 text-gray-300 text-sm">
                  <Phone className="h-4 w-4" />
                  <span>0419 599 261</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-300 text-sm mt-1">
                  <Mail className="h-4 w-4" />
                  <a href="mailto:matt.vondermuhll@everperform.com" className="hover:text-primary transition-colors">
                    matt.vondermuhll@everperform.com
                  </a>
                </div>
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-base">Simon Thomson</p>
                <p className="text-gray-400 text-sm mb-3">Head of Commercial</p>
                <div className="flex items-center justify-center gap-2 text-gray-300 text-sm">
                  <Phone className="h-4 w-4" />
                  <span>0409 355 508</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-300 text-sm mt-1">
                  <Mail className="h-4 w-4" />
                  <a href="mailto:simon.thomson@everperform.com" className="hover:text-primary transition-colors">
                    simon.thomson@everperform.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <footer className="border-t border-border/40 py-8">
        <div className="container px-4 md:px-6 text-center">
          <div className="flex justify-center items-center gap-4 mb-3">
            <img src={logoIcon} alt="Everperform" className="h-8 object-contain" />
            <span className="text-sm font-bold tracking-[2px]">EVERPERFORM</span>
            <span className="text-muted-foreground text-sm">|</span>
            <span className="text-sm text-primary italic">The Guardian Program</span>
          </div>
          <p className="text-sm text-muted-foreground">Protecting Those Who Protect Us</p>
          <p className="text-xs text-muted-foreground mt-1">everperform.com</p>
        </div>
      </footer>
    </div>
  );
}
