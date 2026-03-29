"use client";

import Link from "next/link";
import { useState, useMemo, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Shield,
  Users,
  TrendingUp,
  Clock,
  DollarSign,
  Heart,
  Building2,
  Briefcase,
  ChevronRight,
  CircleDot,
  Target,
  Scale,
  UserCheck,
  Info,
  Mail,
  Phone,
  Loader2,
  Download,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TOTAL_STEPS = 7;

const roles = [
  { id: "executive", label: "Executive or Partner", icon: Briefcase, description: "C-suite, managing partner, or equivalent" },
  { id: "director", label: "Director, Board Member or Owner", icon: Building2, description: "Non-executive director, board member, or business owner" },
  { id: "hr", label: "HR Leader", icon: Users, description: "CHRO, Head of People, HR Director, or HR Manager" },
  { id: "manager", label: "Senior Manager or Manager", icon: UserCheck, description: "People leader with direct reports" },
  { id: "employee", label: "Employee", icon: Users, description: "Individual contributor without direct reports" },
];

const industries = [
  "Accounting & Finance",
  "Architecture & Design",
  "Construction & Trades",
  "Consulting & Professional Services",
  "Education & Training",
  "Engineering",
  "Government & Public Sector",
  "Healthcare & Allied Health",
  "Hospitality & Tourism",
  "Information Technology",
  "Legal",
  "Manufacturing",
  "Media & Communications",
  "Mining & Resources",
  "Not-for-Profit",
  "Retail",
  "Social & Community Services",
  "Transport & Logistics",
  "Other",
];

const orgSizes = [
  { id: "micro", label: "1–19 employees", riskMultiplier: 0.85 },
  { id: "small", label: "20–99 employees", riskMultiplier: 1.0 },
  { id: "medium", label: "100–499 employees", riskMultiplier: 1.1 },
  { id: "large", label: "500–1,999 employees", riskMultiplier: 1.2 },
  { id: "enterprise", label: "2,000+ employees", riskMultiplier: 1.3 },
];

const initiativeOptions = [
  { id: "none", label: "None — we haven't done anything specific", score: 0 },
  { id: "awareness", label: "Basic awareness — we've talked about it but no formal action", score: 1 },
  { id: "policy", label: "We have a policy but haven't implemented assessments", score: 2 },
  { id: "survey_old", label: "We ran a survey more than 12 months ago", score: 2 },
  { id: "survey_recent", label: "We ran a survey within the last 12 months", score: 3 },
  { id: "ongoing", label: "We have an ongoing program with regular check-ins", score: 4 },
  { id: "comprehensive", label: "We have a comprehensive program with continuous monitoring", score: 5 },
];

const claimOptions = [
  { id: "many", label: "Many (5+)", score: 0, riskLevel: "critical" },
  { id: "several", label: "Several (3–4)", score: 1, riskLevel: "high" },
  { id: "few", label: "A few (1–2)", score: 2, riskLevel: "moderate" },
  { id: "none_aware", label: "None that I'm aware of", score: 3, riskLevel: "low" },
  { id: "unsure", label: "I'm not sure", score: 1, riskLevel: "unknown" },
];

const concernOptions = [
  { id: "very", label: "Very concerned — it keeps me up at night", score: 0 },
  { id: "quite", label: "Quite concerned — I think about it regularly", score: 1 },
  { id: "somewhat", label: "Somewhat concerned — it's on my radar", score: 2 },
  { id: "slightly", label: "Slightly concerned — I know it exists but haven't focused on it", score: 3 },
  { id: "not", label: "Not concerned — I don't think it applies to us", score: 4 },
];

const awarenessQuestions = [
  { id: "hazards", question: "Can you name the 17 psychosocial hazards your organisation must manage?", yesScore: 1, noScore: 0 },
  { id: "obligations", question: "Do you understand your personal legal obligations under WHS law for psychosocial safety?", yesScore: 1, noScore: 0 },
  { id: "reporting", question: "Does your organisation have a clear process for reporting psychosocial risks?", yesScore: 1, noScore: 0 },
  { id: "training", question: "Have your managers received training on identifying psychosocial hazards?", yesScore: 1, noScore: 0 },
  { id: "controls", question: "Are control measures in place and regularly reviewed for psychosocial risks?", yesScore: 1, noScore: 0 },
];

interface IndustryRiskProfile {
  claimsPerHundred: number;
  avgClaimCost: number;
  avgDuration: string;
  highRiskHazards: string[];
}

const industryRiskProfiles: Record<string, IndustryRiskProfile> = {
  "Healthcare & Allied Health": { claimsPerHundred: 8.2, avgClaimCost: 58000, avgDuration: "9–18 months", highRiskHazards: ["Traumatic events", "High job demands", "Fatigue", "Bullying & harassment"] },
  "Education & Training": { claimsPerHundred: 6.1, avgClaimCost: 52000, avgDuration: "8–14 months", highRiskHazards: ["High job demands", "Poor support", "Workplace violence", "Fatigue"] },
  "Social & Community Services": { claimsPerHundred: 7.8, avgClaimCost: 55000, avgDuration: "10–18 months", highRiskHazards: ["Traumatic events", "High demands", "Poor support", "Fatigue"] },
  "Government & Public Sector": { claimsPerHundred: 5.4, avgClaimCost: 62000, avgDuration: "12–24 months", highRiskHazards: ["Bullying & harassment", "Poor change management", "Low job control", "Organisational justice"] },
  "Construction & Trades": { claimsPerHundred: 4.2, avgClaimCost: 48000, avgDuration: "6–12 months", highRiskHazards: ["Fatigue", "Remote/isolated work", "High demands", "Harmful environment"] },
  "Mining & Resources": { claimsPerHundred: 5.1, avgClaimCost: 65000, avgDuration: "8–16 months", highRiskHazards: ["Remote/isolated work", "Fatigue", "High demands", "Intrusive surveillance"] },
  "Legal": { claimsPerHundred: 5.8, avgClaimCost: 58000, avgDuration: "8–16 months", highRiskHazards: ["High job demands", "Fatigue", "Poor work-life balance", "Bullying"] },
  "Accounting & Finance": { claimsPerHundred: 4.5, avgClaimCost: 51000, avgDuration: "7–14 months", highRiskHazards: ["High job demands", "Fatigue", "Poor work-life balance", "Job insecurity"] },
  "Information Technology": { claimsPerHundred: 4.8, avgClaimCost: 54000, avgDuration: "6–12 months", highRiskHazards: ["High demands", "Remote/isolated work", "Poor work-life balance", "Intrusive surveillance"] },
  "Hospitality & Tourism": { claimsPerHundred: 5.5, avgClaimCost: 42000, avgDuration: "6–10 months", highRiskHazards: ["High demands", "Low job control", "Bullying & harassment", "Job insecurity"] },
  "Retail": { claimsPerHundred: 5.0, avgClaimCost: 40000, avgDuration: "5–10 months", highRiskHazards: ["Workplace violence", "Low job control", "Job insecurity", "Poor support"] },
  "Transport & Logistics": { claimsPerHundred: 5.3, avgClaimCost: 50000, avgDuration: "7–14 months", highRiskHazards: ["Fatigue", "Remote/isolated work", "High demands", "Intrusive surveillance"] },
  "Manufacturing": { claimsPerHundred: 4.6, avgClaimCost: 47000, avgDuration: "6–12 months", highRiskHazards: ["Fatigue", "High demands", "Harmful environment", "Low job control"] },
  "Not-for-Profit": { claimsPerHundred: 6.0, avgClaimCost: 49000, avgDuration: "8–14 months", highRiskHazards: ["High demands", "Low recognition", "Fatigue", "Poor support"] },
  "Media & Communications": { claimsPerHundred: 4.9, avgClaimCost: 52000, avgDuration: "7–13 months", highRiskHazards: ["High demands", "Poor work-life balance", "Traumatic content", "Job insecurity"] },
  "Consulting & Professional Services": { claimsPerHundred: 4.7, avgClaimCost: 55000, avgDuration: "7–14 months", highRiskHazards: ["High demands", "Fatigue", "Poor work-life balance", "Low recognition"] },
  "Architecture & Design": { claimsPerHundred: 4.3, avgClaimCost: 50000, avgDuration: "6–12 months", highRiskHazards: ["High demands", "Poor work-life balance", "Low recognition", "Change management"] },
  "Engineering": { claimsPerHundred: 4.4, avgClaimCost: 52000, avgDuration: "7–13 months", highRiskHazards: ["High demands", "Remote work", "Fatigue", "Change management"] },
  "Other": { claimsPerHundred: 5.0, avgClaimCost: 52000, avgDuration: "7–14 months", highRiskHazards: ["High demands", "Poor support", "Fatigue", "Low recognition"] },
};

const roleRisks: Record<string, { title: string; risks: string[]; mitigations: string[] }> = {
  executive: {
    title: "Personal Risk as an Executive / Partner",
    risks: [
      "Under WHS law, officers have a positive duty to exercise due diligence in ensuring the business complies with its obligations — including psychosocial safety",
      "Personal liability can include fines up to $600,000+ and potential imprisonment for Category 1 offences (reckless conduct)",
      "Directors' and officers' insurance may not cover WHS breaches arising from wilful neglect or failure to implement known controls",
      "Reputational damage from a publicised enforcement action or prosecution can be career-defining",
    ],
    mitigations: [
      "Ensure you can demonstrate personal due diligence — that you have actively informed yourself about psychosocial risks and taken reasonable steps",
      "Implement a continuous monitoring system so you can evidence ongoing identification and control of hazards",
      "Ensure board-level reporting on psychosocial risk is regular, data-driven, and actionable — not an annual compliance checkbox",
      "Document your decision-making process when allocating resources to psychosocial safety initiatives",
    ],
  },
  director: {
    title: "Personal Risk as a Director / Board Member / Owner",
    risks: [
      "Directors and board members carry personal officer duties under WHS legislation — ignorance is not a defence",
      "Personal fines for WHS officer duty breaches can exceed $600,000 per offence",
      "Failure to exercise due diligence includes failure to keep informed about psychosocial hazards and the resources to manage them",
      "Business owners of smaller organisations often carry the highest personal exposure because they are both officer and employer",
    ],
    mitigations: [
      "Request regular psychosocial safety reports at board level — make it a standing agenda item",
      "Ensure the organisation has adequate resources allocated to psychosocial risk management",
      "Verify that identification and control measures are continuous, not episodic surveys",
      "Maintain records of your active engagement with psychosocial safety governance",
    ],
  },
  hr: {
    title: "Personal Risk as an HR Leader",
    risks: [
      "HR leaders are often the first point of accountability when psychosocial harm claims arise",
      "Failure to implement adequate systems for identifying and managing psychosocial hazards exposes the organisation and potentially you personally",
      "If you are aware of psychosocial risks and do not act, this can be used as evidence of organisational failure to control known hazards",
      "The gap between knowing about psychosocial safety obligations and actually implementing effective controls is where most organisations fail — and HR bears the burden",
    ],
    mitigations: [
      "Move beyond annual surveys to continuous monitoring so you can demonstrate ongoing due diligence",
      "Ensure managers are equipped with real-time signals and the capability to act on individual needs",
      "Build a documented system of hazard identification, risk assessment, and control that satisfies regulatory expectations",
      "Champion transparent listening over anonymous surveys — regulators want to see that you can act on what you know",
    ],
  },
  manager: {
    title: "Personal Risk as a Manager",
    risks: [
      "Managers are on the front line of psychosocial safety — you interact daily with the people most likely to be affected",
      "If a team member experiences psychosocial harm and you were aware of warning signs but did not act, this creates significant organisational and personal exposure",
      "Anonymous survey results mean you know there is a problem but cannot identify or help the specific individual — this is an impossible position",
      "The stress of managing people without adequate tools or visibility itself contributes to your own psychosocial risk as a manager",
    ],
    mitigations: [
      "Advocate for tools that give you visibility of individual team member needs — not anonymous aggregates",
      "Document your conversations and actions when you identify or respond to psychosocial concerns",
      "Seek training on identifying psychosocial hazards and having supportive conversations",
      "If you lack the tools or authority to address risks you can see, escalate in writing — protecting both your team and yourself",
    ],
  },
  employee: {
    title: "Your Rights and Risks as an Employee",
    risks: [
      "Employees have the right to a psychologically safe workplace under WHS law — this is not optional for your employer",
      "Psychosocial injuries are real injuries — they can be as debilitating as physical injuries and are often longer-lasting",
      "If you are experiencing psychosocial harm, early intervention significantly improves outcomes — delays make recovery harder",
      "Many employees do not report psychosocial risks because they fear retaliation or believe nothing will change — but silence enables the harm to continue",
    ],
    mitigations: [
      "Understand your rights — your employer has a legal duty to identify and control psychosocial hazards",
      "Report concerns through available channels — written reports create a record that supports action",
      "If your workplace offers transparent wellbeing monitoring, engage with it — it exists to connect you with support",
      "Seek external support through EAP, your GP, or Beyond Blue (1300 22 4636) if you are experiencing harm now",
    ],
  },
};

function getComplianceScore(answers: Answers): number {
  let score = 0;
  const maxScore = 15;

  const initiative = initiativeOptions.find((o) => o.id === answers.initiative);
  if (initiative) score += initiative.score;

  const claims = claimOptions.find((o) => o.id === answers.claims);
  if (claims) score += claims.score;

  const concern = concernOptions.find((o) => o.id === answers.concern);
  if (concern) score += Math.max(0, 4 - concern.score);

  const awarenessScore = Object.values(answers.awareness).filter(Boolean).length;
  score += awarenessScore;

  return Math.round((score / maxScore) * 100);
}

function getRiskLevel(score: number): { level: string; color: string; bgColor: string } {
  if (score >= 80) return { level: "Strong", color: "text-green-600 dark:text-green-400", bgColor: "bg-green-100 dark:bg-green-900/30" };
  if (score >= 60) return { level: "Moderate", color: "text-amber-600 dark:text-amber-400", bgColor: "bg-amber-100 dark:bg-amber-900/30" };
  if (score >= 40) return { level: "Developing", color: "text-orange-600 dark:text-orange-400", bgColor: "bg-orange-100 dark:bg-orange-900/30" };
  return { level: "Critical Gaps", color: "text-red-600 dark:text-red-400", bgColor: "bg-red-100 dark:bg-red-900/30" };
}

interface Answers {
  role: string;
  industry: string;
  orgSize: string;
  initiative: string;
  claims: string;
  concern: string;
  awareness: Record<string, boolean>;
}

const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
};

interface ReportFormData {
  email: string;
  firstName: string;
  lastName: string;
  newsletter: boolean;
  contactMe: boolean;
  contactMethod: "email" | "phone";
  contactDetail: string;
}

export default function SelfAssessment() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Answers>({
    role: "",
    industry: "",
    orgSize: "",
    initiative: "",
    claims: "",
    concern: "",
    awareness: {},
  });
  const [reportForm, setReportForm] = useState<ReportFormData>({
    email: "",
    firstName: "",
    lastName: "",
    newsletter: false,
    contactMe: false,
    contactMethod: "email",
    contactDetail: "",
  });
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [reportError, setReportError] = useState("");

  const canProceed = useMemo(() => {
    switch (step) {
      case 0: return true;
      case 1: return answers.role !== "" && answers.industry !== "" && answers.orgSize !== "";
      case 2: return answers.initiative !== "";
      case 3: return answers.claims !== "";
      case 4: return answers.concern !== "";
      case 5: return Object.keys(answers.awareness).length === awarenessQuestions.length;
      case 6: return true;
      default: return false;
    }
  }, [step, answers, reportForm]);

  function next() {
    if (canProceed && step < TOTAL_STEPS) {
      setDirection(1);
      setStep((s) => s + 1);
    }
  }
  function prev() {
    if (step > 0) {
      setDirection(-1);
      setStep((s) => s - 1);
    }
  }

  const complianceScore = useMemo(() => getComplianceScore(answers), [answers]);
  const riskLevel = useMemo(() => getRiskLevel(complianceScore), [complianceScore]);
  const industryProfile = useMemo(
    () => industryRiskProfiles[answers.industry] || industryRiskProfiles["Other"],
    [answers.industry]
  );
  const sizeMultiplier = useMemo(
    () => orgSizes.find((s) => s.id === answers.orgSize)?.riskMultiplier || 1,
    [answers.orgSize]
  );
  const adjustedClaimsPerHundred = useMemo(
    () => Math.round(industryProfile.claimsPerHundred * sizeMultiplier * 10) / 10,
    [industryProfile, sizeMultiplier]
  );

  const personalRisk = useMemo(() => roleRisks[answers.role] || roleRisks.employee, [answers.role]);

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="mb-3">
          <Link
            href="/resources/psychosocial-safety/assessment"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
            data-testid="link-back-assessment"
          >
            <ArrowLeft className="mr-1 h-3 w-3" /> Back to Assessment Tools
          </Link>
        </div>
        <div className="mb-4">
          <span className="inline-flex items-center gap-1.5 bg-emerald-500 text-white text-[12px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm">
            <Shield className="h-4 w-4" /> Free Self-Assessment
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-2">
          Psychosocial Safety Compliance Readiness
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Understand where your organisation stands, identify your gaps, and get personalised
          recommendations — tailored to your role, industry, and current situation.
        </p>
      </motion.div>

      {step < TOTAL_STEPS && (
        <div className="flex items-center gap-2 mb-2">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i < step ? "bg-emerald-500" : i === step ? "bg-emerald-500/60" : "bg-muted"
              }`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-2">
            {step === 0 ? "Start" : `${step} of ${TOTAL_STEPS - 1}`}
          </span>
        </div>
      )}

      <div className="min-h-[500px] relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {step === 0 && <StepIntro onStart={next} />}
            {step === 1 && (
              <StepProfile answers={answers} setAnswers={setAnswers} />
            )}
            {step === 2 && (
              <StepInitiatives answers={answers} setAnswers={setAnswers} />
            )}
            {step === 3 && (
              <StepClaims answers={answers} setAnswers={setAnswers} />
            )}
            {step === 4 && (
              <StepConcern answers={answers} setAnswers={setAnswers} />
            )}
            {step === 5 && (
              <StepAwareness answers={answers} setAnswers={setAnswers} />
            )}
            {step === 6 && (
              <StepResults
                answers={answers}
                complianceScore={complianceScore}
                riskLevel={riskLevel}
                industryProfile={industryProfile}
                adjustedClaimsPerHundred={adjustedClaimsPerHundred}
                personalRisk={personalRisk}
                reportForm={reportForm}
                setReportForm={setReportForm}
                reportSubmitting={reportSubmitting}
                reportSubmitted={reportSubmitted}
                reportError={reportError}
                onSendReport={async () => {
                  setReportSubmitting(true);
                  setReportError("");
                  try {
                    const res = await fetch("/api/self-assessment-report", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        reportForm,
                        answers,
                        complianceScore,
                        riskLevel: riskLevel.level,
                        industryProfile,
                        adjustedClaimsPerHundred,
                        personalRisk,
                        recommendations: getRecommendations(answers, complianceScore),
                      }),
                    });
                    if (!res.ok) {
                      const data = await res.json().catch(() => ({}));
                      throw new Error(data.error || "Failed to send report");
                    }
                    setReportSubmitted(true);
                  } catch (err: any) {
                    setReportError(err.message || "Something went wrong. Please try again.");
                  } finally {
                    setReportSubmitting(false);
                  }
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {step > 0 && step < TOTAL_STEPS && step !== 6 && (
        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="ghost" onClick={prev} data-testid="button-prev-step">
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous
          </Button>
          {step < 5 ? (
            <Button
              onClick={next}
              disabled={!canProceed}
              className="bg-emerald-500 hover:bg-emerald-600"
              data-testid="button-next-step"
            >
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : step === 5 ? (
            <Button
              onClick={next}
              disabled={!canProceed}
              className="bg-emerald-500 hover:bg-emerald-600"
              data-testid="button-view-results"
            >
              View My Results <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : null}
        </div>
      )}
    </div>
  );
}

function StepIntro({ onStart }: { onStart: () => void }) {
  return (
    <Card className="p-8 text-center max-w-2xl mx-auto">
      <div className="rounded-full bg-[#6B8DD6]/10 p-4 w-fit mx-auto mb-6">
        <Shield className="h-10 w-10 text-[#6B8DD6]" />
      </div>
      <h2 className="text-2xl font-bold mb-4">How Ready Is Your Organisation?</h2>
      <p className="text-muted-foreground mb-6">
        This 5-minute self-assessment will help you understand your current psychosocial
        safety compliance readiness. You&apos;ll receive personalised insights based on your
        role, industry, and current situation — including the likely risks, costs, and
        impacts specific to your organisation.
      </p>
      <div className="grid grid-cols-3 gap-4 mb-8 text-center">
        <div>
          <div className="text-2xl font-bold text-[#6B8DD6]">5 min</div>
          <div className="text-xs text-muted-foreground">To complete</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-[#6B8DD6]">Free</div>
          <div className="text-xs text-muted-foreground">No cost or sign-up</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-[#6B8DD6]">Private</div>
          <div className="text-xs text-muted-foreground">Results stay with you</div>
        </div>
      </div>
      <Button
        onClick={onStart}
        size="lg"
        className="bg-emerald-500 hover:bg-emerald-600"
        data-testid="button-start-assessment"
      >
        Start Your Assessment <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </Card>
  );
}

function StepProfile({
  answers,
  setAnswers,
}: {
  answers: Answers;
  setAnswers: React.Dispatch<React.SetStateAction<Answers>>;
}) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold mb-1">About You & Your Organisation</h2>
        <p className="text-sm text-muted-foreground">This helps us tailor your results and recommendations.</p>
      </div>

      <div>
        <h3 className="font-semibold mb-3">What is your role?</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setAnswers((a) => ({ ...a, role: role.id }))}
              className={`flex items-start gap-3 rounded-lg border p-4 text-left transition-all ${
                answers.role === role.id
                  ? "border-[#6B8DD6] bg-[#6B8DD6]/5 ring-1 ring-[#6B8DD6]"
                  : "hover:border-muted-foreground/30"
              }`}
              data-testid={`button-role-${role.id}`}
            >
              <role.icon className={`h-5 w-5 mt-0.5 shrink-0 ${answers.role === role.id ? "text-[#6B8DD6]" : "text-muted-foreground"}`} />
              <div>
                <div className="font-medium text-sm">{role.label}</div>
                <div className="text-xs text-muted-foreground">{role.description}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">What industry are you in?</h3>
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setAnswers((a) => ({ ...a, industry: ind }))}
              className={`rounded-lg border px-3 py-2 text-sm text-left transition-all ${
                answers.industry === ind
                  ? "border-[#6B8DD6] bg-[#6B8DD6]/5 ring-1 ring-[#6B8DD6] font-medium"
                  : "hover:border-muted-foreground/30"
              }`}
              data-testid={`button-industry-${ind.toLowerCase().replace(/[^a-z]/g, "-")}`}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Organisation size</h3>
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {orgSizes.map((size) => (
            <button
              key={size.id}
              onClick={() => setAnswers((a) => ({ ...a, orgSize: size.id }))}
              className={`rounded-lg border px-3 py-2 text-sm text-center transition-all ${
                answers.orgSize === size.id
                  ? "border-[#6B8DD6] bg-[#6B8DD6]/5 ring-1 ring-[#6B8DD6] font-medium"
                  : "hover:border-muted-foreground/30"
              }`}
              data-testid={`button-size-${size.id}`}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepInitiatives({
  answers,
  setAnswers,
}: {
  answers: Answers;
  setAnswers: React.Dispatch<React.SetStateAction<Answers>>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Current Psychosocial Safety Initiatives</h2>
        <p className="text-sm text-muted-foreground">
          What best describes your organisation&apos;s current approach to psychosocial safety?
        </p>
      </div>
      <div className="space-y-3 max-w-2xl">
        {initiativeOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setAnswers((a) => ({ ...a, initiative: opt.id }))}
            className={`w-full flex items-center gap-3 rounded-lg border p-4 text-left transition-all ${
              answers.initiative === opt.id
                ? "border-[#6B8DD6] bg-[#6B8DD6]/5 ring-1 ring-[#6B8DD6]"
                : "hover:border-muted-foreground/30"
            }`}
            data-testid={`button-initiative-${opt.id}`}
          >
            <CircleDot className={`h-4 w-4 shrink-0 ${answers.initiative === opt.id ? "text-[#6B8DD6]" : "text-muted-foreground"}`} />
            <span className="text-sm">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepClaims({
  answers,
  setAnswers,
}: {
  answers: Answers;
  setAnswers: React.Dispatch<React.SetStateAction<Answers>>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Departures & Claims</h2>
        <p className="text-sm text-muted-foreground">
          Are you aware of any departures, workers&apos; compensation claims, or complaints related
          to psychosocial issues at your organisation?
        </p>
      </div>
      <div className="space-y-3 max-w-2xl">
        {claimOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setAnswers((a) => ({ ...a, claims: opt.id }))}
            className={`w-full flex items-center gap-3 rounded-lg border p-4 text-left transition-all ${
              answers.claims === opt.id
                ? "border-[#6B8DD6] bg-[#6B8DD6]/5 ring-1 ring-[#6B8DD6]"
                : "hover:border-muted-foreground/30"
            }`}
            data-testid={`button-claims-${opt.id}`}
          >
            <CircleDot className={`h-4 w-4 shrink-0 ${answers.claims === opt.id ? "text-[#6B8DD6]" : "text-muted-foreground"}`} />
            <span className="text-sm">{opt.label}</span>
          </button>
        ))}
      </div>
      {answers.claims === "unsure" && (
        <div className="rounded-lg border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-950/20 p-4 max-w-2xl">
          <p className="text-sm text-muted-foreground">
            Not knowing is itself a significant indicator. If psychosocial claims or departures are happening
            and leadership is unaware, the organisation likely lacks the systems to identify, track, and
            manage these risks — which is precisely what regulators look for.
          </p>
        </div>
      )}
    </div>
  );
}

function StepConcern({
  answers,
  setAnswers,
}: {
  answers: Answers;
  setAnswers: React.Dispatch<React.SetStateAction<Answers>>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Your Personal Concern</h2>
        <p className="text-sm text-muted-foreground">
          How concerned are you personally about psychosocial safety in your workplace?
        </p>
      </div>
      <div className="space-y-3 max-w-2xl">
        {concernOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setAnswers((a) => ({ ...a, concern: opt.id }))}
            className={`w-full flex items-center gap-3 rounded-lg border p-4 text-left transition-all ${
              answers.concern === opt.id
                ? "border-[#6B8DD6] bg-[#6B8DD6]/5 ring-1 ring-[#6B8DD6]"
                : "hover:border-muted-foreground/30"
            }`}
            data-testid={`button-concern-${opt.id}`}
          >
            <CircleDot className={`h-4 w-4 shrink-0 ${answers.concern === opt.id ? "text-[#6B8DD6]" : "text-muted-foreground"}`} />
            <span className="text-sm">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepAwareness({
  answers,
  setAnswers,
}: {
  answers: Answers;
  setAnswers: React.Dispatch<React.SetStateAction<Answers>>;
}) {
  function toggle(id: string, value: boolean) {
    setAnswers((a) => ({
      ...a,
      awareness: { ...a.awareness, [id]: value },
    }));
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Compliance Awareness Check</h2>
        <p className="text-sm text-muted-foreground">
          Answer honestly — this helps us identify specific gaps where you may need support.
        </p>
      </div>
      <div className="space-y-4 max-w-2xl">
        {awarenessQuestions.map((q) => (
          <div key={q.id} className="rounded-lg border p-4">
            <p className="text-sm font-medium mb-3">{q.question}</p>
            <div className="flex gap-3">
              <button
                onClick={() => toggle(q.id, true)}
                className={`flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                  answers.awareness[q.id] === true
                    ? "border-green-500 bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400"
                    : "hover:border-muted-foreground/30"
                }`}
                data-testid={`button-awareness-${q.id}-yes`}
              >
                Yes
              </button>
              <button
                onClick={() => toggle(q.id, false)}
                className={`flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                  answers.awareness[q.id] === false
                    ? "border-red-500 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400"
                    : "hover:border-muted-foreground/30"
                }`}
                data-testid={`button-awareness-${q.id}-no`}
              >
                No
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepReportForm({
  reportForm,
  setReportForm,
  reportSubmitting,
  reportSubmitted,
  reportError,
  onSubmit,
}: {
  reportForm: ReportFormData;
  setReportForm: React.Dispatch<React.SetStateAction<ReportFormData>>;
  reportSubmitting: boolean;
  reportSubmitted: boolean;
  reportError: string;
  onSubmit: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="rounded-full bg-[#6B8DD6]/10 p-3 w-fit mx-auto mb-4">
          <Mail className="h-8 w-8 text-[#6B8DD6]" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Send me my report</h2>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          We&apos;ll email you a professionally formatted PDF of your compliance readiness results,
          including a summary of your responses and personalised recommendations.
        </p>
      </div>

      {reportSubmitted ? (
        <Card className="p-8 text-center border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10">
          <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
          <h3 className="text-lg font-bold mb-2">Report on its way!</h3>
          <p className="text-sm text-muted-foreground">
            Check your inbox at <strong>{reportForm.email}</strong> — your report will arrive shortly.
          </p>
          <p className="text-xs text-muted-foreground mt-2">Loading your results now...</p>
        </Card>
      ) : (
        <Card className="p-6">
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold mb-1.5">
                  First name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={reportForm.firstName}
                  onChange={(e) => setReportForm((p) => ({ ...p, firstName: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-[#6B8DD6]/50 focus:border-[#6B8DD6]"
                  placeholder="First name"
                  data-testid="input-report-firstname"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">
                  Last name <span className="text-muted-foreground text-xs">(optional)</span>
                </label>
                <input
                  type="text"
                  value={reportForm.lastName}
                  onChange={(e) => setReportForm((p) => ({ ...p, lastName: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-[#6B8DD6]/50 focus:border-[#6B8DD6]"
                  placeholder="Last name"
                  data-testid="input-report-lastname"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1.5">
                Email address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={reportForm.email}
                onChange={(e) => setReportForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-[#6B8DD6]/50 focus:border-[#6B8DD6]"
                placeholder="you@company.com"
                data-testid="input-report-email"
              />
            </div>

            <div className="border-t pt-5">
              <p className="text-sm font-semibold mb-3">Stay informed</p>
              <label className="flex items-start gap-3 cursor-pointer mb-3" data-testid="checkbox-newsletter">
                <input
                  type="checkbox"
                  checked={reportForm.newsletter}
                  onChange={(e) => setReportForm((p) => ({ ...p, newsletter: e.target.checked }))}
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-[#6B8DD6]"
                />
                <span className="text-sm text-muted-foreground">
                  Add me to the Psychosocial Safety updates newsletter
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer" data-testid="checkbox-contact">
                <input
                  type="checkbox"
                  checked={reportForm.contactMe}
                  onChange={(e) => setReportForm((p) => ({ ...p, contactMe: e.target.checked }))}
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-[#6B8DD6]"
                />
                <span className="text-sm text-muted-foreground">
                  I&apos;d like a member of the team to contact me with further no-obligation information
                </span>
              </label>
            </div>

            {reportForm.contactMe && (
              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <p className="text-sm font-semibold">How would you prefer to be contacted?</p>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer" data-testid="radio-contact-email">
                    <input
                      type="radio"
                      name="contactMethod"
                      checked={reportForm.contactMethod === "email"}
                      onChange={() => setReportForm((p) => ({ ...p, contactMethod: "email", contactDetail: p.contactMethod === "email" ? p.contactDetail : p.email }))}
                      className="accent-[#6B8DD6]"
                    />
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Email</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer" data-testid="radio-contact-phone">
                    <input
                      type="radio"
                      name="contactMethod"
                      checked={reportForm.contactMethod === "phone"}
                      onChange={() => setReportForm((p) => ({ ...p, contactMethod: "phone", contactDetail: "" }))}
                      className="accent-[#6B8DD6]"
                    />
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Phone</span>
                  </label>
                </div>
                {reportForm.contactMethod === "phone" && (
                  <input
                    type="tel"
                    value={reportForm.contactDetail}
                    onChange={(e) => setReportForm((p) => ({ ...p, contactDetail: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-[#6B8DD6]/50 focus:border-[#6B8DD6]"
                    placeholder="Your phone number"
                    data-testid="input-contact-phone"
                  />
                )}
              </div>
            )}

            {reportError && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 text-sm text-red-600 dark:text-red-400" data-testid="report-error">
                {reportError}
              </div>
            )}

            <Button
              onClick={onSubmit}
              disabled={reportSubmitting || !reportForm.email || !reportForm.firstName}
              className="w-full bg-emerald-500 hover:bg-emerald-600 py-6 text-base"
              data-testid="button-send-report"
            >
              {reportSubmitting ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending your report...</>
              ) : (
                <><Download className="mr-2 h-4 w-4" /> Send me my report</>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              We respect your privacy. Your details will only be used to send your report
              and for the preferences you select above.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}

function StepResults({
  answers,
  complianceScore,
  riskLevel,
  industryProfile,
  adjustedClaimsPerHundred,
  personalRisk,
  reportForm,
  setReportForm,
  reportSubmitting,
  reportSubmitted,
  reportError,
  onSendReport,
}: {
  answers: Answers;
  complianceScore: number;
  riskLevel: { level: string; color: string; bgColor: string };
  industryProfile: IndustryRiskProfile;
  adjustedClaimsPerHundred: number;
  personalRisk: { title: string; risks: string[]; mitigations: string[] };
  reportForm: ReportFormData;
  setReportForm: React.Dispatch<React.SetStateAction<ReportFormData>>;
  reportSubmitting: boolean;
  reportSubmitted: boolean;
  reportError: string;
  onSendReport: () => void;
}) {
  const roleLabel = roles.find((r) => r.id === answers.role)?.label || "your role";
  const flowOnMultiplier = 4.8;
  const totalCostPerClaim = industryProfile.avgClaimCost * flowOnMultiplier;

  return (
    <div className="space-y-10">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-6">Your Compliance Readiness Results</h2>
        <div className="inline-flex flex-col items-center">
          <div className={`text-6xl font-bold ${riskLevel.color}`}>{complianceScore}%</div>
          <Badge className={`mt-2 text-sm ${riskLevel.bgColor} ${riskLevel.color}`}>
            {riskLevel.level}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-4 max-w-lg mx-auto">
          {complianceScore >= 80 &&
            "Your organisation appears to have strong foundations. Focus on continuous improvement and ensuring your systems generate ongoing compliance evidence."}
          {complianceScore >= 60 && complianceScore < 80 &&
            "You've made progress, but significant gaps remain. Without continuous monitoring and individual-level visibility, your compliance position is exposed."}
          {complianceScore >= 40 && complianceScore < 60 &&
            "Your organisation has some awareness but lacks the systems needed for genuine compliance. This is a common and dangerous position — knowing enough to see the risk but not enough to control it."}
          {complianceScore < 40 &&
            "Your organisation has critical gaps in psychosocial safety compliance. This represents both significant regulatory risk and, more importantly, real risk of harm to your people. Immediate action is needed."}
        </p>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-[#6B8DD6]" />
          Impact Assessment for {answers.industry}
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
          Based on your industry, organisation size, and current situation, here is what the data tells us
          about the likely psychosocial safety impact in your organisation:
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-red-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">People Impacted</span>
            </div>
            <div className="text-2xl font-bold">{adjustedClaimsPerHundred}</div>
            <p className="text-xs text-muted-foreground mt-1">
              per 100 employees are statistically likely to experience a psychosocial injury requiring intervention in your industry
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-4 w-4 text-red-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Direct Claim Cost</span>
            </div>
            <div className="text-2xl font-bold">${industryProfile.avgClaimCost.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              average direct cost per psychosocial injury claim (workers&apos; compensation, medical, legal)
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-4 w-4 text-amber-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Cost Per Claim</span>
            </div>
            <div className="text-2xl font-bold">${Math.round(totalCostPerClaim).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              when you include lost productivity, replacement costs, team impact, management time, and absenteeism (4.8x multiplier)
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-amber-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Duration</span>
            </div>
            <div className="text-2xl font-bold">{industryProfile.avgDuration}</div>
            <p className="text-xs text-muted-foreground mt-1">
              average duration of a psychosocial injury claim. Many result in permanent psychological injury
              and the affected person never returns to their role.
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2 mb-2">
              <Heart className="h-4 w-4 text-red-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Team Impact</span>
            </div>
            <div className="text-2xl font-bold">3–5x</div>
            <p className="text-xs text-muted-foreground mt-1">
              additional team members are typically affected by each psychosocial injury — through increased
              workload, reduced morale, vicarious distress, and fear that they could be next
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="h-4 w-4 text-amber-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Culture Impact</span>
            </div>
            <div className="text-2xl font-bold">Lasting</div>
            <p className="text-xs text-muted-foreground mt-1">
              a single psychosocial injury claim can permanently shift team culture, erode trust in leadership,
              and make the organisation a less attractive employer for years
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-lg bg-muted/50 p-4">
          <h4 className="font-semibold text-sm mb-2">Highest-Risk Hazards for {answers.industry}</h4>
          <div className="flex flex-wrap gap-2">
            {industryProfile.highRiskHazards.map((h) => (
              <Badge key={h} variant="outline" className="text-xs">
                <AlertTriangle className="mr-1 h-3 w-3 text-amber-500" /> {h}
              </Badge>
            ))}
          </div>
        </div>
      </Card>

      <Card className="p-6 border-amber-200 dark:border-amber-800">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-600" />
          {personalRisk.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          As {roleLabel === "Employee" ? "an" : "a"} {roleLabel.toLowerCase()}, you carry specific obligations and exposures
          under Australian WHS law:
        </p>
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-sm mb-3 text-red-600 dark:text-red-400">Your Personal Exposure</h4>
            <div className="space-y-2">
              {personalRisk.risks.map((r, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{r}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3 text-green-600 dark:text-green-400">How You Can Protect Yourself</h4>
            <div className="space-y-2">
              {personalRisk.mitigations.map((m, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {["executive", "director", "hr", "manager"].includes(answers.role) && (
        <Card className="p-6 border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/20">
          <div className="flex items-start gap-3 mb-4">
            <div className="rounded-full bg-indigo-100 dark:bg-indigo-900/40 p-2 shrink-0">
              <Info className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold">You Should Know — PCBU Duties</h3>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mt-0.5">
                This applies to your role as {roleLabel === "Employee" ? "an" : "a"} {roleLabel.toLowerCase()}
              </p>
            </div>
          </div>
          <div className="space-y-4 text-sm">
            <div className="rounded-lg bg-white/80 dark:bg-background/60 border border-indigo-100 dark:border-indigo-800 p-4">
              <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2">What is a PCBU?</h4>
              <p className="text-muted-foreground leading-relaxed">
                A <strong>Person Conducting a Business or Undertaking (PCBU)</strong> is the primary duty holder under Work Health and Safety (WHS) law.
                This includes companies, partnerships, sole traders, and unincorporated associations that conduct a business or undertaking.
                The PCBU has a non-delegable duty to ensure, so far as is reasonably practicable, the health and safety of workers — including their <strong>psychological health</strong>.
              </p>
            </div>
            <div className="rounded-lg bg-white/80 dark:bg-background/60 border border-indigo-100 dark:border-indigo-800 p-4">
              <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2">What this means for you</h4>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                  <span>Under the <strong>WHS Act 2011</strong> and its state equivalents, the PCBU must proactively identify, assess, and control psychosocial hazards — not just respond when harm occurs</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                  <span>The duty is <strong>non-delegable</strong> — engaging an external consultant or running a survey does not discharge the PCBU&apos;s obligation. The PCBU remains responsible for ensuring hazards are actually controlled</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                  <span>Penalties for PCBU breaches: up to <strong>$3.46 million</strong> for a body corporate (Category 1 — reckless conduct causing serious risk), or up to $1.73 million for Category 2 offences</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                  <span>Recent amendments across Australian jurisdictions have <strong>explicitly included psychosocial risks</strong> alongside physical hazards — regulators are now actively enforcing compliance</span>
                </div>
              </div>
            </div>
            {["executive", "director"].includes(answers.role) && (
              <div className="rounded-lg bg-white/80 dark:bg-background/60 border border-indigo-100 dark:border-indigo-800 p-4">
                <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2">
                  {answers.role === "executive" ? "Your PCBU exposure as an executive" : "Your PCBU exposure as a director or owner"}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {answers.role === "executive"
                    ? "As a C-suite executive or managing partner, you are typically classified as an \"officer\" of the PCBU. This means you hold a personal, concurrent duty of due diligence under WHS law. You must actively verify that the PCBU is meeting its psychosocial safety obligations — including ensuring adequate resources, systems, and oversight are in place."
                    : "As a director, board member, or business owner, you are an \"officer\" of the PCBU and carry personal liability. For smaller businesses, you may simultaneously be the PCBU and officer — meaning the legal obligations are concentrated in you personally. Ignorance of psychosocial hazards is explicitly not a defence."
                  }
                </p>
              </div>
            )}
            {answers.role === "hr" && (
              <div className="rounded-lg bg-white/80 dark:bg-background/60 border border-indigo-100 dark:border-indigo-800 p-4">
                <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2">Your PCBU exposure as an HR leader</h4>
                <p className="text-muted-foreground leading-relaxed">
                  While you may not personally be an &ldquo;officer&rdquo; under WHS law, you are typically the person responsible for implementing the PCBU&apos;s psychosocial safety systems.
                  If the PCBU is found to have failed in its duties, the systems you designed (or failed to implement) will be central to any investigation. Demonstrating that you advocated for
                  and implemented effective, continuous monitoring is your strongest protection.
                </p>
              </div>
            )}
            {answers.role === "manager" && (
              <div className="rounded-lg bg-white/80 dark:bg-background/60 border border-indigo-100 dark:border-indigo-800 p-4">
                <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2">Your PCBU exposure as a manager</h4>
                <p className="text-muted-foreground leading-relaxed">
                  As a &ldquo;worker&rdquo; under WHS law, you have a duty to take reasonable care and cooperate with the PCBU&apos;s safety policies.
                  However, as a manager you are often the person closest to psychosocial hazards in practice. If you observe or are made aware of risks and do not report or act on them,
                  this creates exposure for both you and the PCBU. Escalating concerns in writing — and documenting your actions — protects you.
                </p>
              </div>
            )}
          </div>
        </Card>
      )}

      {["executive", "director"].includes(answers.role) && (
        <Card className="p-6 border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-950/20">
          <div className="flex items-start gap-3 mb-4">
            <div className="rounded-full bg-red-100 dark:bg-red-900/40 p-2 shrink-0">
              <Shield className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold">You Should Know — Director &amp; Officer Duties</h3>
              <p className="text-xs text-red-600 dark:text-red-400 font-medium mt-0.5">
                Personal liability under WHS law
              </p>
            </div>
          </div>
          <div className="space-y-4 text-sm">
            <div className="rounded-lg bg-white/80 dark:bg-background/60 border border-red-100 dark:border-red-800 p-4">
              <h4 className="font-bold text-red-700 dark:text-red-300 mb-2">What is &ldquo;Officer Due Diligence&rdquo;?</h4>
              <p className="text-muted-foreground leading-relaxed">
                Under <strong>Section 27 of the WHS Act 2011</strong>, an &ldquo;officer&rdquo; of a PCBU must exercise <strong>due diligence</strong> to ensure the PCBU complies with its WHS duties.
                An officer includes directors, company secretaries, and anyone who makes or participates in making decisions that affect the whole or a substantial part of the business.
                This duty is <strong>personal</strong> — it cannot be delegated to another person or committee.
              </p>
            </div>
            <div className="rounded-lg bg-white/80 dark:bg-background/60 border border-red-100 dark:border-red-800 p-4">
              <h4 className="font-bold text-red-700 dark:text-red-300 mb-2">The six elements of due diligence</h4>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-start gap-2">
                  <span className="flex items-center justify-center h-5 w-5 rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-[10px] font-bold shrink-0 mt-0.5">1</span>
                  <span><strong>Acquire and keep up to date</strong> knowledge of WHS matters — including psychosocial hazards and the new Codes of Practice</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="flex items-center justify-center h-5 w-5 rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-[10px] font-bold shrink-0 mt-0.5">2</span>
                  <span><strong>Understand the nature of operations</strong> and the psychosocial hazards and risks associated with them</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="flex items-center justify-center h-5 w-5 rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-[10px] font-bold shrink-0 mt-0.5">3</span>
                  <span><strong>Ensure appropriate resources and processes</strong> exist to identify, eliminate, or minimise psychosocial risks</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="flex items-center justify-center h-5 w-5 rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-[10px] font-bold shrink-0 mt-0.5">4</span>
                  <span><strong>Ensure processes for receiving and responding</strong> to information about incidents, hazards, and risks — including psychosocial ones</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="flex items-center justify-center h-5 w-5 rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-[10px] font-bold shrink-0 mt-0.5">5</span>
                  <span><strong>Ensure compliance with WHS duties</strong> — that the PCBU is actually doing what is required, not just having policies on paper</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="flex items-center justify-center h-5 w-5 rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-[10px] font-bold shrink-0 mt-0.5">6</span>
                  <span><strong>Verify the provision and use of resources and processes</strong> — actively check that systems are working, not just that they exist</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-white/80 dark:bg-background/60 border border-red-100 dark:border-red-800 p-4">
              <h4 className="font-bold text-red-700 dark:text-red-300 mb-2">Personal penalties for officers</h4>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                  <span><strong>Category 1</strong> (reckless conduct): Up to <strong>$693,000 and/or 5 years imprisonment</strong> for an individual officer</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                  <span><strong>Category 2</strong> (failure to comply with duty exposing to risk): Up to <strong>$346,500</strong> for an individual officer</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                  <span><strong>Category 3</strong> (failure to comply with duty): Up to <strong>$173,250</strong> for an individual officer</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                  <span>D&amp;O insurance policies <strong>typically exclude</strong> fines and penalties for WHS offences arising from wilful neglect or failure to act on known risks</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-white/80 dark:bg-background/60 border border-red-100 dark:border-red-800 p-4">
              <h4 className="font-bold text-red-700 dark:text-red-300 mb-2">Why this matters now</h4>
              <p className="text-muted-foreground leading-relaxed">
                Regulators across Australia have signalled that psychosocial safety is now an <strong>enforcement priority</strong>.
                WorkSafe Victoria, Comcare, SafeWork NSW, and other regulators are actively investigating psychosocial hazard management.
                The updated <strong>Managing Psychosocial Hazards at Work Code of Practice 2024</strong> makes expectations explicit — and
                &ldquo;we didn&apos;t know&rdquo; is no longer an acceptable response. As an officer, your personal due diligence obligation
                means you must actively inform yourself about these requirements and verify your organisation is meeting them.
              </p>
            </div>
          </div>
        </Card>
      )}

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Target className="h-5 w-5 text-[#6B8DD6]" />
          Your Recommended Next Steps
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
          Based on your responses, here are the steps we recommend — in order of priority.
          We understand this can feel overwhelming, but taking even the first step makes a meaningful difference.
        </p>
        <div className="space-y-4">
          {getRecommendations(answers, complianceScore).map((rec, i) => (
            <div key={i} className="flex items-start gap-4 rounded-lg border p-4">
              <div className="rounded-full bg-[#6B8DD6]/10 h-8 w-8 flex items-center justify-center text-sm font-bold text-[#6B8DD6] shrink-0">
                {i + 1}
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1">{rec.title}</h4>
                <p className="text-xs text-muted-foreground">{rec.description}</p>
                {rec.urgency && (
                  <Badge className={`mt-2 text-xs ${rec.urgency === "immediate" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" : rec.urgency === "soon" ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"}`}>
                    {rec.urgency === "immediate" ? "Do this now" : rec.urgency === "soon" ? "Within 30 days" : "Within 90 days"}
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-50/50 dark:from-emerald-950/20 dark:to-emerald-950/10">
        {reportSubmitted ? (
          <div className="text-center py-4">
            <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold mb-1">Report sent!</h3>
            <p className="text-sm text-muted-foreground">
              Check your inbox at <strong>{reportForm.email}</strong> — your PDF report will arrive shortly.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-emerald-500/10 p-2.5 shrink-0">
                <Mail className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Save a copy of your results</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Get a professionally formatted PDF of your full report — including your score, industry impact data, personal risk profile, and recommended next steps — sent straight to your inbox.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={reportForm.firstName}
                onChange={(e) => setReportForm((p) => ({ ...p, firstName: e.target.value }))}
                className="px-3 py-2.5 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500"
                placeholder="First name *"
                data-testid="input-report-firstname"
              />
              <input
                type="text"
                value={reportForm.lastName}
                onChange={(e) => setReportForm((p) => ({ ...p, lastName: e.target.value }))}
                className="px-3 py-2.5 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500"
                placeholder="Last name (optional)"
                data-testid="input-report-lastname"
              />
              <input
                type="email"
                value={reportForm.email}
                onChange={(e) => setReportForm((p) => ({ ...p, email: e.target.value }))}
                className="px-3 py-2.5 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500"
                placeholder="Email address *"
                data-testid="input-report-email"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="flex-1 space-y-2.5">
                <label className="flex items-start gap-2.5 cursor-pointer" data-testid="checkbox-newsletter">
                  <input
                    type="checkbox"
                    checked={reportForm.newsletter}
                    onChange={(e) => setReportForm((p) => ({ ...p, newsletter: e.target.checked }))}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-emerald-500"
                  />
                  <span className="text-sm text-muted-foreground">Keep me updated on psychosocial safety insights</span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer" data-testid="checkbox-contact">
                  <input
                    type="checkbox"
                    checked={reportForm.contactMe}
                    onChange={(e) => setReportForm((p) => ({ ...p, contactMe: e.target.checked }))}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-emerald-500"
                  />
                  <span className="text-sm text-muted-foreground">I&apos;d like someone from the team to reach out — no obligation</span>
                </label>
              </div>
              <Button
                onClick={onSendReport}
                disabled={reportSubmitting || !reportForm.email || !reportForm.firstName}
                className="bg-emerald-500 hover:bg-emerald-600 shrink-0"
                data-testid="button-send-report"
              >
                {reportSubmitting ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</>
                ) : (
                  <><Download className="mr-2 h-4 w-4" /> Email me my report</>
                )}
              </Button>
            </div>

            {reportForm.contactMe && (
              <div className="bg-background/60 rounded-lg p-4 space-y-3 border">
                <p className="text-sm font-semibold">How would you prefer to be contacted?</p>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer" data-testid="radio-contact-email">
                    <input
                      type="radio"
                      name="contactMethod"
                      checked={reportForm.contactMethod === "email"}
                      onChange={() => setReportForm((p) => ({ ...p, contactMethod: "email", contactDetail: p.contactMethod === "email" ? p.contactDetail : p.email }))}
                      className="accent-emerald-500"
                    />
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Email</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer" data-testid="radio-contact-phone">
                    <input
                      type="radio"
                      name="contactMethod"
                      checked={reportForm.contactMethod === "phone"}
                      onChange={() => setReportForm((p) => ({ ...p, contactMethod: "phone", contactDetail: "" }))}
                      className="accent-emerald-500"
                    />
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Phone</span>
                  </label>
                </div>
                {reportForm.contactMethod === "phone" && (
                  <input
                    type="tel"
                    value={reportForm.contactDetail}
                    onChange={(e) => setReportForm((p) => ({ ...p, contactDetail: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500"
                    placeholder="Your phone number"
                    data-testid="input-contact-phone"
                  />
                )}
              </div>
            )}

            {reportError && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 text-sm text-red-600 dark:text-red-400" data-testid="report-error">
                {reportError}
              </div>
            )}

            <p className="text-xs text-muted-foreground text-center">
              We respect your privacy. Your details will only be used to send your report and for the preferences you select above.
            </p>
          </div>
        )}
      </Card>

      <Card className="p-8 border-[#6B8DD6]/30 bg-gradient-to-br from-[#6B8DD6]/5 to-[#635BFF]/5">
        <div className="text-center max-w-2xl mx-auto">
          <div className="rounded-full bg-[#6B8DD6]/10 p-3 w-fit mx-auto mb-4">
            <Shield className="h-8 w-8 text-[#6B8DD6]" />
          </div>
          <h3 className="text-xl font-bold mb-3">How Everperform Can Help</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Everperform is the only Australian platform that continuously monitors all 17 psychosocial
            hazards with transparent, individual-level signals. Unlike anonymous surveys that leave managers
            paralysed, Everperform connects the right signal to the right manager at the right time — so
            your people get the support they need, and your organisation can demonstrate genuine compliance
            every single day.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-8 text-left">
            <div className="rounded-lg border bg-background p-4">
              <h4 className="font-semibold text-sm mb-1">Start with Assessment</h4>
              <p className="text-xs text-muted-foreground">
                Deploy in hours, not weeks. Get your first actionable signals within 24 hours — not the
                6–12 weeks that traditional surveys require.
              </p>
            </div>
            <div className="rounded-lg border bg-background p-4">
              <h4 className="font-semibold text-sm mb-1">Turn On Management</h4>
              <p className="text-xs text-muted-foreground">
                Assessment alone is not enough. Everperform turns on continuous management — connecting
                every signal to the manager who can act, every day.
              </p>
            </div>
            <div className="rounded-lg border bg-background p-4">
              <h4 className="font-semibold text-sm mb-1">Continuous Compliance</h4>
              <p className="text-xs text-muted-foreground">
                Generate an always-on audit trail that satisfies regulators. No more scrambling before
                inspections with outdated survey results.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/resources/psychosocial-safety/assessment/everperform-approach">
              <Button className="bg-[#6B8DD6] hover:bg-[#5a7bc4]" data-testid="button-learn-more-everperform">
                Learn About Our Approach <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/resources/psychosocial-safety/everperform-solution">
              <Button variant="outline" data-testid="button-view-solution-results">
                View Full Solution
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      <div className="rounded-lg border bg-muted/30 p-4 text-center">
        <p className="text-xs text-muted-foreground">
          This self-assessment provides general guidance based on publicly available data and regulatory
          frameworks. It does not constitute legal advice. For specific compliance guidance, consult a
          qualified WHS professional or legal advisor. Data sources include Safe Work Australia, state
          WHS regulators, Comcare, and published research on psychosocial injury costs and outcomes.
        </p>
      </div>
    </div>
  );
}

interface Recommendation {
  title: string;
  description: string;
  urgency: "immediate" | "soon" | "planned";
}

function getRecommendations(answers: Answers, score: number): Recommendation[] {
  const recs: Recommendation[] = [];

  if (score < 60) {
    recs.push({
      title: "Understand your legal obligations immediately",
      description:
        "Your organisation has significant compliance gaps. Start by reviewing the Comcare 2024 Code of Practice for Managing Psychosocial Hazards at Work — this is the authoritative reference that all Australian regulators now point to. Understanding the 17 hazards you must manage is the essential first step.",
      urgency: "immediate",
    });
  }

  if (!answers.awareness.hazards) {
    recs.push({
      title: "Learn the 17 psychosocial hazards",
      description:
        "You indicated that you cannot name all 17 psychosocial hazards. This is critical knowledge — you cannot manage risks you cannot identify. Our Comprehensive Overview page walks through each hazard with practical examples relevant to your industry.",
      urgency: "immediate",
    });
  }

  if (!answers.awareness.obligations) {
    recs.push({
      title: "Understand your personal legal duties",
      description:
        `As ${roles.find((r) => r.id === answers.role)?.label.toLowerCase() || "someone in your role"}, you have specific obligations under WHS law. Understanding these is not optional — personal liability is real and enforceable. Our Stakeholder Guides section provides role-specific guidance.`,
      urgency: "immediate",
    });
  }

  if (answers.initiative === "none" || answers.initiative === "awareness") {
    recs.push({
      title: "Implement a psychosocial risk identification system",
      description:
        "Your organisation currently has no systematic approach to identifying psychosocial hazards. This is the single most important gap to close. A continuous monitoring platform like Everperform can be deployed in hours and will immediately begin surfacing risks that are currently invisible.",
      urgency: "immediate",
    });
  }

  if (answers.initiative === "policy" || answers.initiative === "survey_old") {
    recs.push({
      title: "Move from policy to active monitoring",
      description:
        "Having a policy or a past survey is a starting point, but regulators now expect ongoing identification and control — not just documentation. Your next step is implementing continuous monitoring that generates real-time signals and compliance evidence.",
      urgency: "soon",
    });
  }

  if (!answers.awareness.training) {
    recs.push({
      title: "Train your managers on psychosocial hazard identification",
      description:
        "Managers are your front line for psychosocial safety — they interact daily with the people most at risk. Without training, they cannot identify warning signs or respond appropriately. Equip them with both knowledge and tools to act.",
      urgency: "soon",
    });
  }

  if (!answers.awareness.reporting) {
    recs.push({
      title: "Establish clear reporting processes",
      description:
        "Without a clear process for reporting psychosocial risks, issues go unreported and unaddressed. Create accessible, non-punitive channels that encourage early reporting — before situations escalate to formal complaints or claims.",
      urgency: "soon",
    });
  }

  if (!answers.awareness.controls) {
    recs.push({
      title: "Implement and review control measures",
      description:
        "Identifying hazards is only half the duty. You must also implement control measures and regularly review their effectiveness. This is where continuous monitoring adds enormous value — it shows you whether your interventions are working, in real time.",
      urgency: "soon",
    });
  }

  if (answers.claims === "many" || answers.claims === "several") {
    recs.push({
      title: "Conduct an urgent review of current claims and departures",
      description:
        "Multiple claims or departures indicate systemic issues that require immediate attention. Review the patterns — are they concentrated in specific teams, under specific managers, or related to specific hazards? This pattern analysis is the starting point for targeted intervention.",
      urgency: "immediate",
    });
  }

  if (answers.initiative !== "comprehensive" && answers.initiative !== "ongoing") {
    recs.push({
      title: "Transition from episodic to continuous listening",
      description:
        "Annual or biannual surveys are not sufficient for regulatory compliance. They create dangerous blind spots between cycles. Move to a continuous monitoring approach that surfaces signals in real time and connects them to the managers who can act — this is the only approach that satisfies the ongoing duty of care.",
      urgency: "planned",
    });
  }

  recs.push({
    title: "Build board-level psychosocial safety reporting",
    description:
      "Psychosocial safety is now a material risk that requires board-level visibility. Ensure your governance framework includes regular, data-driven reporting on psychosocial hazards, control effectiveness, and compliance status — not just an annual update.",
    urgency: "planned",
  });

  return recs;
}
