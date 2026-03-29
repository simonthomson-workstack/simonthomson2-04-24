"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ClipboardCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Minus,
  AlertTriangle,
  Calendar,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function PeopleAtWork() {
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
          <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Retired (2026)</Badge>
          <Badge variant="outline">Australia</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          People at Work Survey
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Safe Work Australia&apos;s free psychosocial risk assessment survey was the primary instrument
          used by Australian organisations for several years. It was officially retired in 2024, leaving
          a significant gap in the Australian assessment landscape.
        </p>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Overview</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Developer</h3>
            </div>
            <p className="text-sm text-muted-foreground">Safe Work Australia in partnership with Curtin University</p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Format</h3>
            </div>
            <p className="text-sm text-muted-foreground">47-item online survey with automated risk scoring and reporting</p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Status</h3>
            </div>
            <p className="text-sm text-muted-foreground">Retired in 2024. No longer available for new assessments.</p>
          </Card>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">What It Covered</h2>
        <p className="text-muted-foreground mb-4">
          People at Work assessed risk across a number of psychosocial domains, though its coverage of the
          full 17 Comcare hazards was incomplete:
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { hazard: "Job demands", status: "covered" },
            { hazard: "Job control / autonomy", status: "covered" },
            { hazard: "Manager & peer support", status: "covered" },
            { hazard: "Role clarity", status: "covered" },
            { hazard: "Recognition & reward", status: "covered" },
            { hazard: "Workplace relationships", status: "covered" },
            { hazard: "Change management", status: "partial" },
            { hazard: "Organisational justice", status: "partial" },
            { hazard: "Bullying & harassment", status: "partial" },
            { hazard: "Traumatic events", status: "partial" },
            { hazard: "Remote / isolated work", status: "partial" },
            { hazard: "Work-life interference", status: "partial" },
            { hazard: "Fatigue", status: "missing" },
            { hazard: "Job insecurity", status: "missing" },
            { hazard: "Intrusive surveillance", status: "missing" },
            { hazard: "Harmful work environment", status: "partial" },
            { hazard: "Conflict / poor interactions", status: "partial" },
          ].map((item) => (
            <div key={item.hazard} className="flex items-center gap-2 text-sm">
              {item.status === "covered" && <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />}
              {item.status === "partial" && <Minus className="h-4 w-4 text-amber-500 shrink-0" />}
              {item.status === "missing" && <XCircle className="h-4 w-4 text-red-400 shrink-0" />}
              <span className={item.status === "missing" ? "text-muted-foreground line-through" : ""}>{item.hazard}</span>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Strengths</h2>
        <div className="space-y-3">
          {[
            "Free and government-backed — removed cost barriers for SMEs",
            "Validated by Curtin University with Australian normative data",
            "Automated scoring and benchmarking against industry averages",
            "Specifically designed for Australian regulatory context",
            "Simple to administer with minimal specialist knowledge required",
          ].map((s, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Limitations & Why It Was Retired</h2>
        <div className="space-y-3">
          {[
            "Anonymous only — managers could not identify who needed support",
            "Episodic — snapshot surveys conducted annually or biannually at best",
            "Incomplete hazard coverage — missed fatigue, job insecurity, and intrusive surveillance entirely",
            "No action pathway — generated reports but did not connect insights to manager intervention",
            "Static — could not adapt to emerging risks between survey cycles",
            "No continuous compliance evidence — a single survey does not satisfy ongoing regulatory duties",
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
              <h3 className="font-semibold mb-2">The Gap It Left Behind</h3>
              <p className="text-sm text-muted-foreground">
                With People at Work&apos;s retirement, Australian organisations — particularly SMEs that relied on
                its free access — now have no government-provided assessment tool. This comes at exactly the worst
                time: regulators are increasing enforcement and the Comcare 2024 Code now lists 17 hazards (up from
                the 14 that People at Work was designed around). Organisations need a replacement that covers all 17
                hazards, operates continuously, and enables individual-level action.
              </p>
              <Link href="/resources/psychosocial-safety/assessment/everperform-approach" className="mt-3 inline-block">
                <Button size="sm" className="bg-[#6B8DD6] hover:bg-[#5a7bc4]" data-testid="button-see-everperform-alternative">
                  See the Everperform Alternative <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </motion.section>
    </div>
  );
}
