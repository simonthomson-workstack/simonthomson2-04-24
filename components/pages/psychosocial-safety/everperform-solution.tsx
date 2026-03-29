"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Lightbulb,
  ArrowRight,
  Shield,
  Brain,
  Activity,
  Heart,
  Users,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
  Zap,
  Eye,
  MessageSquare,
  TrendingUp,
  Target,
  Bell,
  Layers,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";

const capabilities = [
  {
    icon: Eye,
    title: "Early Signal Detection",
    description:
      "Everperform continuously monitors a constellation of behavioural, performance, and sentiment signals to detect emerging psychosocial hazards before they escalate into injuries. Unlike annual surveys that provide a static snapshot, Everperform's always-on approach captures the dynamic, real-time picture of your organisation's psychosocial climate.",
    signals: [
      "Declining engagement patterns across individuals and teams",
      "Changes in communication frequency or tone between managers and reports",
      "Workload distribution imbalances that indicate chronic high job demands",
      "Reduced participation in team activities or peer interaction",
      "Performance trajectory changes that may signal burnout or disengagement",
      "Patterns of missed check-ins, delayed responses, or withdrawal behaviours",
    ],
    color: "border-blue-200 dark:border-blue-800/30 bg-blue-50/30 dark:bg-blue-950/10",
  },
  {
    icon: MessageSquare,
    title: "Better Connection Through Timely Conversations",
    description:
      "Research consistently shows that the quality and frequency of manager-employee conversations is the strongest predictor of psychosocial safety. Everperform facilitates structured, meaningful check-ins that surface concerns before they become crises — transforming the manager-employee relationship from periodic reviews to continuous, supportive dialogue.",
    signals: [
      "Prompted check-in workflows that guide managers through psychosocial safety conversations",
      "Intelligent scheduling that ensures no team member goes too long without meaningful contact",
      "Conversation guides informed by individual wellbeing, workload, and performance data",
      "Escalation pathways that alert HR or senior management when patterns indicate systemic risk",
      "Follow-up tracking to ensure identified concerns are actioned, not just acknowledged",
      "Privacy-preserving design that builds trust and encourages honest communication",
    ],
    color: "border-emerald-200 dark:border-emerald-800/30 bg-emerald-50/30 dark:bg-emerald-950/10",
  },
  {
    icon: Layers,
    title: "Integrated Wellbeing, Compliance & Performance Data",
    description:
      "Everperform's unique capability is its ability to pair individual-level wellbeing data with compliance and performance data — creating a holistic view of each worker's experience that no single data source can provide. This integration enables predictive insights that anticipate problems rather than merely documenting them after the fact.",
    signals: [
      "Wellbeing signals (engagement, mood, stress indicators) combined with workload and performance metrics",
      "Compliance data (check-in completion, training status, risk assessment currency) linked to team health",
      "Performance trajectories analysed alongside wellbeing trends to distinguish burnout from underperformance",
      "Team-level aggregation that identifies systemic issues while protecting individual privacy",
      "Historical trend analysis that shows whether interventions are actually working",
      "Predictive models that flag teams or individuals at elevated psychosocial risk",
    ],
    color: "border-violet-200 dark:border-violet-800/30 bg-violet-50/30 dark:bg-violet-950/10",
  },
];

const anticipationTargets = [
  {
    icon: Activity,
    title: "Burnout",
    description:
      "By tracking workload intensity, working patterns, engagement trajectories, and manager connection frequency, Everperform identifies the early stages of burnout — the chronic exhaustion, cynicism, and reduced efficacy described by Maslach — before it results in injury or resignation.",
    color: "text-rose-600",
    bg: "bg-rose-50/50 dark:bg-rose-950/20",
  },
  {
    icon: TrendingUp,
    title: "Disengagement",
    description:
      "Disengagement is both a symptom of poor psychosocial safety and a risk factor for further harm. Everperform detects declining engagement through interaction patterns, check-in quality, goal progress, and sentiment analysis — providing actionable alerts before disengagement becomes entrenched.",
    color: "text-amber-600",
    bg: "bg-amber-50/50 dark:bg-amber-950/20",
  },
  {
    icon: Users,
    title: "Team Dysfunction",
    description:
      "Psychosocial hazards like poor workplace relationships, low organisational justice, and inadequate change management often manifest at team level. Everperform aggregates signals across teams to identify units where multiple hazard indicators are co-occurring — a strong predictor of systemic problems.",
    color: "text-violet-600",
    bg: "bg-violet-50/50 dark:bg-violet-950/20",
  },
  {
    icon: AlertTriangle,
    title: "Compliance Gaps",
    description:
      "Regulatory obligations require ongoing psychosocial risk management — not one-off assessments. Everperform tracks compliance currency across the organisation, ensuring risk assessments are current, check-ins are happening, and identified hazards are being actively managed.",
    color: "text-blue-600",
    bg: "bg-blue-50/50 dark:bg-blue-950/20",
  },
];

const differentiators = [
  {
    title: "Continuous, not episodic",
    description: "Traditional approaches rely on annual surveys or post-incident investigations. Everperform provides continuous monitoring that captures the dynamic nature of psychosocial risk.",
  },
  {
    title: "Predictive, not reactive",
    description: "By integrating multiple data streams, Everperform anticipates emerging risks rather than waiting for harm to occur. Prevention is always more effective — and less costly — than response.",
  },
  {
    title: "Individual-level, privacy-preserving",
    description: "Everperform operates at the individual level while maintaining strict privacy protections. Aggregate insights identify systemic patterns; individual signals inform targeted, supportive interventions.",
  },
  {
    title: "Manager-enabling, not manager-replacing",
    description: "Everperform empowers managers with actionable intelligence and structured conversation frameworks — it doesn't bypass them. The manager-employee relationship remains the primary mechanism for psychosocial safety.",
  },
  {
    title: "Compliance-integrated",
    description: "Psychosocial safety obligations don't exist in isolation. Everperform integrates compliance tracking with wellbeing and performance data, ensuring the organisation meets its regulatory duties while genuinely improving worker outcomes.",
  },
  {
    title: "Evidence-based reporting for boards and regulators",
    description: "Everperform provides the evidence trail that boards need for due diligence and that regulators expect when assessing compliance — systematic identification, assessment, and control of psychosocial hazards with documented outcomes.",
  },
];

export default function EverperformSolution() {
  return (
    <div className="space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Badge variant="outline" className="mb-4 text-xs">Everperform Solution</Badge>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="heading-ep-solution">
          How Everperform Detects & Mitigates Psychosocial Risks
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
          Everperform is uniquely positioned to transform how organisations manage psychosocial safety — moving from reactive, compliance-driven approaches to proactive, data-informed prevention that protects workers and strengthens organisational performance.
        </p>
      </motion.div>

      <Card className="p-6 md:p-8 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 border-primary/20">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-primary/10 shrink-0">
            <Brain className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2">The Everperform Advantage</h2>
            <p className="text-muted-foreground leading-relaxed">
              Most organisations approach psychosocial safety with disconnected tools — annual engagement surveys, EAPs, incident reporting systems, and manual risk registers. These provide fragmented, lagging indicators at best. Everperform unifies wellbeing, compliance, and performance data into a single intelligence layer that provides continuous, predictive, and actionable insights across the entire workforce.
            </p>
          </div>
        </div>
      </Card>

      <section>
        <h2 className="text-2xl font-semibold mb-6" data-testid="heading-core-capabilities">Core Capabilities</h2>
        <div className="space-y-6">
          {capabilities.map((cap, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
            >
              <Card className={`p-6 md:p-8 ${cap.color}`} data-testid={`capability-${i}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-background/80">
                    <cap.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold">{cap.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{cap.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {cap.signals.map((signal, j) => (
                    <div key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary mt-1 shrink-0" />
                      <span>{signal}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6" data-testid="heading-anticipation">Anticipating Problems Before They Emerge</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {anticipationTargets.map((target, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 * i }}
            >
              <Card className={`p-6 h-full ${target.bg}`} data-testid={`anticipation-${i}`}>
                <div className="flex items-center gap-2 mb-3">
                  <target.icon className={`h-5 w-5 ${target.color}`} />
                  <h3 className="font-semibold">{target.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{target.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6" data-testid="heading-differentiators">What Sets Everperform Apart</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {differentiators.map((diff, i) => (
            <Card key={i} className="p-5" data-testid={`differentiator-${i}`}>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Zap className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-sm mb-1">{diff.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{diff.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4" data-testid="heading-ep-score">The EP Score: A Unified Metric for Psychosocial Safety</h2>
        <Card className="p-6 md:p-8">
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              At the heart of Everperform is the EP Score — a composite metric that unifies performance, wellbeing, and compliance data into a single, actionable indicator of workforce health. For psychosocial safety specifically, the EP Score provides:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
              <Card className="p-4 bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/30">
                <BarChart3 className="h-5 w-5 text-blue-600 mb-2" />
                <h4 className="font-medium text-sm mb-1">Individual Level</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Individual EP Scores that capture the interplay between a worker's performance trajectory, wellbeing signals, and compliance status — enabling targeted, supportive interventions.
                </p>
              </Card>
              <Card className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/30">
                <Users className="h-5 w-5 text-emerald-600 mb-2" />
                <h4 className="font-medium text-sm mb-1">Team Level</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Team-level EP Scores that highlight systemic psychosocial risks — where poor management practices, chronic understaffing, or cultural problems are affecting the entire group.
                </p>
              </Card>
              <Card className="p-4 bg-violet-50/50 dark:bg-violet-950/20 border-violet-200 dark:border-violet-800/30">
                <Building2 className="h-5 w-5 text-violet-600 mb-2" />
                <h4 className="font-medium text-sm mb-1">Organisation Level</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Organisation-wide EP Scores that provide boards and executives with a clear, evidence-based picture of psychosocial safety performance — supporting due diligence obligations.
                </p>
              </Card>
            </div>
          </div>
        </Card>
      </section>

      <Card className="p-6 md:p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">
              Ready to transform your approach to psychosocial safety?
            </h3>
            <p className="text-muted-foreground">
              See how Everperform can help your organisation detect early signals, facilitate meaningful conversations, and build a genuinely psychologically safe workplace.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link href="/demo">
              <Button size="lg" data-testid="button-book-demo-solution">
                Book a Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/product">
              <Button variant="outline" size="lg" data-testid="button-view-product">
                View Product
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}
