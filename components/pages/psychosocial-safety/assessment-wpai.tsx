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
  FileText,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const domains = [
  "Demands (workload, work patterns, work environment)",
  "Control (autonomy, skill use, decision-making)",
  "Support (management and peer support, resources)",
  "Relationships (interpersonal behaviour, conflict, bullying)",
  "Role (clarity, conflict, expectations)",
  "Change (how change is managed and communicated)",
  "Job security (partial — through organisational context)",
  "Work-life balance (partial — through demands domain)",
];

export default function Wpai() {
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
          <Badge variant="outline">Scotland / Ireland</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          Work Positive Audit & Improvement
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Work Positive is a psychosocial risk management approach developed jointly by the Health and
          Safety Authority (Ireland) and NHS Education for Scotland. It combines an audit framework with
          an employee survey to help organisations identify and manage work-related stress risks.
        </p>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Overview</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Developers</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Health and Safety Authority (Ireland) and NHS Education for Scotland
            </p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Format</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Combined organisational audit and employee survey based on the UK HSE Management Standards model
            </p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Approach</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Combines top-down organisational audit with bottom-up employee survey for a dual perspective
            </p>
          </Card>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Domains Covered</h2>
        <div className="space-y-3">
          {domains.map((d, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
              <span>{d}</span>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Strengths</h2>
        <div className="space-y-3">
          {[
            "Dual approach — combines organisational audit with employee survey",
            "Free to use for employers in Ireland and Scotland",
            "Practical improvement focus — designed to drive action, not just measurement",
            "Based on well-established HSE Management Standards model",
            "Includes guidance on developing action plans from results",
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
            "Based on the HSE model — shares its narrow 6-domain scope",
            "Anonymous only — no individual-level action possible",
            "Episodic — periodic administration, not continuous monitoring",
            "Limited geographic scope — designed for Ireland and Scotland contexts",
            "Does not cover fatigue, job insecurity, intrusive surveillance, or traumatic events",
            "No continuous compliance evidence generation",
            "Covers only 9 of the 17 Comcare psychosocial hazards",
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
              <h3 className="font-semibold mb-2">Australian Relevance</h3>
              <p className="text-sm text-muted-foreground">
                Work Positive is a practical tool within its intended geography, but its narrow domain coverage
                and lack of alignment to Australian regulatory requirements make it unsuitable as a primary
                assessment instrument for Australian organisations. It would need significant supplementation
                to address the full 17 Comcare hazards.
              </p>
              <Link href="/resources/psychosocial-safety/assessment/everperform-approach" className="mt-3 inline-block">
                <Button size="sm" className="bg-[#6B8DD6] hover:bg-[#5a7bc4]" data-testid="button-see-complete-approach">
                  See the Complete Approach <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </motion.section>
    </div>
  );
}
