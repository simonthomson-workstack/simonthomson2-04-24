"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Shield,
  Zap,
  Eye,
  Users,
  TrendingUp,
  Clock,
  AlertTriangle,
  Target,
  RefreshCw,
  Activity,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const episodicVsContinuous = [
  {
    dimension: "When is risk detected?",
    episodic: "Once or twice per year, during a scheduled survey window",
    continuous: "In real time, as signals emerge — days or weeks before harm occurs",
  },
  {
    dimension: "Who is at risk?",
    episodic: "Unknown. Anonymous aggregate data cannot identify individuals",
    continuous: "Specific individuals and teams are identified with transparent signals",
  },
  {
    dimension: "What action can managers take?",
    episodic: "Generic team-level interventions based on aggregate scores. No individual action possible",
    continuous: "Targeted 1:1 support connected directly to the individual's specific needs",
  },
  {
    dimension: "How quickly can you respond?",
    episodic: "6–12 weeks from survey launch to analysed results. Months more to intervention design",
    continuous: "24 hours from platform activation to first actionable signals",
  },
  {
    dimension: "Does it satisfy ongoing duty?",
    episodic: "No. A snapshot does not constitute continuous identification and control of hazards",
    continuous: "Yes. Continuous monitoring provides ongoing evidence of hazard identification and control",
  },
  {
    dimension: "What happens between cycles?",
    episodic: "Nothing. Hazards emerge, escalate, and cause harm unseen until the next survey",
    continuous: "Every signal is captured, every trend is tracked, every emerging risk is surfaced",
  },
  {
    dimension: "Regulatory compliance evidence",
    episodic: "A report from 6 months ago. Regulators will ask: what have you done since?",
    continuous: "A continuous audit trail showing ongoing identification, assessment, and action",
  },
];

const allSeventeenHazards = [
  "High & low job demands",
  "Low job control",
  "Poor support",
  "Lack of role clarity",
  "Poor change management",
  "Low recognition & reward",
  "Poor organisational justice",
  "Traumatic events / content",
  "Remote / isolated work",
  "Poor workplace relationships",
  "Bullying, harassment, violence",
  "Conflict / poor interactions",
  "Harmful work environment",
  "Fatigue",
  "Job insecurity",
  "Intrusive surveillance",
  "Work-life balance / interference",
];

export default function EverperformApproach() {
  return (
    <div className="space-y-16">
      <motion.section variants={fadeUp} initial="hidden" animate="visible">
        <Link
          href="/resources/psychosocial-safety/assessment"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
          data-testid="link-back-assessment"
        >
          <ArrowLeft className="mr-1 h-3 w-3" /> Back to Assessment Tools
        </Link>
        <div className="flex items-center gap-3 mb-4">
          <Badge className="bg-[#6B8DD6]/10 text-[#6B8DD6]">Recommended</Badge>
          <Badge variant="outline">Australia</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          Everperform: Transparent Continuous Listening
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Everperform is the only Australian platform purpose-built to continuously assess, monitor,
          and manage all 17 psychosocial hazards with transparent, individual-level signals that connect
          manager action directly with each person&apos;s needs — in real time.
        </p>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <Card className="p-8 border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-amber-50 dark:from-red-950/20 dark:to-amber-950/20">
          <h2 className="text-2xl font-bold tracking-tight mb-4">
            The Problem with Every Traditional Instrument
          </h2>
          <p className="text-muted-foreground mb-6">
            Every assessment tool on this page — People at Work, COPSOQ-III, HSE Management Standards,
            Guarding Minds at Work, Work Positive — shares the same two fundamental design flaws:
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-red-100 dark:bg-red-900/30 p-2">
                  <Clock className="h-5 w-5 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-bold text-lg">Episodic</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                They capture a moment in time — a snapshot that is already out of date by the time results
                are analysed. Psychosocial hazards do not pause between survey cycles. A worker experiencing
                escalating workload stress in March will not be detected until the next survey in September.
                By then, they may have filed a workers&apos; compensation claim, gone on extended leave, or
                resigned — all preventable outcomes if the signal had been detected in real time.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-red-100 dark:bg-red-900/30 p-2">
                  <Eye className="h-5 w-5 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-bold text-lg">Anonymous</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Anonymous surveys create a dangerous paradox: they tell you risk exists, but they hide
                exactly where the risk is concentrated. A manager receiving anonymous aggregate scores
                for their team cannot intervene for the individual who is struggling. The manager knows
                &quot;someone&quot; is at risk — but not who. The result is organisational paralysis:
                awareness without the ability to act, just when action is needed most.
              </p>
            </div>
          </div>
        </Card>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="rounded-xl border-2 border-red-300 dark:border-red-800 bg-red-50/50 dark:bg-red-950/10 p-6 mb-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-2">Moment-in-Time is Not Compliant</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Australian WHS regulations require <strong className="text-foreground">ongoing</strong> identification,
                assessment, and control of psychosocial hazards — not periodic snapshots. The Comcare 2024 Code of
                Practice, WorkSafe Victoria&apos;s guidance, and SafeWork NSW enforcement all require:
              </p>
              <div className="space-y-2">
                {[
                  "Continuous identification of psychosocial hazards as they emerge",
                  "Assessment of risk that reflects current workplace conditions",
                  "Implementation of control measures that are monitored for effectiveness",
                  "A record of actions taken — not just a report generated once a year",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <XCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                    <span>{item} — <em className="text-muted-foreground">an annual anonymous survey cannot provide this</em></span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                If a psychosocial hazard emerges between survey cycles and causes harm, the organisation has
                failed its duty of care. A regulator will ask: &quot;What system did you have in place to detect
                this risk?&quot; Pointing to a survey from six months ago is not a defence.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">
          Episodic Anonymous vs. Continuous Transparent
        </h2>
        <div className="rounded-xl border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-testid="table-episodic-vs-continuous">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-4 font-semibold min-w-[200px]">Dimension</th>
                  <th className="text-left p-4 font-semibold min-w-[280px] bg-red-50/50 dark:bg-red-950/10">
                    <span className="text-red-600 dark:text-red-400">Episodic Anonymous Surveys</span>
                  </th>
                  <th className="text-left p-4 font-semibold min-w-[280px] bg-[#6B8DD6]/5">
                    <span className="text-[#6B8DD6]">Everperform Continuous Listening</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {episodicVsContinuous.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                    <td className="p-4 font-medium text-sm">{row.dimension}</td>
                    <td className="p-4 text-sm text-muted-foreground bg-red-50/30 dark:bg-red-950/5">{row.episodic}</td>
                    <td className="p-4 text-sm text-muted-foreground bg-[#6B8DD6]/5">{row.continuous}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-2">
          Full 17-Hazard Coverage
        </h2>
        <p className="text-muted-foreground mb-6">
          Everperform is the only platform that continuously monitors all 17 psychosocial hazards
          defined by the Comcare 2024 Code of Practice:
        </p>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
        >
          {allSeventeenHazards.map((hazard) => (
            <motion.div key={hazard} variants={fadeUp} className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
              <span>{hazard}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">
          How It Works: Assess, Then Turn On Management
        </h2>
        <p className="text-muted-foreground mb-6 max-w-3xl">
          Traditional instruments assess risk and then stop. Everperform assesses and then &quot;turns on&quot;
          continuous management — creating a closed loop where identification leads directly to intervention,
          which is then monitored for effectiveness.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Activity,
              title: "1. Detect",
              description:
                "Continuous signals surface emerging psychosocial risks at the individual level — the moment patterns shift, not months later.",
            },
            {
              icon: Target,
              title: "2. Direct",
              description:
                "Signals are routed to the specific manager who can act. Not an HR report. Not an executive dashboard. The manager who owns the relationship.",
            },
            {
              icon: Users,
              title: "3. Act",
              description:
                "The manager sees exactly who needs support and what type of support is needed. Individual conversations replace generic team interventions.",
            },
            {
              icon: RefreshCw,
              title: "4. Monitor",
              description:
                "The effectiveness of every intervention is tracked. Did the signal improve? Did the risk reduce? This is the continuous compliance evidence regulators require.",
            },
          ].map((step) => (
            <Card key={step.title} className="p-5">
              <div className="rounded-full bg-[#6B8DD6]/10 p-2.5 w-fit mb-3">
                <step.icon className="h-5 w-5 text-[#6B8DD6]" />
              </div>
              <h3 className="font-semibold mb-2">{step.title}</h3>
              <p className="text-xs text-muted-foreground">{step.description}</p>
            </Card>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <Card className="p-8 border-red-300 dark:border-red-800 bg-gradient-to-br from-red-50/80 to-orange-50/80 dark:from-red-950/20 dark:to-orange-950/20">
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-red-100 dark:bg-red-900/30 p-3 shrink-0">
              <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-4">
                If Your Managers Cannot See Who Needs Help
              </h2>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Anonymous surveys create the most dangerous outcome possible: <strong className="text-foreground">awareness
                  without the ability to act</strong>.
                </p>
                <p>
                  Your annual survey tells you that 28% of Team Alpha is experiencing high job demands and low
                  support. But which 28%? Is it the same people as last year? Has it worsened? Are new hires
                  struggling or is it concentrated in experienced staff? The anonymous survey cannot tell you.
                </p>
                <p>
                  The manager of Team Alpha now knows there is a problem but has no idea where to direct their
                  attention. They cannot have a targeted conversation. They cannot adjust a specific person&apos;s
                  workload. They cannot offer individual support. They are left with generic team-wide interventions
                  — a &quot;wellbeing workshop&quot; or a &quot;workload review&quot; that may help some and miss others entirely.
                </p>
                <p className="font-semibold text-foreground">
                  This is chaos and paralysis — precisely when decisive, individual action is needed.
                </p>
                <p>
                  Everperform eliminates this gap entirely. Every signal is transparent. Every manager can see
                  exactly who on their team needs support, what kind of support, and when. This is not surveillance —
                  it is the duty of care in action. It is the difference between a fire alarm that says
                  &quot;there is a fire somewhere in the building&quot; and one that says &quot;Room 412, northeast corner,
                  growing rapidly.&quot;
                </p>
              </div>
            </div>
          </div>
        </Card>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <Card className="p-8 border-[#6B8DD6]/30 bg-gradient-to-br from-[#6B8DD6]/5 to-[#635BFF]/5">
          <h2 className="text-2xl font-bold tracking-tight mb-4">
            Why We Strenuously Recommend This Approach
          </h2>
          <div className="space-y-4 text-sm text-muted-foreground">
            <p>
              We do not make this recommendation lightly. After extensive analysis of every major psychosocial
              assessment instrument globally, the evidence is clear:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 my-6">
              {[
                {
                  icon: Shield,
                  title: "Complete hazard coverage",
                  detail: "The only platform covering all 17 Comcare hazards. No supplement needed.",
                },
                {
                  icon: Zap,
                  title: "Real-time detection",
                  detail: "Signals surface in hours, not the 6–12 weeks that traditional surveys require.",
                },
                {
                  icon: Eye,
                  title: "Transparent individual signals",
                  detail: "Managers see who needs help. Anonymous aggregates are replaced with actionable clarity.",
                },
                {
                  icon: Users,
                  title: "Manager-connected action",
                  detail: "Every signal connects to the manager who can act. Not HR. Not a consultant. The manager.",
                },
                {
                  icon: RefreshCw,
                  title: "Continuous compliance evidence",
                  detail: "An always-on audit trail that satisfies regulators, not a point-in-time report.",
                },
                {
                  icon: TrendingUp,
                  title: "Assessment + management",
                  detail: "Does not stop at assessment. Turns on continuous management that mitigates risk every day.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 rounded-lg border bg-background p-4">
                  <item.icon className="h-5 w-5 text-[#6B8DD6] mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm text-foreground">{item.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <p>
              No six-monthly or annual survey can achieve what continuous listening delivers. Episodic
              assessment is a compliance checkbox. Continuous listening is genuine risk management. When
              regulators ask &quot;what system do you have in place to identify and control psychosocial
              hazards?&quot; — only one of these answers will satisfy them.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/resources/psychosocial-safety/everperform-solution">
              <Button className="bg-[#6B8DD6] hover:bg-[#5a7bc4]" data-testid="button-view-full-solution">
                View the Full Everperform Solution <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/resources/psychosocial-safety/assessment">
              <Button variant="outline" data-testid="button-compare-all-tools">
                Compare All Assessment Tools
              </Button>
            </Link>
          </div>
        </Card>
      </motion.section>
    </div>
  );
}
