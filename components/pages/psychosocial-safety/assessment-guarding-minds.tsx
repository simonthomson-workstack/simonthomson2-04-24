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
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const thirteenFactors = [
  "Psychological support",
  "Organisational culture",
  "Clear leadership & expectations",
  "Civility & respect",
  "Psychological demands",
  "Growth & development",
  "Recognition & reward",
  "Involvement & influence",
  "Workload management",
  "Engagement",
  "Work-life balance",
  "Psychological protection from violence",
  "Protection of physical safety",
];

export default function GuardingMinds() {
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
          <Badge variant="outline">Canada</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          Guarding Minds at Work
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Guarding Minds at Work (GM@W) is Canada&apos;s primary evidence-based psychosocial assessment
          tool, developed by the Centre for Applied Research in Mental Health and Addiction (CARMHA)
          at Simon Fraser University. It is aligned to the Canadian National Standard for Psychological
          Health and Safety (CAN/CSA-Z1003-13).
        </p>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Overview</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Developer</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              CARMHA at Simon Fraser University, supported by Canada Life and the Great-West Life Centre
            </p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Format</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              65+ item survey assessing 13 workplace factors plus additional organisational health items
            </p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Regulatory Alignment</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Directly aligned to CAN/CSA-Z1003-13, the voluntary national standard for psychological health and safety
            </p>
          </Card>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">The 13 Psychosocial Factors</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {thirteenFactors.map((factor, i) => (
            <div key={factor} className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
              <span>{factor}</span>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Strengths</h2>
        <div className="space-y-3">
          {[
            "Free to use — no licensing fees for employers",
            "Directly aligned to the Canadian National Standard (CAN/CSA-Z1003)",
            "Covers 13 psychosocial factors — broader than most instruments",
            "Includes action planning resources alongside assessment",
            "Backed by academic research from Simon Fraser University",
            "Includes both employee and leadership survey components",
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
            "Anonymous only — cannot identify individuals requiring support",
            "Episodic — designed for annual or biannual administration",
            "Canadian regulatory context — not mapped to Australian hazard definitions",
            "Does not cover intrusive surveillance, traumatic events, or harmful work environment",
            "No continuous monitoring capability",
            "65+ items create moderate survey fatigue",
            "Time to insight is 6–8 weeks minimum",
            "No built-in mechanism to connect findings to individual manager action",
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
              <h3 className="font-semibold mb-2">Australian Context</h3>
              <p className="text-sm text-muted-foreground">
                Guarding Minds at Work is well-regarded in Canada but its 13 factors do not map directly
                to the 17 Comcare psychosocial hazards. Australian organisations using GM@W would need to
                supplement it with additional assessment for hazards like intrusive surveillance, fatigue,
                traumatic content exposure, and harmful work environment — and would still lack continuous
                monitoring and individual-level visibility.
              </p>
              <Link href="/resources/psychosocial-safety/assessment/everperform-approach" className="mt-3 inline-block">
                <Button size="sm" className="bg-[#6B8DD6] hover:bg-[#5a7bc4]" data-testid="button-see-australian-solution">
                  See the Australian Solution <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </motion.section>
    </div>
  );
}
