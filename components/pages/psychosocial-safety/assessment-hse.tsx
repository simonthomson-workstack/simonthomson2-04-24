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
  Globe,
  ClipboardCheck,
  AlertTriangle,
  BarChart3,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const sixDomains = [
  {
    name: "Demands",
    description: "Includes workload, work patterns, and the work environment. Covers issues like excessive hours, unrealistic deadlines, and difficult work conditions.",
    items: 8,
  },
  {
    name: "Control",
    description: "How much say employees have over the way they do their work. Includes autonomy, skill use, and influence over working pace.",
    items: 6,
  },
  {
    name: "Support",
    description: "Encouragement, sponsorship, and resources provided by the organisation, line management, and colleagues.",
    items: 5,
  },
  {
    name: "Relationships",
    description: "Promoting positive working to avoid conflict and dealing with unacceptable behaviour such as bullying.",
    items: 4,
  },
  {
    name: "Role",
    description: "Whether employees understand their role within the organisation and whether the organisation ensures they do not have conflicting roles.",
    items: 5,
  },
  {
    name: "Change",
    description: "How organisational change is managed and communicated. Whether employees are engaged and supported through change.",
    items: 3,
  },
];

export default function HseManagementStandards() {
  return (
    <div className="space-y-12">
      <motion.section variants={fadeUp} initial="hidden" animate="visible">
        <Link
          href="/resources/psychosocial-safety/assessment"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
          data-testid="link-back-assessment"
        >
          <ArrowLeft className="mr-1 h-3 w-3" /> Back to Assessment Tools
        </Link>
        <div className="flex items-center gap-3 mb-4">
          <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Active</Badge>
          <Badge variant="outline">United Kingdom</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          HSE Management Standards Indicator Tool
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          The UK Health and Safety Executive&apos;s Management Standards approach is the primary framework
          for assessing work-related stress in the United Kingdom. The Indicator Tool is a 35-item survey
          covering six key stress domains that employers are legally required to manage.
        </p>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Overview</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Publisher</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Health and Safety Executive (HSE), United Kingdom
            </p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Format</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              35-item Indicator Tool with Analysis Tool for benchmarking against UK working population
            </p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Benchmarking</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Free Analysis Tool compares results against national benchmarks using a traffic-light system
            </p>
          </Card>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">The Six Stress Domains</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sixDomains.map((domain) => (
            <Card key={domain.name} className="p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">{domain.name}</h3>
                <Badge variant="outline" className="text-xs">{domain.items} items</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{domain.description}</p>
            </Card>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Strengths</h2>
        <div className="space-y-3">
          {[
            "Government-backed and free to use — widely adopted across UK organisations",
            "Simple 35-item survey minimises completion fatigue",
            "Built-in benchmarking against UK working population norms",
            "Clear regulatory backing — directly referenced by HSE enforcement",
            "Well-established approach with 20+ years of use",
            "Covers the six primary stress domains required under UK law",
          ].map((s, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Limitations</h2>
        <div className="space-y-3">
          {[
            "Only 6 domains — the narrowest coverage of any major instrument",
            "Does not cover recognition, reward, organisational justice, fatigue, job insecurity, or trauma",
            "Anonymous only — no individual-level identification or action",
            "UK-specific benchmarks — not applicable to Australian regulatory context",
            "Episodic — designed for periodic use, not continuous monitoring",
            "No coverage of intrusive surveillance, remote work, work-life balance, or harmful environment",
            "Primarily stress-focused — does not address the full spectrum of psychosocial hazards",
            "Covers only 6 of the 17 Comcare hazards that Australian regulators now reference",
          ].map((s, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <XCircle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <Card className="p-6 border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Not Fit for Australian Compliance</h3>
              <p className="text-sm text-muted-foreground">
                The HSE Management Standards cover only 6 of the 17 psychosocial hazards that Australian regulators
                now reference. Using this tool alone would leave an organisation significantly non-compliant with
                Comcare, WorkSafe Victoria, or SafeWork NSW requirements. Its UK benchmarks are also not transferable
                to the Australian workforce context.
              </p>
              <Link href="/resources/psychosocial-safety/assessment/everperform-approach" className="mt-3 inline-block">
                <Button size="sm" className="bg-[#6B8DD6] hover:bg-[#5a7bc4]" data-testid="button-see-full-coverage">
                  See Full 17-Hazard Coverage <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </motion.section>
    </div>
  );
}
