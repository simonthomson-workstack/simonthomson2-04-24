"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Building2,
  ExternalLink,
  ArrowRight,
  MapPin,
  Shield,
  FileText,
  Users,
  Scale,
} from "lucide-react";
import { motion } from "framer-motion";

const regulators = [
  {
    name: "Safe Work Australia",
    acronym: "SWA",
    jurisdiction: "National (Model Laws)",
    website: "https://www.safeworkaustralia.gov.au",
    color: "border-blue-200 dark:border-blue-800/30 bg-blue-50/30 dark:bg-blue-950/10",
    role: "Develops the national model Work Health and Safety (WHS) laws, codes of practice, and guidance materials. Safe Work Australia does not enforce laws — enforcement is the responsibility of state and territory regulators — but its model framework forms the basis of harmonised WHS legislation across most Australian jurisdictions.",
    keyActions: [
      "Published the Model Code of Practice: Managing Psychosocial Hazards at Work (2022)",
      "Led the amendment to Model WHS Regulations to explicitly include psychosocial hazards (2022)",
      "Publishes Key Work Health and Safety Statistics covering psychological injury claims",
      "Maintains the Australian Workers' Compensation Statistics database",
      "Developing guidance on psychosocial risk assessment and control measures",
    ],
    keyResources: [
      { title: "Model Code of Practice: Managing Psychosocial Hazards at Work", url: "https://www.safeworkaustralia.gov.au/doc/model-code-practice-managing-psychosocial-hazards-work" },
      { title: "Key WHS Statistics Australia", url: "https://www.safeworkaustralia.gov.au/data-and-research/work-related-injuries" },
    ],
  },
  {
    name: "WorkSafe Victoria",
    acronym: "WSV",
    jurisdiction: "Victoria",
    website: "https://www.worksafe.vic.gov.au",
    color: "border-emerald-200 dark:border-emerald-800/30 bg-emerald-50/30 dark:bg-emerald-950/10",
    role: "Victoria's workplace health and safety regulator. WorkSafe Victoria has been one of the most proactive regulators in Australia on psychosocial safety, operating under the Occupational Health and Safety Act 2004 (Vic) which has long required employers to provide and maintain a working environment that is safe and without risks to health — including psychological health.",
    keyActions: [
      "Published comprehensive psychosocial hazard guidance and resources including workplace posters",
      "Conducts proactive compliance inspections focused on psychosocial hazards",
      "Issues Improvement Notices and Prohibition Notices for psychosocial risk failures",
      "Has pursued prosecutions for failure to manage bullying and psychological hazards",
      "Operates the WorkSafe Advisory Service for employer and worker queries",
      "Published the 'Exposure to common psychosocial hazards at work' poster (2025)",
    ],
    keyResources: [
      { title: "Psychosocial hazards guidance", url: "https://www.worksafe.vic.gov.au/psychosocial-hazards" },
      { title: "Common psychosocial hazards poster", url: "https://www.worksafe.vic.gov.au/resources/exposure-common-psychosocial-hazards-work-poster" },
    ],
  },
  {
    name: "Comcare",
    acronym: "Comcare",
    jurisdiction: "Commonwealth",
    website: "https://www.comcare.gov.au",
    color: "border-violet-200 dark:border-violet-800/30 bg-violet-50/30 dark:bg-violet-950/10",
    role: "Regulates workplace health and safety for Commonwealth government employees and certain licensed corporations. Comcare administers the Work Health and Safety Act 2011 (Cth) and the Safety, Rehabilitation and Compensation Act 1988. It is a critical source of data on psychological injury claims, which represent a disproportionately high share of Commonwealth workers' compensation claims.",
    keyActions: [
      "Publishes detailed statistics on psychological injury claims in the Commonwealth jurisdiction",
      "Reports that psychological injury claims represent ~10% of all claims but ~30% of total costs",
      "Leads research into early intervention and return-to-work programs for psychological injuries",
      "Provides guidance on managing psychosocial hazards under the WHS Act",
      "Conducts regulatory activities and inspections of Commonwealth workplaces",
    ],
    keyResources: [
      { title: "Psychosocial hazards at work guidance", url: "https://www.comcare.gov.au/safe-healthy-work/prevent-harm/psychosocial-hazards" },
      { title: "Psychological injury data and statistics", url: "https://www.comcare.gov.au/about/reports-and-publications" },
    ],
  },
  {
    name: "SafeWork NSW",
    acronym: "SWNSW",
    jurisdiction: "New South Wales",
    website: "https://www.safework.nsw.gov.au",
    color: "border-cyan-200 dark:border-cyan-800/30 bg-cyan-50/30 dark:bg-cyan-950/10",
    role: "NSW's primary WHS regulator, operating under the Work Health and Safety Act 2011 (NSW). SafeWork NSW has adopted the psychosocial hazard provisions from the model WHS Regulations and has been actively building compliance and enforcement capability.",
    keyActions: [
      "Adopted amended WHS Regulations with explicit psychosocial hazard provisions",
      "Developed sector-specific guidance for managing psychosocial risks",
      "Conducts proactive compliance campaigns in high-risk sectors",
      "Provides advisory services and resources for employers and workers",
    ],
    keyResources: [
      { title: "Managing psychosocial hazards at work", url: "https://www.safework.nsw.gov.au/safety-starts-here/mental-health-at-work-hub" },
    ],
  },
  {
    name: "Workplace Health and Safety Queensland",
    acronym: "WHSQ",
    jurisdiction: "Queensland",
    website: "https://www.worksafe.qld.gov.au",
    color: "border-amber-200 dark:border-amber-800/30 bg-amber-50/30 dark:bg-amber-950/10",
    role: "Queensland's WHS regulator under the Work Health and Safety Act 2011 (Qld). Queensland was the first Australian state to introduce industrial manslaughter laws (2017) and has been active in building psychosocial safety frameworks alongside its strong physical safety enforcement tradition.",
    keyActions: [
      "Adopted psychosocial hazard regulations under the model WHS framework",
      "Published the Managing psychosocial hazards at work Code of Practice",
      "Enforces industrial manslaughter provisions — the strongest penalties in Australia",
      "Runs employer awareness programs on psychosocial risk management",
    ],
    keyResources: [
      { title: "Psychosocial hazards at work", url: "https://www.worksafe.qld.gov.au/safety-and-prevention/mental-health/psychosocial-hazards" },
    ],
  },
  {
    name: "WorkSafe Western Australia",
    acronym: "WSWA",
    jurisdiction: "Western Australia",
    website: "https://www.commerce.wa.gov.au/worksafe",
    color: "border-orange-200 dark:border-orange-800/30 bg-orange-50/30 dark:bg-orange-950/10",
    role: "Western Australia's workplace safety regulator. WA operates under its own Work Health and Safety Act 2020, harmonised with the national model laws. WA has recently updated its regulations to explicitly address psychosocial hazards.",
    keyActions: [
      "Adopted the WHS Act 2020 harmonised with the national model",
      "Developing psychosocial hazard guidance and compliance tools",
      "Building inspector capability for psychosocial risk assessment",
    ],
    keyResources: [
      { title: "WorkSafe WA guidance", url: "https://www.commerce.wa.gov.au/worksafe/psychosocial-hazards-work" },
    ],
  },
];

const otherBodies = [
  {
    name: "Fair Work Commission",
    role: "Handles anti-bullying orders under the Fair Work Act 2009. Workers can apply for a stop-bullying order, creating an additional regulatory mechanism alongside WHS laws.",
    icon: Scale,
  },
  {
    name: "Australian Human Rights Commission",
    role: "Investigates complaints of discrimination and harassment including sexual harassment. The Respect@Work report (2020) led to significant law reform including positive duties on employers.",
    icon: Users,
  },
  {
    name: "State Workers' Compensation Authorities",
    role: "Each state and territory has its own workers' compensation authority (e.g., WorkCover NSW, WorkCover QLD) that manages claims for work-related psychological injuries.",
    icon: FileText,
  },
  {
    name: "Mental Health Commissions",
    role: "The National Mental Health Commission and state equivalents provide guidance on mentally healthy workplaces and publish the Blueprint for Mentally Healthy Workplaces.",
    icon: Shield,
  },
];

export default function AustralianRegulators() {
  return (
    <div className="space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Badge variant="outline" className="mb-4 text-xs">Australian Regulators</Badge>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="heading-au-regulators">
          Australian Regulatory Bodies
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
          Australia's harmonised WHS framework, combined with proactive state regulators, makes it one of the most advanced jurisdictions globally for psychosocial safety regulation. Here are the key bodies shaping employer obligations.
        </p>
      </motion.div>

      <div className="space-y-6">
        {regulators.map((reg, i) => (
          <motion.div
            key={reg.acronym}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 * i }}
          >
            <Card className={`p-6 md:p-8 ${reg.color}`} data-testid={`regulator-${reg.acronym.toLowerCase()}`}>
              <div className="flex flex-col md:flex-row md:items-start gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Building2 className="h-5 w-5 text-foreground/70" />
                    <h2 className="text-xl font-bold">{reg.name}</h2>
                    <Badge variant="secondary" className="text-xs">{reg.acronym}</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{reg.jurisdiction}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{reg.role}</p>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-medium text-sm mb-2">Key Actions & Contributions</h3>
                <ul className="space-y-1.5">
                  {reg.keyActions.map((action, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-1.5 shrink-0">•</span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={reg.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                  data-testid={`link-website-${reg.acronym.toLowerCase()}`}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Official Website
                </a>
                {reg.keyResources.map((res, k) => (
                  <a
                    key={k}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {res.title}
                  </a>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-4" data-testid="heading-other-bodies">Other Key Bodies</h2>
        <p className="text-muted-foreground mb-6 text-sm">
          Beyond the primary WHS regulators, several other government and regulatory bodies play important roles in addressing psychosocial safety:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {otherBodies.map((body, i) => (
            <Card key={i} className="p-5" data-testid={`other-body-${i}`}>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-muted shrink-0">
                  <body.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-sm mb-1">{body.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{body.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/resources/psychosocial-safety/global-landscape">
          <Button data-testid="button-next-global">
            Global Regulatory Landscape
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
        <Link href="/resources/psychosocial-safety/physical-vs-psychological">
          <Button variant="outline" data-testid="button-next-comparison">
            Physical vs Psychological Injuries
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
