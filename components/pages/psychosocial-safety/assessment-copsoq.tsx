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
  BookOpen,
  ClipboardCheck,
  AlertTriangle,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const dimensions = [
  { name: "Quantitative demands", category: "Demands" },
  { name: "Work pace", category: "Demands" },
  { name: "Cognitive demands", category: "Demands" },
  { name: "Emotional demands", category: "Demands" },
  { name: "Demands for hiding emotions", category: "Demands" },
  { name: "Influence at work", category: "Organisation & content" },
  { name: "Possibilities for development", category: "Organisation & content" },
  { name: "Control over working time", category: "Organisation & content" },
  { name: "Meaning of work", category: "Organisation & content" },
  { name: "Commitment to the workplace", category: "Organisation & content" },
  { name: "Predictability", category: "Interpersonal relations" },
  { name: "Role clarity", category: "Interpersonal relations" },
  { name: "Role conflicts", category: "Interpersonal relations" },
  { name: "Quality of leadership", category: "Interpersonal relations" },
  { name: "Social support from supervisor", category: "Interpersonal relations" },
  { name: "Social support from colleagues", category: "Interpersonal relations" },
  { name: "Social community at work", category: "Interpersonal relations" },
  { name: "Job insecurity", category: "Work-individual interface" },
  { name: "Insecurity over working conditions", category: "Work-individual interface" },
  { name: "Work-life conflict", category: "Work-individual interface" },
  { name: "Burnout", category: "Health & wellbeing" },
  { name: "Stress", category: "Health & wellbeing" },
  { name: "Sleeping troubles", category: "Health & wellbeing" },
  { name: "Self-rated health", category: "Health & wellbeing" },
];

export default function CopsoqIII() {
  const categories = [...new Set(dimensions.map((d) => d.category))];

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
          <Badge variant="outline">Europe (Denmark)</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          COPSOQ-III
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          The Copenhagen Psychosocial Questionnaire (COPSOQ) is the most comprehensive validated
          psychosocial risk assessment instrument globally. Developed at the Danish National Research
          Centre for the Working Environment, it is used in over 40 countries and available in 25+ languages.
        </p>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Overview</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Origin</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              National Research Centre for the Working Environment, Copenhagen, Denmark
            </p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Format</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Three versions: Short (40 items), Medium (87 items), Long (141 items) for research
            </p>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Validation</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Extensively validated across cultures, industries, and languages. Open-source and free to use.
            </p>
          </Card>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Dimensions Covered</h2>
        <div className="space-y-6">
          {categories.map((cat) => (
            <div key={cat}>
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">{cat}</h3>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {dimensions
                  .filter((d) => d.category === cat)
                  .map((d) => (
                    <div key={d.name} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                      <span>{d.name}</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-2xl font-bold tracking-tight mb-6">Strengths</h2>
        <div className="space-y-3">
          {[
            "Most comprehensive psychosocial assessment — covers 24+ dimensions",
            "Extensively validated across 40+ countries and cultures",
            "Open-source — free to use with no licensing fees",
            "Three versions allow flexibility from quick screening to deep research",
            "Strong academic foundation with thousands of published studies",
            "Covers job insecurity, burnout, and work-life conflict that many tools miss",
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
            "Anonymous only — cannot identify individuals who need support",
            "Episodic — designed for periodic administration, not continuous monitoring",
            "Complex — the long version (141 items) creates significant survey fatigue",
            "Requires specialist interpretation — not self-service for most organisations",
            "European design — not aligned to Australian regulatory requirements or hazard definitions",
            "Does not cover intrusive surveillance, harmful work environment, or fatigue as distinct hazards",
            "No built-in action pathway — generates data but not manager-level intervention guidance",
            "Time to insight is 8–12 weeks from survey launch to actionable results",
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
              <h3 className="font-semibold mb-2">Australian Regulatory Fit</h3>
              <p className="text-sm text-muted-foreground">
                While COPSOQ-III is the gold standard for academic psychosocial research, it was not designed
                for Australian regulatory compliance. It does not map directly to the 17 Comcare hazards,
                requires specialist interpretation, and its anonymous episodic design does not satisfy Australia&apos;s
                requirement for ongoing identification and control of psychosocial risks.
              </p>
              <Link href="/resources/psychosocial-safety/assessment/everperform-approach" className="mt-3 inline-block">
                <Button size="sm" className="bg-[#6B8DD6] hover:bg-[#5a7bc4]" data-testid="button-see-continuous-alternative">
                  See Continuous Listening Alternative <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </motion.section>
    </div>
  );
}
