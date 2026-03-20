import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Radio,
  Search,
  Compass,
  Handshake,
  ShieldCheck,
  BarChart3,
  ChevronDown,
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
  Clock,
  ArrowRight,
  Mail,
  Phone,
} from "lucide-react";
import { usePageMeta } from "@/hooks/use-page-meta";
import logoIcon from "@assets/image_1770743595788.png";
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
        <div className="container flex h-14 items-center justify-between px-4 md:px-6">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer" data-testid="link-home-logo">
              <img src={logoIcon} alt="Everperform" className="h-8 w-8" />
              <span className="font-bold text-lg">Everperform</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <img src={hawthornLogo} alt="Hawthorn Football Club" className="h-10 w-10 object-contain" />
            <img src={aflwLogo} alt="AFLW" className="h-10 object-contain" />
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2B46] via-[#0A1F33] to-[#0F2B46] py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
        <div className="container px-4 md:px-6 relative">
          <motion.div {...fadeInUp} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-primary font-bold text-sm tracking-[3px] uppercase">Everperform</span>
              <span className="text-muted-foreground text-sm">×</span>
              <span className="text-gray-300 font-semibold text-sm tracking-[2px]">Hawthorn AFLW</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight" data-testid="text-hero-heading">
              The Team Health Pulse
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-3 leading-relaxed max-w-2xl">
              A continuous wellbeing safety net for your AFLW athletes, staff, and support community.
            </p>
            <p className="text-primary italic text-base">
              Behind every performance is a person. We're watching out for them.
            </p>
            <div className="flex gap-6 mt-8">
              {[
                { val: "< 60 sec", label: "Per pulse response" },
                { val: "Real-time", label: "Wellbeing visibility" },
                { val: "Day 1", label: "Actionable insights" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white">{stat.val}</p>
                  <p className="text-xs text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp}>
            <Card className="p-6 md:p-8" data-testid="card-how-it-works">
              <h2 className="text-2xl font-bold mb-4">How It Works</h2>
              <p className="text-muted-foreground leading-relaxed">
                The Team Health Pulse is a <strong className="text-foreground">continuous wellbeing loop</strong> — not a one-off survey.
                Every fortnight, each person answers 5 short questions via their phone. The platform surfaces early warning signals.
                Designated wellbeing leads review, act, and monitor. The loop never stops. Drawing on established WHS risk management
                principles (identify → assess → control → review), we've built a care-first framework designed specifically for
                high-performance environments where people are conditioned to push through.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp} className="text-center mb-10">
            <Badge variant="secondary" className="mb-4" data-testid="badge-loop">Continuous Wellbeing Loop</Badge>
            <div className="mx-auto w-36 h-36 rounded-full bg-gradient-to-br from-[#0F2B46] to-[#0A1F33] flex flex-col items-center justify-center shadow-lg ring-4 ring-primary/20">
              <span className="text-[10px] text-primary font-bold tracking-[2px] uppercase">Continuous</span>
              <span className="text-xl font-extrabold text-white leading-tight">Wellbeing</span>
              <span className="text-xl font-extrabold text-primary leading-tight">Loop</span>
              <span className="text-[10px] text-gray-400 mt-1">↻ Never stops</span>
            </div>
            <p className="text-sm text-muted-foreground mt-4 italic">Click any step to learn more</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4">
            {steps.map((step, i) => {
              const isActive = activeStep === i;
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
                    className={`p-5 cursor-pointer transition-all duration-200 h-full ${isActive ? "ring-2 shadow-lg" : "hover:shadow-md"}`}
                    style={{
                      borderColor: isActive ? step.color : undefined,
                      ringColor: isActive ? step.color : undefined,
                      boxShadow: isActive ? `0 4px 20px ${step.color}20` : undefined,
                    }}
                    onClick={() => setActiveStep(isActive ? null : i)}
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
                    <h3 className="font-bold text-[15px] mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {isActive ? step.desc : step.desc.substring(0, 100) + "..."}
                    </p>
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 pt-3 border-t space-y-2" style={{ borderColor: `${step.color}30` }}>
                            <p className="text-xs text-muted-foreground">
                              <strong style={{ color: step.color }}>WHO:</strong> {step.who}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              <strong style={{ color: step.color }}>WHEN:</strong> {step.freq}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-6">
            <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/20 px-5 py-2 rounded-full">
              <RefreshCw className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-primary">
                Loop repeats continuously — the next pulse is always coming
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-muted/30">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 rounded bg-accent" />
              <h2 className="text-xl font-bold">Event-Triggered Pulses</h2>
              <span className="text-sm text-muted-foreground italic">— beyond the regular cycle</span>
            </div>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              In addition to the continuous loop, specific events trigger targeted wellbeing checks. These ensure
              critical moments don't slip through the regular monitoring cadence.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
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
                    <Card className="p-4 text-center h-full" data-testid={`card-trigger-${i}`}>
                      <TriggerIcon className="h-6 w-6 mx-auto mb-3 text-accent" />
                      <p className="text-xs font-bold mb-2 leading-snug">{t.event}</p>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{t.desc}</p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 rounded bg-primary" />
              <h2 className="text-xl font-bold">Who's Protected</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                    <Card className="p-5 h-full border-t-[3px] border-t-primary" data-testid={`card-cohort-${i}`}>
                      <GroupIcon className="h-6 w-6 text-primary mb-3" />
                      <h3 className="text-sm font-bold mb-1">{g.group}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{g.detail}</p>
                      <Badge variant="secondary" className="text-[10px]">{g.pulse}</Badge>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-gradient-to-br from-[#0F2B46] via-[#0A1F33] to-[#0F2B46]">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp}>
            <h2 className="text-primary text-xs font-bold tracking-[2px] uppercase mb-6">How This Is Different</h2>
            <div className="grid sm:grid-cols-2 gap-5">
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
                    <div className="w-1 min-h-[40px] bg-primary rounded flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-white text-sm font-bold mb-1">{p.title}</h3>
                      <p className="text-gray-300 text-sm leading-relaxed">{p.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-muted/30">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp}>
            <Card className="p-6 md:p-8 border-l-4 border-l-primary bg-primary/5" data-testid="card-regulatory">
              <p className="text-sm leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Regulatory Context:</strong> Victoria's Occupational Health & Safety
                (Psychological Health) Regulations 2025 require all organisations to identify, assess, and control psychosocial
                hazards with the same rigour as physical risks. The Team Health Pulse provides a structured, evidence-based
                framework for meeting this duty of care — while keeping the focus where it belongs: on the people.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp}>
            <Card className="p-6 md:p-8 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 border-primary/20" data-testid="card-investment">
              <Badge variant="secondary" className="mb-4">Guardian Program Partnership</Badge>
              <h2 className="text-2xl font-bold mb-4">Investment</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                As a Founding Guardian Partner, Hawthorn receives Everperform's core platform capability at a substantially
                subsidised rate. This is a purpose-led strategic partnership.
              </p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-black gradient-text">$10</span>
                <span className="text-muted-foreground text-sm">per person / per month (~33c per day)</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                {[
                  "Full platform access for AFLW",
                  "Dedicated onboarding and configuration",
                  "Leadership dashboard and real-time alerts",
                  "Quarterly wellbeing reviews with EP team",
                  "Seasonal reporting (pre / mid / end)",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                12-month partnership commitment. Commercial equivalent value: $20–$30 per person per month. The Guardian rate
                represents a 50–70% subsidy in recognition of the purpose-led nature of this partnership.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-muted/30">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp} className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-3">Next Steps</h2>
            <p className="text-muted-foreground">
              This isn't a pitch to sign today. It's an invitation to explore whether the Guardian Program
              is the right fit for your AFLW family.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-4">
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
                <Card className="p-5 h-full" data-testid={`card-next-${step.num}`}>
                  <span className="text-primary font-extrabold text-lg">{step.num}</span>
                  <h3 className="font-bold mt-1 mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-gradient-to-br from-[#0F2B46] via-[#0A1F33] to-[#0F2B46]">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div {...fadeInUp} className="text-center">
            <p className="text-primary italic text-lg mb-8">
              Behind every performance is a high performing team.<br />
              We're here to watch out for them.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 max-w-xl mx-auto">
              <div className="text-center">
                <p className="text-white font-bold text-sm">Matt Von der Muhll</p>
                <p className="text-gray-400 text-xs mb-2">Co-CEO | Commercial & Operations</p>
                <div className="flex items-center justify-center gap-2 text-gray-300 text-xs">
                  <Phone className="h-3 w-3" />
                  <span>0419 599 261</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-300 text-xs mt-1">
                  <Mail className="h-3 w-3" />
                  <a href="mailto:matt.vondermuhll@everperform.com" className="hover:text-primary transition-colors">
                    matt.vondermuhll@everperform.com
                  </a>
                </div>
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-sm">Simon Thomson</p>
                <p className="text-gray-400 text-xs mb-2">Head of Commercial</p>
                <div className="flex items-center justify-center gap-2 text-gray-300 text-xs">
                  <Phone className="h-3 w-3" />
                  <span>0409 355 508</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-300 text-xs mt-1">
                  <Mail className="h-3 w-3" />
                  <a href="mailto:simon.thomson@everperform.com" className="hover:text-primary transition-colors">
                    simon.thomson@everperform.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border/40 py-6">
        <div className="container px-4 md:px-6 text-center">
          <div className="flex justify-center items-center gap-3 mb-2">
            <span className="text-sm font-bold tracking-[2px]">EVERPERFORM</span>
            <span className="text-muted-foreground text-sm">|</span>
            <span className="text-sm text-primary italic">The Guardian Program</span>
          </div>
          <p className="text-xs text-muted-foreground">Protecting Those Who Protect Us</p>
          <p className="text-xs text-muted-foreground mt-1">everperform.com</p>
        </div>
      </footer>
    </div>
  );
}
