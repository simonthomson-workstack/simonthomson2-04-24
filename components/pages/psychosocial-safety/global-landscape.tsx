"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Globe,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";

const regions = [
  {
    country: "United Kingdom",
    color: "border-blue-200 dark:border-blue-800/30 bg-blue-50/30 dark:bg-blue-950/10",
    overview:
      "The UK has one of the most established frameworks for managing work-related stress, centred on the Health and Safety Executive's (HSE) Management Standards approach. While the UK does not have standalone psychosocial safety legislation, employers' general duty of care under the Health and Safety at Work Act 1974 and the Management of Health and Safety at Work Regulations 1999 requires them to assess and manage all risks to health — including psychosocial risks.",
    framework: [
      "Health and Safety at Work Act 1974 — general duty to ensure health, safety, and welfare of employees",
      "Management of Health and Safety at Work Regulations 1999 — requires risk assessment of all workplace hazards",
      "HSE Management Standards — six key areas: Demands, Control, Support, Relationships, Role, Change",
      "Equality Act 2010 — protections against harassment and discrimination",
      "The HSE Stress Indicator Tool — validated questionnaire for assessing psychosocial risks",
    ],
    stats: "Work-related stress, anxiety, and depression account for 50% of all work-related ill health in the UK, with 17.1 million working days lost annually (HSE, 2022/23).",
    resources: [
      { title: "HSE Stress Management Standards", url: "https://www.hse.gov.uk/stress/standards/" },
      { title: "HSE Stress Indicator Tool", url: "https://www.hse.gov.uk/stress/standards/downloads.htm" },
    ],
  },
  {
    country: "Canada",
    color: "border-rose-200 dark:border-rose-800/30 bg-rose-50/30 dark:bg-rose-950/10",
    overview:
      "Canada was an early global leader with the publication of the National Standard of Canada for Psychological Health and Safety in the Workplace (CAN/CSA-Z1003-13/BNQ 9700-803/2013). While adoption of the standard is voluntary, it has been highly influential in shaping employer practices and is increasingly referenced in legislation and case law. Federal legislation was strengthened through Bill C-65 (2018), which amended the Canada Labour Code to create a comprehensive framework for preventing harassment and violence.",
    framework: [
      "CAN/CSA-Z1003 — National Standard for Psychological Health and Safety in the Workplace (2013)",
      "Canada Labour Code Part II — general duty to protect health and safety",
      "Bill C-65 (2018) — comprehensive framework for harassment and violence prevention in federal workplaces",
      "Provincial OHS legislation — each province has its own act (e.g., Ontario's OHSA, BC's Workers Compensation Act)",
      "Guarding Minds at Work — evidence-based psychosocial assessment tool developed by the Mental Health Commission of Canada",
    ],
    stats: "Mental health claims account for approximately 30% of short-term and long-term disability claims in Canada, costing the economy an estimated $50 billion per year (Mental Health Commission of Canada).",
    resources: [
      { title: "CSA Z1003 Standard", url: "https://www.csagroup.org/store/product/CAN%25100CSA-Z1003-13%25100BNQ%209700-803%25100/" },
      { title: "Guarding Minds at Work", url: "https://www.guardingmindsatwork.ca/" },
    ],
  },
  {
    country: "European Union",
    color: "border-violet-200 dark:border-violet-800/30 bg-violet-50/30 dark:bg-violet-950/10",
    overview:
      "The EU takes a framework directive approach, with the Council Directive 89/391/EEC requiring member states to ensure employer risk assessments cover all aspects of occupational health — implicitly including psychosocial factors. The EU Strategic Framework on Health and Safety at Work 2021–2027 explicitly prioritises psychosocial risks and mental health. Several member states have gone further with specific legislation.",
    framework: [
      "EU Framework Directive 89/391/EEC — general duty to assess and prevent workplace risks",
      "EU Strategic Framework on OSH 2021–2027 — explicit focus on psychosocial risks and mental health",
      "European Framework Agreement on Work-Related Stress (2004) — voluntary social partner agreement",
      "European Framework Agreement on Harassment and Violence at Work (2007)",
      "Member state-specific laws: France (burnout/moral harassment), Belgium (psychosocial risks law 2014), Sweden (organisational and social work environment provisions AFS 2015:4), Denmark (psychosocial working environment regulations)",
    ],
    stats: "EU-OSHA reports that psychosocial risks affect more than 40% of European workers. The estimated cost of work-related depression in the EU is €617 billion annually, including €272 billion in lost productivity.",
    resources: [
      { title: "EU-OSHA Psychosocial Risks", url: "https://osha.europa.eu/en/themes/psychosocial-risks-and-stress" },
      { title: "EU Strategic Framework on OSH 2021-2027", url: "https://ec.europa.eu/social/main.jsp?catId=151" },
    ],
  },
  {
    country: "Japan",
    color: "border-amber-200 dark:border-amber-800/30 bg-amber-50/30 dark:bg-amber-950/10",
    overview:
      "Japan has one of the most advanced mandatory psychosocial risk frameworks in Asia. The Stress Check Program, mandated since 2015 under the Industrial Safety and Health Act, requires employers with 50 or more workers to conduct annual stress checks. Japan's framework was driven by the phenomenon of 'karoshi' (death from overwork) and 'karojisatsu' (suicide from overwork), which led to the Karoshi Prevention Act (2014).",
    framework: [
      "Industrial Safety and Health Act — amended to require annual stress checks (2015)",
      "Karoshi Prevention Act (2014) — government duty to prevent death from overwork",
      "Annual Stress Check Program — mandatory psychosocial assessment for workplaces with 50+ employees",
      "Guidelines for the Promotion of Mental Health Care of Workers",
    ],
    stats: "Japan's Ministry of Health, Labour and Welfare recorded 2,968 compensation claims for mental health disorders in 2022, with 710 approved — a record high.",
    resources: [
      { title: "MHLW Stress Check Program", url: "https://www.mhlw.go.jp/english/" },
    ],
  },
  {
    country: "Asia-Pacific Emerging Markets",
    color: "border-teal-200 dark:border-teal-800/30 bg-teal-50/30 dark:bg-teal-950/10",
    overview:
      "Several Asia-Pacific jurisdictions are rapidly developing psychosocial safety frameworks. Singapore's Workplace Safety and Health Act is expanding to cover mental health. South Korea strengthened its Industrial Safety and Health Act (2021) to include workplace bullying and psychosocial hazards. New Zealand amended its Health and Safety at Work Act to explicitly cover mental health and psychosocial hazards, aligned closely with Australia's approach.",
    framework: [
      "Singapore — Workplace Safety and Health Act, Total Workplace Safety and Health framework",
      "South Korea — Industrial Safety and Health Act (amended 2021), Workplace Bullying Prevention Act (2019)",
      "New Zealand — Health and Safety at Work Act 2015, WorkSafe NZ psychosocial guidance",
      "ILO Convention 190 — Violence and Harassment Convention (2019), ratified by 35+ countries",
    ],
    stats: "The ILO estimates that poor mental health costs the global economy US$1 trillion per year in lost productivity.",
    resources: [
      { title: "ILO Convention 190", url: "https://www.ilo.org/dyn/normlex/en/f?p=NORMLEXPUB:12100:0::NO::P12100_ILO_CODE:C190" },
    ],
  },
];

const globalStandards = [
  {
    name: "ISO 45003:2021",
    description: "The first global standard providing guidelines for managing psychosocial risks within an occupational health and safety management system. Based on ISO 45001, it provides a systematic approach to identifying, assessing, and controlling psychosocial hazards.",
    significance: "Provides a universal framework that enables organisations to benchmark their practices regardless of jurisdiction.",
    url: "https://www.iso.org/standard/64283.html",
  },
  {
    name: "ISO 45001:2018",
    description: "The international standard for occupational health and safety management systems. While primarily focused on physical safety, it provides the management system framework upon which ISO 45003 is built.",
    significance: "Organisations certified to ISO 45001 are increasingly expected to address psychosocial risks.",
    url: "https://www.iso.org/standard/63787.html",
  },
  {
    name: "ILO Convention 190",
    description: "The first international treaty to recognise the right of everyone to a world of work free from violence and harassment, including gender-based violence and harassment.",
    significance: "Sets a global floor for protections and is driving legislative reform in ratifying countries.",
    url: "https://www.ilo.org/dyn/normlex/en/f?p=NORMLEXPUB:12100:0::NO::P12100_ILO_CODE:C190",
  },
];

export default function GlobalLandscape() {
  return (
    <div className="space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Badge variant="outline" className="mb-4 text-xs">Global Landscape</Badge>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="heading-global">
          Global Regulatory Landscape
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
          Psychosocial safety is a global movement. From the UK's established stress management standards to emerging frameworks in Asia-Pacific, organisations worldwide face growing expectations to manage psychological risks at work.
        </p>
      </motion.div>

      <Card className="p-6 bg-gradient-to-br from-violet-50/50 to-blue-50/50 dark:from-violet-950/20 dark:to-blue-950/20 border-violet-200 dark:border-violet-800/30">
        <div className="flex items-start gap-3">
          <TrendingUp className="h-5 w-5 text-violet-600 mt-0.5 shrink-0" />
          <div>
            <h3 className="font-semibold mb-1">The Global Trend</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every major developed economy is either strengthening existing psychosocial safety requirements or introducing new ones. For multinational organisations, this means compliance is not just a local issue — it requires a globally consistent approach to psychosocial risk management.
            </p>
          </div>
        </div>
      </Card>

      <section>
        <h2 className="text-2xl font-semibold mb-6" data-testid="heading-international-standards">International Standards</h2>
        <div className="space-y-4">
          {globalStandards.map((standard, i) => (
            <Card key={i} className="p-5" data-testid={`standard-${i}`}>
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  <Globe className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{standard.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">{standard.description}</p>
                  <div className="flex items-start gap-2 mb-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                    <p className="text-sm text-emerald-700 dark:text-emerald-400">{standard.significance}</p>
                  </div>
                  <a href={standard.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
                    <ExternalLink className="h-3.5 w-3.5" />
                    View Standard
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6" data-testid="heading-by-region">By Region</h2>
        <div className="space-y-6">
          {regions.map((region, i) => (
            <motion.div
              key={region.country}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
            >
              <Card className={`p-6 md:p-8 ${region.color}`} data-testid={`region-${region.country.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="flex items-center gap-3 mb-3">
                  <Globe className="h-5 w-5 text-muted-foreground" />
                  <h3 className="text-xl font-bold">{region.country}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{region.overview}</p>

                <div className="mb-4">
                  <h4 className="font-medium text-sm mb-2">Legal & Regulatory Framework</h4>
                  <ul className="space-y-1.5">
                    {region.framework.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary mt-1 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Card className="p-4 bg-background/60 mb-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                    <p className="text-sm text-muted-foreground">{region.stats}</p>
                  </div>
                </Card>

                <div className="flex flex-wrap gap-3">
                  {region.resources.map((res, k) => (
                    <a key={k} href={res.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
                      <ExternalLink className="h-3.5 w-3.5" />
                      {res.title}
                    </a>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/resources/psychosocial-safety/physical-vs-psychological">
          <Button data-testid="button-next-comparison">
            Physical vs Psychological Injuries
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
        <Link href="/resources/psychosocial-safety/australian-regulators">
          <Button variant="outline" data-testid="button-back-au">
            Australian Regulators
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
