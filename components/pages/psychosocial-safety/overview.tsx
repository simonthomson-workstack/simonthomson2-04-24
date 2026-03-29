"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  AlertTriangle,
  TrendingUp,
  Globe,
  ArrowRight,
  CheckCircle2,
  Info,
  Scale,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";

const hazards = [
  { name: "Job demands", description: "Unreasonable workloads, time pressure, emotional demands, or insufficient tasks and monotony" },
  { name: "Fatigue", description: "Physical or mental exhaustion from sustained periods of work, shift work, or inadequate rest" },
  { name: "Low job control", description: "Lack of autonomy over how, when, or where work is done" },
  { name: "Job insecurity", description: "Lack of assurance that employment will remain stable from day to day, week to week, or year to year" },
  { name: "Poor support", description: "Insufficient practical assistance and emotional support from managers and colleagues" },
  { name: "Lack of role clarity", description: "Unclear, inconsistent, or frequently changing roles, responsibilities, or expectations" },
  { name: "Poor organisational change management", description: "Poorly communicated or managed workplace changes" },
  { name: "Inadequate reward and recognition", description: "Imbalance between workers' effort and formal or informal recognition or rewards" },
  { name: "Poor organisational justice", description: "Lack of procedural justice, informational fairness, or interpersonal fairness" },
  { name: "Traumatic events or materials", description: "Witnessing, investigating, or being exposed to traumatic events or distressing material" },
  { name: "Remote or isolated work", description: "Working alone, remotely, or in geographically isolated locations" },
  { name: "Intrusive surveillance", description: "Use of unreasonable surveillance methods or tools to monitor and collect information about workers" },
  { name: "Poor physical environment", description: "Exposure to unpleasant, poor quality, or hazardous working environments or conditions" },
  { name: "Violence and aggression", description: "Any incident where a person is abused, threatened, or assaulted in connection with their work" },
  { name: "Bullying", description: "Repeated, unreasonable behaviour directed at a worker, creating a risk to health and safety" },
  { name: "Harassment including sexual harassment", description: "Unwelcome conduct that humiliates, offends, intimidates, or creates a hostile environment" },
  { name: "Conflict or poor workplace relationships or interactions", description: "Breakdown of individual and team relationships, conflict, violence, and incivility" },
];

export default function PsychosocialOverview() {
  return (
    <div className="space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Badge variant="outline" className="mb-4 text-xs">Comprehensive Overview</Badge>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="heading-psh-overview">
          Understanding Psychosocial Hazards
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
          A complete guide to psychosocial hazards in the workplace — what they are, why they demand urgent attention, and the regulatory frameworks shaping employer obligations worldwide.
        </p>
      </motion.div>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h2 className="text-2xl font-semibold" data-testid="heading-definition">What Are Psychosocial Hazards?</h2>
        </div>
        <Card className="p-6 md:p-8 bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/30">
          <blockquote className="text-lg italic text-foreground/90 border-l-4 border-primary pl-4 mb-4">
            "A psychosocial hazard is anything in the design or management of work that increases the risk of work-related stress. Work-related stress in itself is not an injury but can cause psychological and physical injury if prolonged or severe."
          </blockquote>
          <p className="text-sm text-muted-foreground">
            — Safe Work Australia, <em>Model Code of Practice: Managing Psychosocial Hazards at Work</em> (2022)
          </p>
        </Card>
        <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Psychosocial hazards arise from the way work is designed, organised, and managed, as well as the social context of the workplace. Unlike traditional physical hazards such as falls, chemical exposure, or machinery, psychosocial hazards relate to the psychological and social dimensions of work.
          </p>
          <p>
            These hazards can cause both psychological harm (anxiety, depression, post-traumatic stress disorder) and physical harm (cardiovascular disease, musculoskeletal conditions, immune system disorders) when workers are exposed to them for prolonged periods, at high intensity, or when multiple hazards combine.
          </p>
          <p>
            The concept draws on decades of occupational health research, including the demand-control model (Karasek, 1979), the effort-reward imbalance model (Siegrist, 1996), and more recent frameworks like ISO 45003:2021, the first global standard providing guidance on managing psychosocial risks.
          </p>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <h2 className="text-2xl font-semibold" data-testid="heading-hazards-list">The 17 Psychosocial Hazards</h2>
        </div>
        <p className="text-muted-foreground mb-6">
          The <em>Managing Psychosocial Hazards at Work Code of Practice 2024</em> identifies the following 17 psychosocial hazards that employers must assess and manage:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {hazards.map((hazard, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.03 * i }}
            >
              <Card className="p-4 h-full hover:shadow-sm transition-shadow" data-testid={`hazard-card-${i}`}>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-destructive">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm mb-1">{hazard.name}</h3>
                    <p className="text-xs text-muted-foreground leading-snug">{hazard.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-4 italic">
          Source: Comcare — <em>Managing Psychosocial Hazards at Work Code of Practice 2024</em>
        </p>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-rose-600 dark:text-rose-400" />
          <h2 className="text-2xl font-semibold" data-testid="heading-why-now">Why This Matters Now</h2>
        </div>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            The urgency around psychosocial safety has reached a critical inflection point. Several converging forces make this the defining workplace safety issue of our era:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <Card className="p-6 border-rose-200 dark:border-rose-800/30 bg-rose-50/30 dark:bg-rose-950/10">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-rose-600" />
              Escalating Claims & Costs
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Work-related psychological injury claims have increased by over 30% in Australia over the past five years. The median cost of a psychological injury claim is approximately $55,000 — more than three times the cost of a physical injury claim. Total costs to the Australian economy exceed $6.5 billion annually.
            </p>
            <p className="text-xs text-muted-foreground mt-2 italic">Source: Safe Work Australia, Key WHS Statistics 2023</p>
          </Card>

          <Card className="p-6 border-amber-200 dark:border-amber-800/30 bg-amber-50/30 dark:bg-amber-950/10">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Scale className="h-4 w-4 text-amber-600" />
              Legislative Reform
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Australia amended its model Work Health and Safety (WHS) Regulations in 2022 to explicitly require duty holders to manage psychosocial risks — placing them on the same regulatory footing as physical hazards. States including NSW, Queensland, and the Commonwealth have adopted these changes.
            </p>
            <p className="text-xs text-muted-foreground mt-2 italic">Source: Safe Work Australia, Model WHS Regulations 2022</p>
          </Card>

          <Card className="p-6 border-violet-200 dark:border-violet-800/30 bg-violet-50/30 dark:bg-violet-950/10">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Globe className="h-4 w-4 text-violet-600" />
              Global Convergence
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              ISO 45003 (2021) established the first international standard for psychosocial risk management. The EU's Strategic Framework on Health and Safety 2021–2027 prioritises psychosocial risks, and jurisdictions from Canada (Bill C-65) to the UK (HSE Stress Management Standards) are strengthening requirements.
            </p>
            <p className="text-xs text-muted-foreground mt-2 italic">Source: ISO 45003:2021; EU-OSHA</p>
          </Card>

          <Card className="p-6 border-blue-200 dark:border-blue-800/30 bg-blue-50/30 dark:bg-blue-950/10">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Shield className="h-4 w-4 text-blue-600" />
              Director & Officer Liability
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Under WHS legislation, officers (including directors and senior executives) have a positive due diligence duty to ensure the organisation manages psychosocial risks. Failure can result in personal prosecution, fines up to $600,000 for individuals, and imprisonment for the most serious offences.
            </p>
            <p className="text-xs text-muted-foreground mt-2 italic">Source: Model WHS Act 2011, s.27</p>
          </Card>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <Globe className="h-5 w-5 text-violet-600 dark:text-violet-400" />
          <h2 className="text-2xl font-semibold" data-testid="heading-regulatory">The Regulatory Environment</h2>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Globe className="h-5 w-5 text-blue-600" /> Australia
            </h3>
            <div className="space-y-3 text-muted-foreground leading-relaxed text-sm">
              <p>
                Australia is a global leader in psychosocial safety regulation. The model WHS laws, administered by Safe Work Australia and enforced by state and territory regulators, now explicitly require PCBUs (Persons Conducting a Business or Undertaking) to identify psychosocial hazards, assess the associated risks, and implement control measures.
              </p>
              <div className="pl-4 border-l-2 border-primary/20 space-y-2">
                <p><strong>Safe Work Australia</strong> — Develops the model WHS framework and published the Model Code of Practice: Managing Psychosocial Hazards at Work (2022).</p>
                <p><strong>WorkSafe Victoria</strong> — Proactive enforcement under the OHS Act 2004; extensive guidance materials including the psychosocial hazards poster.</p>
                <p><strong>Comcare</strong> — Regulates Commonwealth workplaces; leading research on psychological injury claims data.</p>
                <p><strong>SafeWork NSW</strong> — Adopted psychosocial risk provisions; active compliance programs.</p>
                <p><strong>WorkSafe Queensland</strong> — Implemented the industrial manslaughter provisions and psychosocial risk code of practice.</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Globe className="h-5 w-5 text-violet-600" /> Global Developments
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { country: "United Kingdom", text: "The HSE's Management Standards approach addresses six key areas of work-related stress. While not legislation per se, employers have a duty of care under the Health & Safety at Work Act 1974 and failure to manage psychosocial risks can lead to enforcement action." },
                { country: "Canada", text: "The National Standard of Canada for Psychological Health and Safety in the Workplace (CAN/CSA-Z1003) is a voluntary standard but increasingly referenced in legislation. Bill C-65 (2018) strengthened protections against harassment and violence." },
                { country: "European Union", text: "The EU Framework Directive (89/391/EEC) implicitly covers psychosocial risks. The EU Strategic Framework 2021–2027 explicitly targets mental health and psychosocial risks. Several member states (France, Belgium, Denmark, Sweden) have specific legislation." },
                { country: "Other Markets", text: "ISO 45003:2021 is driving adoption worldwide. Japan's Stress Check Program mandates annual psychosocial assessments. South Korea and Singapore are strengthening protections. The ILO Convention 190 on violence and harassment (2019) has been ratified by over 35 countries." },
              ].map((item) => (
                <Card key={item.country} className="p-5">
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Globe className="h-4 w-4 text-muted-foreground" /> {item.country}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4" data-testid="heading-key-principles">Key Principles of Psychosocial Risk Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: "Identify hazards", desc: "Use surveys, consultations, incident data, and behavioural signals to identify psychosocial hazards present in the workplace." },
            { title: "Assess risks", desc: "Evaluate the likelihood and severity of harm, considering duration, frequency, severity, and how hazards interact." },
            { title: "Control risks", desc: "Implement measures following the hierarchy of control — eliminate, substitute, isolate, engineer, and administer." },
            { title: "Review and improve", desc: "Continuously monitor the effectiveness of controls, consult with workers, and adapt to changing circumstances." },
          ].map((principle, i) => (
            <Card key={i} className="p-5 flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="font-medium mb-1">{principle.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{principle.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/resources/psychosocial-safety/australian-regulators">
          <Button data-testid="button-next-regulators">
            Explore Australian Regulators
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
        <Link href="/resources/psychosocial-safety/global-landscape">
          <Button variant="outline" data-testid="button-next-global">
            Global Landscape
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
