"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Scale,
  ArrowRight,
  TrendingUp,
  Clock,
  DollarSign,
  AlertTriangle,
  Heart,
  Brain,
  Activity,
  BarChart3,
} from "lucide-react";
import { motion } from "framer-motion";

const comparisonData = [
  {
    dimension: "Median time off work",
    physical: "5.4 weeks",
    psychological: "15.3 weeks",
    insight: "Psychological injuries require nearly 3× longer recovery",
    source: "Safe Work Australia, Key WHS Statistics 2023",
    icon: Clock,
  },
  {
    dimension: "Median compensation cost per claim",
    physical: "$14,500",
    psychological: "$55,000",
    insight: "Psychological claims cost nearly 4× more per claim",
    source: "Safe Work Australia, Key WHS Statistics 2023",
    icon: DollarSign,
  },
  {
    dimension: "Return-to-work rate (within 6 months)",
    physical: "~85%",
    psychological: "~55%",
    insight: "Only half of psychological injury claimants return within 6 months",
    source: "Comcare Annual Report 2022-23",
    icon: TrendingUp,
  },
  {
    dimension: "Claims growth rate (5-year trend)",
    physical: "Relatively stable",
    psychological: "Increasing 30%+",
    insight: "Psychological claims are growing rapidly while physical claims plateau",
    source: "Safe Work Australia, Key WHS Statistics 2023",
    icon: BarChart3,
  },
  {
    dimension: "Share of total claims",
    physical: "~90% of claims",
    psychological: "~10% of claims",
    insight: "Fewer claims but massively disproportionate cost and duration",
    source: "Comcare Annual Report 2022-23",
    icon: Activity,
  },
  {
    dimension: "Share of total costs",
    physical: "~70% of costs",
    psychological: "~30% of costs",
    insight: "10% of claims drive 30% of total workers' compensation costs",
    source: "Comcare Annual Report 2022-23",
    icon: DollarSign,
  },
];

const hiddenCosts = [
  {
    title: "Presenteeism",
    description: "Workers experiencing psychological distress who remain at work but operate at reduced capacity. Studies estimate presenteeism costs 2-3× more than absenteeism for mental health conditions.",
    source: "Medibank Private, 'The Cost of Workplace Stress in Australia' (2008)",
  },
  {
    title: "Turnover",
    description: "Psychosocial hazards are a leading driver of voluntary turnover. Replacing an employee costs 50-200% of their annual salary. Organisations with poor psychosocial safety climates experience significantly higher turnover rates.",
    source: "PwC; Deloitte Access Economics",
  },
  {
    title: "Reputational damage",
    description: "High-profile psychosocial safety failures — bullying scandals, harassment cases, or toxic culture reports — cause lasting reputational harm that affects recruitment, client relationships, and shareholder confidence.",
    source: "Various regulatory enforcement actions",
  },
  {
    title: "Litigation and regulatory penalties",
    description: "Beyond workers' compensation, organisations face civil litigation, regulatory prosecution, and fines. Individual officers can face personal liability including fines up to $600,000 and imprisonment.",
    source: "Model WHS Act 2011, s.31-33",
  },
  {
    title: "Insurance premium increases",
    description: "Increasing psychological injury claims drive up workers' compensation premiums. Some insurers are introducing psychosocial risk assessments as part of underwriting.",
    source: "Industry sources",
  },
  {
    title: "Team and cultural impact",
    description: "Psychosocial hazards rarely affect individuals in isolation. Poor management practices, bullying, or unreasonable demands create ripple effects that degrade team cohesion, trust, and collective performance.",
    source: "Occupational health research",
  },
];

export default function PhysicalVsPsychological() {
  return (
    <div className="space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Badge variant="outline" className="mb-4 text-xs">Comparison</Badge>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="heading-comparison">
          Physical vs Psychological Injuries
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
          While physical injuries have traditionally dominated workplace safety, psychological injuries are now recognised as causing greater individual harm, higher costs, and longer recovery times. The data makes a compelling case for equal — if not greater — focus on psychosocial risks.
        </p>
      </motion.div>

      <Card className="p-6 bg-gradient-to-br from-amber-50/50 to-rose-50/50 dark:from-amber-950/20 dark:to-rose-950/20 border-amber-200 dark:border-amber-800/30">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
          <div>
            <h3 className="font-semibold mb-1">The Hidden Epidemic</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Psychological injuries represent approximately 10% of all workers' compensation claims in Australia, but account for 30% of total costs and involve significantly longer time off work. The gap between physical and psychological injury outcomes continues to widen.
            </p>
            <p className="text-xs text-muted-foreground mt-2 italic">Source: Comcare Annual Report 2022-23; Safe Work Australia</p>
          </div>
        </div>
      </Card>

      <section>
        <h2 className="text-2xl font-semibold mb-6" data-testid="heading-data-comparison">Data Comparison</h2>
        <div className="space-y-4">
          {comparisonData.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.05 * i }}
            >
              <Card className="p-5" data-testid={`comparison-row-${i}`}>
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-muted shrink-0">
                    <row.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-sm mb-3">{row.dimension}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/30 p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Heart className="h-3.5 w-3.5 text-emerald-600" />
                          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">Physical Injury</span>
                        </div>
                        <span className="text-lg font-bold text-emerald-700 dark:text-emerald-300">{row.physical}</span>
                      </div>
                      <div className="rounded-lg bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/30 p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Brain className="h-3.5 w-3.5 text-rose-600" />
                          <span className="text-xs font-medium text-rose-700 dark:text-rose-400 uppercase tracking-wide">Psychological Injury</span>
                        </div>
                        <span className="text-lg font-bold text-rose-700 dark:text-rose-300">{row.psychological}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{row.insight}</p>
                    <p className="text-xs text-muted-foreground/70 mt-1 italic">Source: {row.source}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4" data-testid="heading-hidden-costs">The Hidden Costs</h2>
        <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
          Workers' compensation data only captures a fraction of the true cost of poor psychosocial safety. The most significant costs are often invisible in traditional reporting:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hiddenCosts.map((cost, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.04 * i }}
            >
              <Card className="p-5 h-full" data-testid={`hidden-cost-${i}`}>
                <h3 className="font-medium mb-2">{cost.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-2">{cost.description}</p>
                <p className="text-xs text-muted-foreground/70 italic">Source: {cost.source}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4" data-testid="heading-regulatory-shift">The Regulatory Shift</h2>
        <Card className="p-6 md:p-8">
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              Historically, workplace safety regulation was built around physical hazards — machinery, chemicals, falls, and manual handling. Psychological injuries were often dismissed as personal issues unrelated to work. This paradigm is fundamentally changing.
            </p>
            <p>
              The 2022 amendments to Australia's model WHS Regulations placed psychosocial hazards on the same regulatory footing as physical hazards. This means employers must apply the same systematic risk management approach — identify, assess, control, and review — to psychosocial risks as they do to physical risks.
            </p>
            <p>
              Critically, the duty is proactive. It is not sufficient to respond to psychological injuries after they occur. Employers must take reasonable steps to prevent exposure to psychosocial hazards. This requires ongoing monitoring, consultation with workers, and a genuine commitment to managing the design and organisation of work — not just providing an Employee Assistance Program (EAP).
            </p>
            <blockquote className="border-l-4 border-primary pl-4 py-2 italic text-foreground/90">
              "An EAP is not a control measure for psychosocial hazards. It is a support service for workers who are already experiencing harm."
            </blockquote>
            <p className="text-xs italic">— Safe Work Australia, Model Code of Practice: Managing Psychosocial Hazards at Work (2022)</p>
          </div>
        </Card>
      </section>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/resources/psychosocial-safety/resources-updates">
          <Button data-testid="button-next-resources">
            Resources & Updates
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
        <Link href="/resources/psychosocial-safety/stakeholders">
          <Button variant="outline" data-testid="button-next-stakeholders">
            Stakeholder Guides
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
