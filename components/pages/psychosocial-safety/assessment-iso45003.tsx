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
  FileText,
  Shield,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const frameworkElements = [
  {
    title: "Organisational aspects",
    items: [
      "Organisational culture",
      "Roles and expectations",
      "Autonomy and decision-making",
      "Job demands and workload",
      "Organisational change management",
      "Remote and isolated working",
    ],
  },
  {
    title: "Social factors",
    items: [
      "Interpersonal relationships",
      "Leadership",
      "Organisational justice & fairness",
      "Peer support and social support",
      "Supervision quality",
      "Bullying, harassment, victimisation",
    ],
  },
  {
    title: "Work environment",
    items: [
      "Equipment and physical environment",
      "Exposure to traumatic material",
      "Job insecurity",
      "Working hours and schedules",
      "Work-life balance",
    ],
  },
];

export default function Iso45003() {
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
          <Badge variant="outline">International (ISO)</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          ISO 45003:2021
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          ISO 45003 is the first international standard providing guidelines for managing psychosocial
          risks in the workplace. Published in 2021 as a companion to ISO 45001 (OH&S management systems),
          it provides a framework rather than a specific assessment instrument.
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
              International Organization for Standardization (ISO)
            </p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Type</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Guideline standard (not certifiable). Provides framework for risk identification, assessment, and control.
            </p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Relationship</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Companion to ISO 45001:2018 OH&S Management Systems. Extends psychosocial risk guidance.
            </p>
          </Card>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Framework Coverage</h2>
        <p className="text-muted-foreground mb-6">
          ISO 45003 identifies psychosocial hazards across three broad categories. It provides guidance
          on what to look for, but does not prescribe a specific measurement instrument:
        </p>
        <div className="grid gap-6 lg:grid-cols-3">
          {frameworkElements.map((group) => (
            <Card key={group.title} className="p-5">
              <h3 className="font-semibold mb-4">{group.title}</h3>
              <div className="space-y-2">
                {group.items.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-blue-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Strengths</h2>
        <div className="space-y-3">
          {[
            "First international standard — provides globally recognised framework",
            "Comprehensive hazard identification across organisational, social, and environmental factors",
            "Integrates with existing ISO 45001 OH&S management systems",
            "Risk-based approach aligns with regulatory frameworks worldwide",
            "Emphasises prevention and early intervention",
            "Provides guidance on worker consultation and participation",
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
            "Framework only — does not include an actual assessment instrument or survey",
            "Not certifiable — organisations cannot be certified to ISO 45003",
            "Requires organisations to source or build their own measurement tools",
            "Guidance-level detail — does not prescribe specific methods or frequencies",
            "Costly to implement — requires consultant guidance for most organisations",
            "Does not address the anonymous vs transparent question",
            "No built-in continuous monitoring capability",
          ].map((s, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <XCircle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <Card className="p-6 border-[#6B8DD6]/30 bg-[#6B8DD6]/5">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-[#6B8DD6] mt-0.5 shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">How Everperform Aligns with ISO 45003</h3>
              <p className="text-sm text-muted-foreground">
                ISO 45003 tells organisations <em>what</em> to manage but not <em>how</em> to measure it continuously.
                Everperform operationalises the ISO 45003 framework by providing continuous monitoring across all
                hazard categories, with transparent individual-level signals that drive the &quot;plan-do-check-act&quot;
                cycle the standard recommends — in real time rather than through periodic audits.
              </p>
              <Link href="/resources/psychosocial-safety/assessment/everperform-approach" className="mt-3 inline-block">
                <Button size="sm" className="bg-[#6B8DD6] hover:bg-[#5a7bc4]" data-testid="button-see-everperform-iso">
                  See How Everperform Operationalises ISO 45003 <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </motion.section>
    </div>
  );
}
