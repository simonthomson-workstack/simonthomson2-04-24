"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Minus,
  AlertTriangle,
  Shield,
  Zap,
  Eye,
  Users,
  TrendingUp,
  Info,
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

const instruments = [
  {
    name: "People at Work",
    slug: "people-at-work",
    origin: "Australia",
    status: "Retired (2026)",
    statusColor: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    description:
      "Safe Work Australia's free psychosocial risk assessment survey. Widely adopted but retired in 2024, leaving a gap in Australia's assessment landscape.",
    type: "Survey (47 items)",
  },
  {
    name: "COPSOQ-III",
    slug: "copsoq-iii",
    origin: "Europe (Denmark)",
    status: "Active",
    statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    description:
      "The Copenhagen Psychosocial Questionnaire — the most comprehensive validated academic instrument globally, used in 40+ countries.",
    type: "Survey (short/medium/long)",
  },
  {
    name: "ISO 45003",
    slug: "iso-45003",
    origin: "International (ISO)",
    status: "Active",
    statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    description:
      "The first international standard providing guidelines for managing psychosocial risks. A framework rather than a survey instrument.",
    type: "Framework / Standard",
  },
  {
    name: "HSE Management Standards",
    slug: "hse-management-standards",
    origin: "United Kingdom",
    status: "Active",
    statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    description:
      "The UK Health and Safety Executive's Indicator Tool — a 35-item survey covering six key stress domains mandated under UK law.",
    type: "Survey (35 items)",
  },
  {
    name: "Guarding Minds at Work",
    slug: "guarding-minds",
    origin: "Canada",
    status: "Active",
    statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    description:
      "Canada's evidence-based assessment aligned to CAN/CSA-Z1003, covering 13 psychosocial factors from the National Standard.",
    type: "Survey (65+ items)",
  },
  {
    name: "Work Positive",
    slug: "wpai",
    origin: "Scotland / Ireland",
    status: "Active",
    statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    description:
      "An audit and improvement framework from Health and Safety Authority Ireland and NHS Scotland for managing psychosocial risks.",
    type: "Audit & survey",
  },
  {
    name: "Everperform",
    slug: "everperform-approach",
    origin: "Australia",
    status: "Active",
    statusColor: "bg-[#6B8DD6]/10 text-[#6B8DD6]",
    description:
      "Transparent continuous listening that surfaces individual signals and connects manager action directly with each person's needs — in real time.",
    type: "Continuous platform",
  },
];

type Coverage = "full" | "partial" | "none" | "framework";

interface HazardCoverage {
  hazard: string;
  peopleAtWork: Coverage;
  copsoq: Coverage;
  iso45003: Coverage;
  hse: Coverage;
  guardingMinds: Coverage;
  workPositive: Coverage;
  everperform: Coverage;
}

const hazardCoverageData: HazardCoverage[] = [
  { hazard: "High & low job demands", peopleAtWork: "full", copsoq: "full", iso45003: "framework", hse: "full", guardingMinds: "full", workPositive: "full", everperform: "full" },
  { hazard: "Low job control", peopleAtWork: "full", copsoq: "full", iso45003: "framework", hse: "full", guardingMinds: "full", workPositive: "full", everperform: "full" },
  { hazard: "Poor support", peopleAtWork: "full", copsoq: "full", iso45003: "framework", hse: "full", guardingMinds: "full", workPositive: "full", everperform: "full" },
  { hazard: "Lack of role clarity", peopleAtWork: "full", copsoq: "full", iso45003: "framework", hse: "full", guardingMinds: "full", workPositive: "partial", everperform: "full" },
  { hazard: "Poor change management", peopleAtWork: "partial", copsoq: "partial", iso45003: "framework", hse: "full", guardingMinds: "full", workPositive: "full", everperform: "full" },
  { hazard: "Low recognition & reward", peopleAtWork: "full", copsoq: "full", iso45003: "framework", hse: "none", guardingMinds: "full", workPositive: "partial", everperform: "full" },
  { hazard: "Poor organisational justice", peopleAtWork: "partial", copsoq: "full", iso45003: "framework", hse: "none", guardingMinds: "full", workPositive: "partial", everperform: "full" },
  { hazard: "Traumatic events / content", peopleAtWork: "partial", copsoq: "partial", iso45003: "framework", hse: "none", guardingMinds: "none", workPositive: "none", everperform: "full" },
  { hazard: "Remote / isolated work", peopleAtWork: "partial", copsoq: "partial", iso45003: "framework", hse: "none", guardingMinds: "partial", workPositive: "none", everperform: "full" },
  { hazard: "Poor workplace relationships", peopleAtWork: "full", copsoq: "full", iso45003: "framework", hse: "full", guardingMinds: "full", workPositive: "full", everperform: "full" },
  { hazard: "Bullying, harassment, violence", peopleAtWork: "partial", copsoq: "full", iso45003: "framework", hse: "partial", guardingMinds: "partial", workPositive: "partial", everperform: "full" },
  { hazard: "Conflict / poor interactions", peopleAtWork: "partial", copsoq: "full", iso45003: "framework", hse: "full", guardingMinds: "full", workPositive: "partial", everperform: "full" },
  { hazard: "Harmful work environment", peopleAtWork: "partial", copsoq: "partial", iso45003: "framework", hse: "none", guardingMinds: "none", workPositive: "partial", everperform: "full" },
  { hazard: "Fatigue", peopleAtWork: "none", copsoq: "full", iso45003: "framework", hse: "none", guardingMinds: "partial", workPositive: "none", everperform: "full" },
  { hazard: "Job insecurity", peopleAtWork: "none", copsoq: "full", iso45003: "framework", hse: "none", guardingMinds: "partial", workPositive: "partial", everperform: "full" },
  { hazard: "Intrusive surveillance", peopleAtWork: "none", copsoq: "none", iso45003: "framework", hse: "none", guardingMinds: "none", workPositive: "none", everperform: "full" },
  { hazard: "Work-life balance / interference", peopleAtWork: "partial", copsoq: "full", iso45003: "framework", hse: "none", guardingMinds: "full", workPositive: "partial", everperform: "full" },
];

const operationalComparison = [
  {
    dimension: "Deployment speed",
    peopleAtWork: "Weeks",
    copsoq: "Weeks–months",
    iso45003: "Months (framework)",
    hse: "Weeks",
    guardingMinds: "Weeks",
    workPositive: "Weeks",
    everperform: "Hours",
  },
  {
    dimension: "Time to first insight",
    peopleAtWork: "6–8 weeks",
    copsoq: "8–12 weeks",
    iso45003: "Months",
    hse: "6–8 weeks",
    guardingMinds: "6–8 weeks",
    workPositive: "4–8 weeks",
    everperform: "24 hours",
  },
  {
    dimension: "Anonymity model",
    peopleAtWork: "Anonymous",
    copsoq: "Anonymous",
    iso45003: "Varies",
    hse: "Anonymous",
    guardingMinds: "Anonymous",
    workPositive: "Anonymous",
    everperform: "Transparent",
  },
  {
    dimension: "Frequency",
    peopleAtWork: "Annual / biannual",
    copsoq: "Annual / biannual",
    iso45003: "Periodic review",
    hse: "Annual / biannual",
    guardingMinds: "Annual / biannual",
    workPositive: "Annual / biannual",
    everperform: "Continuous",
  },
  {
    dimension: "Individual-level action",
    peopleAtWork: "Not possible",
    copsoq: "Not possible",
    iso45003: "Not specified",
    hse: "Not possible",
    guardingMinds: "Not possible",
    workPositive: "Not possible",
    everperform: "Real-time",
  },
  {
    dimension: "Manager visibility of who needs help",
    peopleAtWork: "None",
    copsoq: "None",
    iso45003: "None",
    hse: "None",
    guardingMinds: "None",
    workPositive: "None",
    everperform: "Full visibility",
  },
  {
    dimension: "Continuous compliance evidence",
    peopleAtWork: "Snapshot only",
    copsoq: "Snapshot only",
    iso45003: "Audit-based",
    hse: "Snapshot only",
    guardingMinds: "Snapshot only",
    workPositive: "Snapshot only",
    everperform: "Continuous audit trail",
  },
  {
    dimension: "Hazard coverage (of 17 Comcare hazards)",
    peopleAtWork: "9 of 17",
    copsoq: "13 of 17",
    iso45003: "Framework only",
    hse: "6 of 17",
    guardingMinds: "9 of 17",
    workPositive: "7 of 17",
    everperform: "17 of 17",
  },
];

function CoverageIcon({ coverage }: { coverage: Coverage }) {
  const labels: Record<Coverage, string> = {
    full: "Full coverage",
    partial: "Partial coverage",
    none: "Not covered",
    framework: "Framework guidance only",
  };
  switch (coverage) {
    case "full":
      return <span title={labels.full}><CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" aria-hidden="true" /><span className="sr-only">{labels.full}</span></span>;
    case "partial":
      return <span title={labels.partial}><Minus className="h-4 w-4 text-amber-500 dark:text-amber-400" aria-hidden="true" /><span className="sr-only">{labels.partial}</span></span>;
    case "none":
      return <span title={labels.none}><XCircle className="h-4 w-4 text-red-400 dark:text-red-500" aria-hidden="true" /><span className="sr-only">{labels.none}</span></span>;
    case "framework":
      return <span title={labels.framework}><Info className="h-4 w-4 text-blue-400 dark:text-blue-500" aria-hidden="true" /><span className="sr-only">{labels.framework}</span></span>;
  }
}

export default function AssessmentOverview() {
  return (
    <div className="space-y-16">
      <motion.section variants={fadeUp} initial="hidden" animate="visible">
        <Badge className="mb-4 bg-[#6B8DD6]/10 text-[#6B8DD6] hover:bg-[#6B8DD6]/20">
          <ClipboardCheck className="mr-1 h-3 w-3" /> Assessment Tools
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          Global Psychosocial Safety Assessment Landscape
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Organisations worldwide face a fragmented landscape of psychosocial risk assessment instruments.
          From Australia&apos;s now-retired People at Work survey to Europe&apos;s COPSOQ-III and the UK&apos;s
          HSE Management Standards, each tool was designed for a different regulatory context — and each
          carries fundamental limitations that leave organisations exposed.
        </p>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <Link href="/resources/psychosocial-safety/assessment/self-assessment">
          <Card className="relative p-6 border-[#6B8DD6]/30 bg-gradient-to-r from-[#6B8DD6]/5 to-[#635BFF]/5 hover:shadow-md transition-shadow cursor-pointer group mb-8 overflow-visible" data-testid="card-self-assessment-cta">
            <div className="absolute -top-3 left-6">
              <span className="inline-block bg-emerald-500 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">Highly Recommended</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-[#6B8DD6]/10 p-3 shrink-0">
                  <Shield className="h-6 w-6 text-[#6B8DD6]" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-lg">Take the Free Compliance Readiness Self-Assessment</h3>
                    <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs">5 min</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Discover where your organisation stands, identify your gaps, and get personalised
                    recommendations based on your role, industry, and current situation.
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-[#6B8DD6] group-hover:translate-x-1 transition-transform shrink-0 ml-4" />
            </div>
          </Card>
        </Link>

        <div className="rounded-xl border bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 p-6 mb-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-1 shrink-0" />
            <div>
              <h3 className="font-semibold mb-1">The Australian Context</h3>
              <p className="text-sm text-muted-foreground">
                With the retirement of People at Work in 2024, Australian organisations have lost their primary
                free assessment tool just as regulators are increasing enforcement. Safe Work Australia, WorkSafe Victoria,
                Comcare, and state regulators now expect organisations to identify, assess, and control all 17 psychosocial
                hazards as defined by the Comcare 2024 Code of Practice — yet no single traditional survey covers them all.
                Everperform is the only Australian platform purpose-built to continuously assess and manage all 17 hazards
                with transparent, individual-level signals that enable real action.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold tracking-tight mb-6">Assessment Instruments at a Glance</h2>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {instruments.map((inst) => (
            <motion.div key={inst.slug} variants={fadeUp}>
              <Link href={`/resources/psychosocial-safety/assessment/${inst.slug}`}>
                <Card className="p-5 h-full hover:shadow-md transition-shadow cursor-pointer group" data-testid={`card-instrument-${inst.slug}`}>
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-xs">{inst.origin}</Badge>
                    <Badge className={`text-xs ${inst.statusColor}`}>{inst.status}</Badge>
                  </div>
                  <h3 className="font-semibold mb-1 group-hover:text-[#6B8DD6] transition-colors">{inst.name}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{inst.type}</p>
                  <p className="text-sm text-muted-foreground">{inst.description}</p>
                  <div className="flex items-center text-xs text-[#6B8DD6] mt-4 font-medium">
                    Learn more <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-2">
          Hazard Coverage Comparison
        </h2>
        <p className="text-muted-foreground mb-6 max-w-3xl">
          How each instrument covers the 17 psychosocial hazards defined by the Comcare 2024 Code of Practice —
          the authoritative standard Australian regulators reference for enforcement.
        </p>

        <div className="rounded-xl border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-testid="table-hazard-coverage">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-3 font-semibold min-w-[200px] sticky left-0 bg-muted/50 z-10">Psychosocial Hazard</th>
                  <th className="text-center p-3 font-semibold min-w-[90px]">
                    <span className="text-xs">People at Work</span>
                  </th>
                  <th className="text-center p-3 font-semibold min-w-[90px]">
                    <span className="text-xs">COPSOQ-III</span>
                  </th>
                  <th className="text-center p-3 font-semibold min-w-[90px]">
                    <span className="text-xs">ISO 45003</span>
                  </th>
                  <th className="text-center p-3 font-semibold min-w-[90px]">
                    <span className="text-xs">HSE (UK)</span>
                  </th>
                  <th className="text-center p-3 font-semibold min-w-[90px]">
                    <span className="text-xs">Guarding Minds</span>
                  </th>
                  <th className="text-center p-3 font-semibold min-w-[90px]">
                    <span className="text-xs">Work Positive</span>
                  </th>
                  <th className="text-center p-3 font-semibold min-w-[90px] bg-[#6B8DD6]/5">
                    <span className="text-xs font-bold text-[#6B8DD6]">Everperform</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {hazardCoverageData.map((row, i) => (
                  <tr key={row.hazard} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                    <td className={`p-3 font-medium text-xs sticky left-0 z-10 ${i % 2 === 0 ? "bg-background" : "bg-muted/20"}`}>{row.hazard}</td>
                    <td className="text-center p-3"><div className="flex justify-center"><CoverageIcon coverage={row.peopleAtWork} /></div></td>
                    <td className="text-center p-3"><div className="flex justify-center"><CoverageIcon coverage={row.copsoq} /></div></td>
                    <td className="text-center p-3"><div className="flex justify-center"><CoverageIcon coverage={row.iso45003} /></div></td>
                    <td className="text-center p-3"><div className="flex justify-center"><CoverageIcon coverage={row.hse} /></div></td>
                    <td className="text-center p-3"><div className="flex justify-center"><CoverageIcon coverage={row.guardingMinds} /></div></td>
                    <td className="text-center p-3"><div className="flex justify-center"><CoverageIcon coverage={row.workPositive} /></div></td>
                    <td className="text-center p-3 bg-[#6B8DD6]/5"><div className="flex justify-center"><CoverageIcon coverage={row.everperform} /></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t p-3 flex flex-wrap gap-4 text-xs text-muted-foreground bg-muted/30">
            <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-green-600" /> Full coverage</span>
            <span className="flex items-center gap-1"><Minus className="h-3 w-3 text-amber-500" /> Partial coverage</span>
            <span className="flex items-center gap-1"><XCircle className="h-3 w-3 text-red-400" /> Not covered</span>
            <span className="flex items-center gap-1"><Info className="h-3 w-3 text-blue-400" /> Framework guidance only</span>
          </div>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-2">
          Operational Comparison
        </h2>
        <p className="text-muted-foreground mb-6 max-w-3xl">
          Beyond hazard coverage, the method of assessment matters. Speed to insight, the ability to act on
          individual signals, and continuous compliance evidence are what separate genuine risk management
          from box-ticking.
        </p>

        <div className="rounded-xl border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-testid="table-operational-comparison">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-3 font-semibold min-w-[200px] sticky left-0 bg-muted/50 z-10">Dimension</th>
                  <th className="text-center p-3 font-semibold min-w-[100px]"><span className="text-xs">People at Work</span></th>
                  <th className="text-center p-3 font-semibold min-w-[100px]"><span className="text-xs">COPSOQ-III</span></th>
                  <th className="text-center p-3 font-semibold min-w-[100px]"><span className="text-xs">ISO 45003</span></th>
                  <th className="text-center p-3 font-semibold min-w-[100px]"><span className="text-xs">HSE (UK)</span></th>
                  <th className="text-center p-3 font-semibold min-w-[100px]"><span className="text-xs">Guarding Minds</span></th>
                  <th className="text-center p-3 font-semibold min-w-[100px]"><span className="text-xs">Work Positive</span></th>
                  <th className="text-center p-3 font-semibold min-w-[100px] bg-[#6B8DD6]/5"><span className="text-xs font-bold text-[#6B8DD6]">Everperform</span></th>
                </tr>
              </thead>
              <tbody>
                {operationalComparison.map((row, i) => (
                  <tr key={row.dimension} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                    <td className={`p-3 font-medium text-xs sticky left-0 z-10 ${i % 2 === 0 ? "bg-background" : "bg-muted/20"}`}>{row.dimension}</td>
                    <td className="text-center p-3 text-xs text-muted-foreground">{row.peopleAtWork}</td>
                    <td className="text-center p-3 text-xs text-muted-foreground">{row.copsoq}</td>
                    <td className="text-center p-3 text-xs text-muted-foreground">{row.iso45003}</td>
                    <td className="text-center p-3 text-xs text-muted-foreground">{row.hse}</td>
                    <td className="text-center p-3 text-xs text-muted-foreground">{row.guardingMinds}</td>
                    <td className="text-center p-3 text-xs text-muted-foreground">{row.workPositive}</td>
                    <td className="text-center p-3 text-xs font-semibold text-[#6B8DD6] bg-[#6B8DD6]/5">{row.everperform}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <Card className="p-8 border-[#6B8DD6]/30 bg-gradient-to-br from-[#6B8DD6]/5 to-[#635BFF]/5">
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-[#6B8DD6]/10 p-3 shrink-0">
              <Shield className="h-6 w-6 text-[#6B8DD6]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">
                Why We Strenuously Recommend Everperform
              </h2>
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>
                  Every traditional assessment instrument on this page shares the same fatal design flaw:
                  they are <strong className="text-foreground">episodic</strong> and <strong className="text-foreground">anonymous</strong>.
                  They capture a moment in time — a snapshot that is already out of date by the time results are analysed.
                  And because responses are anonymous, managers cannot see who needs help, when they need it, or what specific
                  action to take.
                </p>
                <p>
                  The result? <strong className="text-foreground">Chaos and paralysis</strong> — precisely when action is needed most.
                  An annual or biannual survey tells you that 23% of your workforce is experiencing high job demands.
                  But which 23%? In which teams? This week or six months ago? The survey cannot tell you. And by the
                  time you&apos;ve designed an intervention, the landscape has shifted entirely.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                <div className="rounded-lg border bg-background p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="h-4 w-4 text-[#6B8DD6]" />
                    <h4 className="font-semibold text-sm">Transparent, Not Anonymous</h4>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Everperform surfaces signals at the individual level so managers can see exactly who needs support and
                    take targeted action. Anonymous aggregate data cannot drive the specific, timely interventions that
                    regulators now expect.
                  </p>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-[#6B8DD6]" />
                    <h4 className="font-semibold text-sm">Continuous, Not Episodic</h4>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Psychosocial hazards do not pause between survey cycles. Everperform&apos;s continuous listening
                    detects emerging risks in real time — weeks or months before an annual survey would surface them.
                    This is the difference between prevention and post-incident reaction.
                  </p>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-[#6B8DD6]" />
                    <h4 className="font-semibold text-sm">Manager Action, Not Reports</h4>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Everperform connects signals directly to the manager who can act. It does not produce a 200-page
                    report for HR to interpret months later. It tells a manager: &quot;This person on your team needs support
                    with workload right now.&quot; That is the definition of reasonably practicable control.
                  </p>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-[#6B8DD6]" />
                    <h4 className="font-semibold text-sm">Assessment + Management</h4>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Traditional instruments assess risk and then stop. Everperform assesses and then &quot;turns on&quot;
                    continuous management — creating a closed loop where identification leads directly to intervention,
                    which is then monitored for effectiveness. This is the only approach that satisfies the full
                    regulatory duty cycle.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-950/20 p-4">
                <p className="text-sm font-semibold mb-1">Moment-in-time is not compliant</p>
                <p className="text-xs text-muted-foreground">
                  Australian WHS regulations require ongoing identification, assessment, and control of psychosocial hazards —
                  not periodic snapshots. An annual anonymous survey does not constitute continuous monitoring and does not
                  satisfy the duty to eliminate or minimise risks so far as is reasonably practicable. Regulators have made
                  this clear: if a hazard emerges between survey cycles and causes harm, the organisation has failed its duty.
                  Only continuous listening with transparent, actionable signals meets this standard.
                </p>
              </div>

              <div className="mt-6 rounded-lg border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 p-4">
                <p className="text-sm font-semibold mb-1">If your managers cannot see who needs help</p>
                <p className="text-xs text-muted-foreground">
                  Anonymous surveys create a dangerous paradox: they tell you risk exists, but they hide exactly where
                  the risk is concentrated. A manager receiving anonymous aggregate scores for their team cannot
                  intervene for the individual who is struggling. The result is organisational paralysis — awareness without
                  the ability to act. Everperform eliminates this gap entirely by surfacing individual signals that connect
                  manager action directly with each person&apos;s needs, continuously mitigating psychosocial hazards and
                  people risk in a way that no six-monthly or annual survey can achieve.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/resources/psychosocial-safety/assessment/everperform-approach">
                  <Button className="bg-[#6B8DD6] hover:bg-[#5a7bc4]" data-testid="button-learn-everperform-approach">
                    Explore the Everperform Approach <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/resources/psychosocial-safety/everperform-solution">
                  <Button variant="outline" data-testid="button-view-solution">
                    View Everperform Solution
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Card>
      </motion.section>
    </div>
  );
}
