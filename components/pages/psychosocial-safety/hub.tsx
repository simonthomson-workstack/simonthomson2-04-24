"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Building2,
  Globe,
  Scale,
  ExternalLink,
  Users,
  Lightbulb,
  ArrowRight,
  Shield,
  AlertTriangle,
  TrendingUp,
  Heart,
  Brain,
} from "lucide-react";
import { motion } from "framer-motion";

const sections = [
  {
    title: "Comprehensive Overview",
    description:
      "Understand what psychosocial hazards are, why they matter now more than ever, and the regulatory environment shaping workplace obligations in Australia and globally.",
    href: "/resources/psychosocial-safety/overview",
    icon: BookOpen,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-800/50",
  },
  {
    title: "Australian Regulators",
    description:
      "Detailed profiles of WorkSafe Victoria, Comcare, Safe Work Australia, and state-based WHS regulators leading the charge on psychosocial safety.",
    href: "/resources/psychosocial-safety/australian-regulators",
    icon: Building2,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800/50",
  },
  {
    title: "Global Regulatory Landscape",
    description:
      "How the UK, Canada, Europe, and other markets are addressing psychosocial risks — and what it means for multinational organisations.",
    href: "/resources/psychosocial-safety/global-landscape",
    icon: Globe,
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950/30",
    border: "border-violet-200 dark:border-violet-800/50",
  },
  {
    title: "Physical vs Psychological Injuries",
    description:
      "A data-driven comparison of physical and psychological workplace injuries — prevalence, cost, recovery, and the shifting regulatory focus.",
    href: "/resources/psychosocial-safety/physical-vs-psychological",
    icon: Scale,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200 dark:border-amber-800/50",
  },
  {
    title: "Resources & Updates",
    description:
      "Curated links to key regulator sites, downloadable resources, emerging regulatory content, important case studies, and real-world examples.",
    href: "/resources/psychosocial-safety/resources-updates",
    icon: ExternalLink,
    color: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-950/30",
    border: "border-rose-200 dark:border-rose-800/50",
  },
  {
    title: "Stakeholder Guides",
    description:
      "Tailored guidance for employees, managers, senior management, HR leaders, executives & directors, and board members.",
    href: "/resources/psychosocial-safety/stakeholders",
    icon: Users,
    color: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
    border: "border-cyan-200 dark:border-cyan-800/50",
  },
  {
    title: "The Everperform Solution",
    description:
      "How Everperform uniquely detects early signals of psychosocial hazards, mitigates risk, and pairs wellbeing with performance data.",
    href: "/resources/psychosocial-safety/everperform-solution",
    icon: Lightbulb,
    color: "text-primary",
    bg: "bg-primary/5",
    border: "border-primary/20",
  },
];

const keyStats = [
  {
    value: "1 in 5",
    label: "Australian workers report workplace mental health issues annually",
    source: "Safe Work Australia",
    icon: Brain,
  },
  {
    value: "$6.5B",
    label: "Annual cost of work-related psychological injuries in Australia",
    source: "Safe Work Australia",
    icon: TrendingUp,
  },
  {
    value: "3×",
    label: "Longer recovery time for psychological injuries vs physical",
    source: "Comcare",
    icon: Heart,
  },
  {
    value: "92%",
    label: "Of psychological injury claims involve extended time off work",
    source: "Safe Work Australia",
    icon: AlertTriangle,
  },
];

export default function PsychosocialHub() {
  return (
    <div className="space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-primary/10">
            <Shield className="h-7 w-7 text-primary" />
          </div>
          <Badge variant="outline" className="text-xs font-medium">
            Resource Centre
          </Badge>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="heading-psh-hub">
          Psychosocial Safety Centre
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
          Psychosocial hazards are now recognised as one of the most significant workplace safety
          challenges of our time. This resource centre provides comprehensive, authoritative
          guidance on understanding, managing, and mitigating psychosocial risks across your
          organisation.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {keyStats.map((stat, i) => (
          <Card
            key={i}
            className="p-5 bg-gradient-to-br from-card to-muted/30 border"
            data-testid={`stat-card-${i}`}
          >
            <stat.icon className="h-5 w-5 text-primary mb-3" />
            <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">{stat.value}</div>
            <p className="text-sm text-muted-foreground leading-snug mb-2">{stat.label}</p>
            <span className="text-xs text-muted-foreground/70 italic">Source: {stat.source}</span>
          </Card>
        ))}
      </motion.div>

      <div>
        <h2 className="text-xl font-semibold mb-6" data-testid="heading-explore-topics">Explore Topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sections.map((section, i) => (
            <motion.div
              key={section.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
            >
              <Link href={section.href} data-testid={`card-${section.href.split("/").pop()}`}>
                <Card
                  className={`p-6 ${section.bg} ${section.border} hover:shadow-md transition-all group cursor-pointer h-full`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg bg-background/80 ${section.color}`}>
                      <section.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold mb-1 flex items-center gap-2">
                        {section.title}
                        <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {section.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <Card className="p-6 md:p-8 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 border-primary/20">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-2">
              Ready to proactively manage psychosocial risks?
            </h3>
            <p className="text-muted-foreground">
              See how Everperform integrates wellbeing, compliance, and performance data to detect
              early warning signals and protect your workforce.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/resources/psychosocial-safety/everperform-solution">
              <Button variant="outline" data-testid="button-learn-more-hub">
                Learn More
              </Button>
            </Link>
            <Link href="/demo">
              <Button data-testid="button-book-demo-hub">
                Book a Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}
