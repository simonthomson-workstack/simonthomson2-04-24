"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  ArrowRight,
  User,
  UserCheck,
  Briefcase,
  Heart,
  Shield,
  Building2,
  Crown,
  CheckCircle2,
  AlertTriangle,
  Target,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

const stakeholders = [
  {
    id: "employees",
    title: "Employees",
    icon: User,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50/50 dark:bg-blue-950/20",
    border: "border-blue-200 dark:border-blue-800/30",
    tagline: "Understanding your rights and responsibilities",
    overview:
      "Every worker has a right to a psychologically safe workplace. Understanding psychosocial hazards helps you recognise risks early, communicate concerns effectively, and access support when needed.",
    keyRights: [
      "The right to a workplace free from bullying, harassment, and violence",
      "The right to raise concerns about psychosocial hazards without fear of reprisal",
      "The right to be consulted about workplace health and safety matters",
      "The right to access workers' compensation for work-related psychological injuries",
      "The right to reasonable workload, clear role expectations, and adequate support",
    ],
    actions: [
      "Learn to recognise the signs of psychosocial hazards in your workplace",
      "Report concerns to your manager, HR, or WHS representative early — don't wait for harm to occur",
      "Participate in workplace health and safety consultations and surveys",
      "Use available support services including EAPs, peer support, and health professionals",
      "Support colleagues who may be experiencing workplace stress or psychosocial harm",
      "Maintain boundaries around workload, working hours, and role expectations",
    ],
    warningSign:
      "If you're experiencing persistent stress, anxiety, sleep disruption, or changes in mood related to work, these may be signs of exposure to psychosocial hazards. Speak to your manager, HR, or a health professional.",
  },
  {
    id: "managers",
    title: "People Managers",
    icon: UserCheck,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50/50 dark:bg-emerald-950/20",
    border: "border-emerald-200 dark:border-emerald-800/30",
    tagline: "The frontline of psychosocial safety",
    overview:
      "People managers are the single most important factor in a team's psychosocial safety. Your daily interactions, management practices, and responsiveness to concerns directly shape the psychological work environment. Research consistently shows that the quality of the manager-employee relationship is the strongest predictor of workplace wellbeing.",
    keyRights: [
      "The right to training and support in managing psychosocial risks",
      "The right to clear guidance on your role in the WHS framework",
      "The right to escalate concerns that are beyond your control",
      "The right to your own psychosocial safety — managers are workers too",
    ],
    actions: [
      "Have regular, genuine check-ins with team members about workload, support, and wellbeing",
      "Ensure role clarity — make expectations explicit and manageable",
      "Actively address interpersonal conflict, bullying, or inappropriate behaviour",
      "Model healthy work practices — take breaks, manage your own boundaries, ask for help",
      "Escalate systemic issues (chronic understaffing, unrealistic deadlines) to senior management",
      "Respond promptly and empathetically when workers raise concerns",
      "Be aware of changes in behaviour, performance, or engagement that may signal distress",
      "Participate in psychosocial safety training and apply learnings consistently",
    ],
    warningSign:
      "Watch for changes in your team: increased absenteeism, withdrawal from team activities, declining performance, increased conflict, or direct expressions of distress. These are signals that psychosocial hazards may be present.",
  },
  {
    id: "senior-management",
    title: "Senior Management",
    icon: Briefcase,
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50/50 dark:bg-violet-950/20",
    border: "border-violet-200 dark:border-violet-800/30",
    tagline: "Setting the tone from the top",
    overview:
      "Senior leaders shape the organisational culture and systems that either create or prevent psychosocial hazards. Your decisions about resourcing, organisational design, change management, and performance management directly influence the psychosocial work environment at scale.",
    keyRights: [],
    actions: [
      "Champion psychosocial safety as a strategic priority — not just an HR or WHS compliance issue",
      "Ensure adequate resourcing for teams to meet their objectives without chronic overwork",
      "Mandate psychosocial risk assessment as part of all significant organisational changes",
      "Invest in manager capability development for psychosocial safety",
      "Establish clear reporting and escalation pathways for psychosocial concerns",
      "Review performance management practices to ensure they don't create unintended psychosocial hazards",
      "Commission regular psychosocial risk assessments and act on findings",
      "Ensure the organisation's response to psychosocial hazards goes beyond EAPs to address root causes",
    ],
    warningSign:
      "If your organisation is experiencing rising turnover, increasing workers' compensation claims for psychological injuries, declining engagement scores, or difficulty attracting talent, these may indicate systemic psychosocial safety failures.",
  },
  {
    id: "hr-leaders",
    title: "HR Leaders",
    icon: Heart,
    color: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-50/50 dark:bg-rose-950/20",
    border: "border-rose-200 dark:border-rose-800/30",
    tagline: "Designing systems that protect and enable",
    overview:
      "HR leaders play a dual role: designing the people systems that can either create or prevent psychosocial hazards, and advising the business on compliance obligations and best practice. Policies on performance management, grievance handling, workload allocation, and flexible work all have direct psychosocial safety implications.",
    keyRights: [],
    actions: [
      "Audit existing HR policies and practices for psychosocial hazard potential (e.g., aggressive performance management, unclear grievance processes)",
      "Build psychosocial risk assessment into HR processes — recruitment, onboarding, role design, restructuring",
      "Develop or procure psychosocial safety training for all managers and leaders",
      "Establish clear, accessible, and confidential complaint and reporting mechanisms",
      "Use people data (engagement surveys, turnover, absenteeism, claims data) to identify psychosocial risk hotspots",
      "Partner with WHS to ensure an integrated approach — psychosocial safety sits across both functions",
      "Brief the board and executive team on psychosocial safety obligations and organisational exposure",
      "Ensure return-to-work programs for psychological injuries are designed with genuine recovery in mind",
    ],
    warningSign:
      "If your grievance processes are backlogged, your engagement surveys reveal chronic issues that aren't being addressed, or your EAP utilisation is high without corresponding improvements, your psychosocial safety systems may need fundamental redesign.",
  },
  {
    id: "executives-directors",
    title: "Executives & Directors",
    icon: Crown,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50/50 dark:bg-amber-950/20",
    border: "border-amber-200 dark:border-amber-800/30",
    tagline: "Personal accountability and due diligence",
    overview:
      "Under Australian WHS legislation, officers (including company directors and senior executives) have a personal due diligence duty under Section 27 of the Model WHS Act. This means you must take reasonable steps to understand the nature and operations of the business, its hazards and risks, and ensure the organisation has appropriate resources and processes to comply with WHS obligations — including psychosocial risks.",
    keyRights: [],
    actions: [
      "Understand your personal due diligence obligations under WHS legislation (Model WHS Act s.27)",
      "Ensure psychosocial risks are on the board and executive agenda — not just physical safety",
      "Require regular reporting on psychosocial safety metrics (claims, incidents, risk assessments, controls effectiveness)",
      "Allocate adequate resources for psychosocial risk management — this includes people, systems, and training",
      "Ensure the organisation has competent WHS advice on psychosocial risks",
      "Challenge the organisation when psychosocial risk management appears inadequate",
      "Lead by example — your behaviour and decisions set the cultural tone",
      "Engage with the regulator proactively — seek guidance rather than waiting for enforcement",
    ],
    warningSign:
      "Officers can face personal fines of up to $600,000 and imprisonment for the most serious WHS offences. Ignorance of psychosocial risks is not a defence — the due diligence duty requires you to proactively seek out and understand these risks.",
  },
  {
    id: "board-members",
    title: "Board Members",
    icon: Building2,
    color: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-50/50 dark:bg-cyan-950/20",
    border: "border-cyan-200 dark:border-cyan-800/30",
    tagline: "Governance, oversight, and strategic direction",
    overview:
      "Boards have ultimate governance responsibility for the organisation's approach to psychosocial safety. This extends beyond compliance to strategic risk management. Psychosocial safety failures can result in significant financial exposure (claims, premiums, litigation), reputational damage, regulatory action, and personal liability for board members in their capacity as officers.",
    keyRights: [],
    actions: [
      "Ensure psychosocial safety is a standing item on the board's WHS or risk committee agenda",
      "Receive and scrutinise regular reports on psychosocial safety performance metrics",
      "Understand the organisation's psychosocial risk profile and the effectiveness of current controls",
      "Challenge management to move beyond reactive approaches (EAPs) to systemic prevention",
      "Ensure the organisation has appropriate insurance coverage for psychological injury claims",
      "Consider psychosocial safety risks in all major strategic decisions (restructures, acquisitions, new operating models)",
      "Seek independent assurance on the adequacy of psychosocial risk management systems",
      "Stay informed about regulatory developments and enforcement trends",
    ],
    warningSign:
      "If the board is not receiving regular, meaningful reporting on psychosocial safety — or if the only metric presented is EAP utilisation — the organisation almost certainly has gaps in its psychosocial risk management that expose it to regulatory, financial, and reputational risk.",
  },
];

export default function Stakeholders() {
  const [activeTab, setActiveTab] = useState("employees");

  return (
    <div className="space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Badge variant="outline" className="mb-4 text-xs">Stakeholder Guides</Badge>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="heading-stakeholders">
          Psychosocial Safety by Role
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
          Every person in an organisation has a role to play in psychosocial safety. These tailored guides provide specific, actionable guidance for each stakeholder group.
        </p>
      </motion.div>

      <div className="flex flex-wrap gap-2 pb-2">
        {stakeholders.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveTab(s.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border",
              activeTab === s.id
                ? `${s.bg} ${s.border} ${s.color}`
                : "bg-card border-border text-muted-foreground hover:bg-muted"
            )}
            data-testid={`tab-${s.id}`}
          >
            <s.icon className="h-4 w-4" />
            {s.title}
          </button>
        ))}
      </div>

      {stakeholders.map(
        (s) =>
          activeTab === s.id && (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <Card className={`p-6 md:p-8 ${s.bg} ${s.border}`} data-testid={`stakeholder-detail-${s.id}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg bg-background/80 ${s.color}`}>
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{s.title}</h2>
                    <p className="text-sm text-muted-foreground">{s.tagline}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">{s.overview}</p>
              </Card>

              {s.keyRights.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    Your Rights
                  </h3>
                  <div className="space-y-2">
                    {s.keyRights.map((right, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{right}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4 text-primary" />
                  Key Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {s.actions.map((action, i) => (
                    <Card key={i} className="p-4 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">{i + 1}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{action}</p>
                    </Card>
                  ))}
                </div>
              </div>

              <Card className="p-5 bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/30">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-medium text-sm mb-1">Warning Signs</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.warningSign}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/resources/psychosocial-safety/everperform-solution">
          <Button data-testid="button-next-solution">
            How Everperform Helps
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
        <Link href="/resources/psychosocial-safety/resources-updates">
          <Button variant="outline" data-testid="button-back-resources">
            Resources & Updates
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
