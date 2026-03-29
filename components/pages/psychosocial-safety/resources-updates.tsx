"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ExternalLink,
  ArrowRight,
  Download,
  FileText,
  BookOpen,
  AlertCircle,
  Scale,
  Calendar,
  Building2,
  Globe,
  Newspaper,
} from "lucide-react";
import { motion } from "framer-motion";

const regulatorLinks = [
  {
    name: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au",
    category: "National Model Laws",
    description: "The national policy body developing model WHS laws and codes of practice for managing psychosocial hazards.",
    keyPage: "https://www.safeworkaustralia.gov.au/doc/model-code-practice-managing-psychosocial-hazards-work",
    keyPageTitle: "Model Code of Practice",
  },
  {
    name: "WorkSafe Victoria",
    url: "https://www.worksafe.vic.gov.au",
    category: "State Regulator",
    description: "Victoria's proactive WHS regulator with comprehensive psychosocial hazard guidance and enforcement.",
    keyPage: "https://www.worksafe.vic.gov.au/psychosocial-hazards",
    keyPageTitle: "Psychosocial Hazards Hub",
  },
  {
    name: "Comcare",
    url: "https://www.comcare.gov.au",
    category: "Commonwealth",
    description: "Regulates Commonwealth workplaces and publishes leading research on psychological injury claims.",
    keyPage: "https://www.comcare.gov.au/safe-healthy-work/prevent-harm/psychosocial-hazards",
    keyPageTitle: "Psychosocial Hazards Guidance",
  },
  {
    name: "SafeWork NSW",
    url: "https://www.safework.nsw.gov.au",
    category: "State Regulator",
    description: "NSW's workplace safety regulator with mental health at work resources and compliance guidance.",
    keyPage: "https://www.safework.nsw.gov.au/safety-starts-here/mental-health-at-work-hub",
    keyPageTitle: "Mental Health at Work Hub",
  },
  {
    name: "WorkSafe Queensland",
    url: "https://www.worksafe.qld.gov.au",
    category: "State Regulator",
    description: "Queensland's regulator with strong enforcement powers including industrial manslaughter provisions.",
    keyPage: "https://www.worksafe.qld.gov.au/safety-and-prevention/mental-health/psychosocial-hazards",
    keyPageTitle: "Psychosocial Hazards",
  },
  {
    name: "HSE (UK)",
    url: "https://www.hse.gov.uk",
    category: "International",
    description: "The UK's Health and Safety Executive with Management Standards for work-related stress.",
    keyPage: "https://www.hse.gov.uk/stress/standards/",
    keyPageTitle: "Stress Management Standards",
  },
  {
    name: "EU-OSHA",
    url: "https://osha.europa.eu",
    category: "International",
    description: "European Agency for Safety and Health at Work — research and guidance on psychosocial risks.",
    keyPage: "https://osha.europa.eu/en/themes/psychosocial-risks-and-stress",
    keyPageTitle: "Psychosocial Risks & Stress",
  },
  {
    name: "Mental Health Commission of Canada",
    url: "https://mentalhealthcommission.ca",
    category: "International",
    description: "Developed the National Standard for Psychological Health and Safety in the Workplace.",
    keyPage: "https://www.guardingmindsatwork.ca/",
    keyPageTitle: "Guarding Minds at Work",
  },
];

const downloadableResources = [
  {
    title: "Exposure to common psychosocial hazards at work poster",
    source: "WorkSafe Victoria",
    type: "Poster (PDF)",
    description: "A visual poster identifying the 15 common psychosocial hazards in the workplace. Ideal for display in workplaces to raise awareness among managers and employees.",
    url: "https://www.worksafe.vic.gov.au/resources/exposure-common-psychosocial-hazards-work-poster",
    date: "February 2025",
  },
  {
    title: "Model Code of Practice: Managing Psychosocial Hazards at Work",
    source: "Safe Work Australia",
    type: "Code of Practice (PDF)",
    description: "The authoritative code of practice for identifying, assessing, and controlling psychosocial hazards. Essential reading for all employers and WHS professionals.",
    url: "https://www.safeworkaustralia.gov.au/doc/model-code-practice-managing-psychosocial-hazards-work",
    date: "2022",
  },
  {
    title: "Blueprint for Mentally Healthy Workplaces",
    source: "National Mental Health Commission",
    type: "Guide (PDF)",
    description: "A practical guide to creating and sustaining mentally healthy workplaces, with evidence-based strategies for employers.",
    url: "https://www.mentalhealthcommission.gov.au/Mental-health-Reform/National-Workplace-Initiative",
    date: "2023",
  },
  {
    title: "Psychosocial risk assessment tools",
    source: "WorkSafe Victoria",
    type: "Assessment Tools",
    description: "Practical tools and templates for conducting psychosocial risk assessments in your workplace.",
    url: "https://www.worksafe.vic.gov.au/psychosocial-hazards",
    date: "Ongoing",
  },
];

const caseStudies = [
  {
    title: "Respect@Work Report & Law Reform",
    category: "Sexual Harassment",
    date: "2020–2023",
    description: "The Australian Human Rights Commission's landmark Respect@Work report (2020) revealed the prevalence of workplace sexual harassment and led to sweeping legislative reform. Key changes included the introduction of a positive duty on employers to take reasonable and proportionate measures to eliminate sexual harassment — shifting the burden from reactive complaint-handling to proactive prevention.",
    outcome: "The Sex Discrimination Act 1984 was amended to include a positive duty. The Australian Human Rights Commission gained enforcement powers for systemic discrimination and harassment. This reform fundamentally changed how organisations must approach harassment as a psychosocial hazard.",
    source: "Australian Human Rights Commission, Respect@Work (2020)",
  },
  {
    title: "WorkSafe Victoria Prosecution — Employer Failure to Manage Bullying",
    category: "Workplace Bullying",
    date: "2019–2022",
    description: "WorkSafe Victoria prosecuted an employer for failing to provide a workplace safe from bullying after a worker suffered a serious psychological injury. The employer had received multiple complaints about a manager's behaviour but failed to take adequate action. The prosecution highlighted the regulator's willingness to treat psychosocial hazard failures with the same seriousness as physical safety failures.",
    outcome: "The employer was convicted and fined. The case established an important precedent that failure to manage psychosocial hazards such as bullying can result in prosecution under occupational health and safety legislation.",
    source: "WorkSafe Victoria Enforcement Actions",
  },
  {
    title: "Commonwealth Bank of Australia — Prudential Inquiry",
    category: "Culture & Governance",
    date: "2018",
    description: "APRA's Prudential Inquiry into CBA revealed that cultural and governance failings — including inadequate accountability, a reactive approach to risk, and insufficient attention to non-financial risks — contributed to a pattern of compliance failures. While not framed as a psychosocial safety inquiry, it highlighted how organisational culture, poor change management, and inadequate support systems create systemic risks.",
    outcome: "CBA was required to implement significant governance and cultural reforms. The inquiry influenced APRA's broader approach to non-financial risk including psychosocial risk factors such as excessive workloads, poor support, and inadequate change management.",
    source: "APRA Prudential Inquiry into CBA (2018)",
  },
  {
    title: "ISO 45003 Early Adopters — Global Case Studies",
    category: "International Standards",
    date: "2021–present",
    description: "Organisations across multiple sectors — including healthcare, mining, financial services, and technology — have begun implementing ISO 45003 as a framework for psychosocial risk management. Early adopters report improved worker engagement, reduced absenteeism, and better identification of systemic risks that traditional safety programs missed.",
    outcome: "ISO 45003 is increasingly being used as a benchmark for psychosocial safety maturity, with some procurement processes and tenders now requiring compliance or alignment with the standard.",
    source: "ISO, various industry reports",
  },
];

const regulatoryUpdates = [
  {
    date: "2025",
    title: "WorkSafe Victoria releases updated psychosocial hazards poster",
    description: "New awareness materials published for workplace display, covering all 15 common psychosocial hazards with practical guidance for managers and workers.",
    category: "Guidance",
  },
  {
    date: "2024",
    title: "Safe Work Australia publishes updated Key WHS Statistics",
    description: "Annual statistics report shows continued growth in psychological injury claims, with median costs and time off work for psychological claims continuing to diverge from physical injury claims.",
    category: "Data",
  },
  {
    date: "2023",
    title: "Positive duty for sexual harassment comes into force",
    description: "The Australian Human Rights Commission gains new enforcement powers under amendments to the Sex Discrimination Act, requiring employers to proactively prevent sexual harassment.",
    category: "Legislation",
  },
  {
    date: "2022",
    title: "Model WHS Regulations amended for psychosocial hazards",
    description: "Safe Work Australia's model WHS Regulations explicitly require PCBUs to manage psychosocial risks. States begin adopting the amendments into their jurisdictions.",
    category: "Legislation",
  },
  {
    date: "2022",
    title: "Model Code of Practice: Managing Psychosocial Hazards at Work published",
    description: "Safe Work Australia releases the first comprehensive code of practice specifically addressing psychosocial hazards, providing practical guidance for compliance.",
    category: "Guidance",
  },
  {
    date: "2021",
    title: "ISO 45003 published",
    description: "The first international standard providing guidelines for managing psychosocial risks in the workplace, built on the ISO 45001 occupational health and safety management system.",
    category: "International",
  },
];

const categoryColors: Record<string, string> = {
  "Legislation": "bg-rose-100 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400",
  "Guidance": "bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400",
  "Data": "bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400",
  "International": "bg-violet-100 text-violet-700 dark:bg-violet-950/30 dark:text-violet-400",
};

export default function ResourcesUpdates() {
  return (
    <div className="space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Badge variant="outline" className="mb-4 text-xs">Resources & Updates</Badge>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="heading-resources-updates">
          Resources & Latest Updates
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
          Curated links to authoritative sources, downloadable resources, emerging regulatory developments, and important case studies shaping the psychosocial safety landscape.
        </p>
      </motion.div>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <Globe className="h-5 w-5 text-blue-600" />
          <h2 className="text-2xl font-semibold" data-testid="heading-regulator-links">Key Regulator Sites</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {regulatorLinks.map((link, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.03 * i }}
            >
              <Card className="p-5 h-full hover:shadow-sm transition-shadow" data-testid={`regulator-link-${i}`}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-sm">{link.name}</h3>
                  <Badge variant="secondary" className="text-[10px] shrink-0">{link.category}</Badge>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">{link.description}</p>
                <div className="flex flex-col gap-1.5">
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                    <ExternalLink className="h-3 w-3" />
                    Official Website
                  </a>
                  <a href={link.keyPage} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                    <FileText className="h-3 w-3" />
                    {link.keyPageTitle}
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <Download className="h-5 w-5 text-emerald-600" />
          <h2 className="text-2xl font-semibold" data-testid="heading-downloadable">Downloadable Resources</h2>
        </div>
        <div className="space-y-4">
          {downloadableResources.map((res, i) => (
            <Card key={i} className="p-5" data-testid={`download-${i}`}>
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/30 shrink-0">
                  <Download className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-sm mb-1">{res.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <span>{res.source}</span>
                        <span>·</span>
                        <span>{res.type}</span>
                        <span>·</span>
                        <span>{res.date}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{res.description}</p>
                  <a href={res.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline font-medium">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Access Resource
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <Newspaper className="h-5 w-5 text-violet-600" />
          <h2 className="text-2xl font-semibold" data-testid="heading-timeline">Regulatory Timeline</h2>
        </div>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-6">
            {regulatoryUpdates.map((update, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.05 * i }}
                className="relative pl-10"
              >
                <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-primary border-2 border-background" />
                <Card className="p-4" data-testid={`timeline-${i}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-xs font-medium text-muted-foreground">{update.date}</span>
                    <Badge className={`text-[10px] ${categoryColors[update.category] || ""}`}>
                      {update.category}
                    </Badge>
                  </div>
                  <h3 className="font-medium text-sm mb-1">{update.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{update.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <BookOpen className="h-5 w-5 text-amber-600" />
          <h2 className="text-2xl font-semibold" data-testid="heading-case-studies">Case Studies & Examples</h2>
        </div>
        <div className="space-y-4">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 * i }}
            >
              <Card className="p-6" data-testid={`case-study-${i}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="text-xs">{cs.category}</Badge>
                  <span className="text-xs text-muted-foreground">{cs.date}</span>
                </div>
                <h3 className="font-semibold mb-2">{cs.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{cs.description}</p>
                <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/30 p-4">
                  <h4 className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide mb-1">Outcome & Significance</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cs.outcome}</p>
                </div>
                <p className="text-xs text-muted-foreground/70 mt-2 italic">Source: {cs.source}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/resources/psychosocial-safety/stakeholders">
          <Button data-testid="button-next-stakeholders">
            Stakeholder Guides
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
        <Link href="/resources/psychosocial-safety/everperform-solution">
          <Button variant="outline" data-testid="button-next-solution">
            Everperform Solution
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
