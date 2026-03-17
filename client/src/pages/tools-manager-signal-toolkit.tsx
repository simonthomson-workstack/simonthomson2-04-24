import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  ArrowRight,
  ArrowLeft,
  Heart,
  Shield,
  Target,
  Brain,
  MessageSquare,
  Users,
  Scale,
  AlertTriangle,
  Eye,
  Clock,
  Flame,
  Mic,
  Award,
  TrendingUp,
  CheckCircle2,
  Download,
  Printer,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Handshake,
  CircleAlert,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import logoIcon from "@assets/image_1770743595788.png";

type SeverityLevel = "level1" | "level2" | "level3";
type IntentType = "understand" | "reduce_risk" | "co_create" | "recognise";
type TrendDirection = "worsening" | "stable" | "improving";

interface SignalCategory {
  id: string;
  pillar: "wellbeing" | "performance";
  label: string;
  icon: typeof Heart;
  color: string;
  bgColor: string;
  borderColor: string;
  defaultSeverity: SeverityLevel;
  exampleStatements: string[];
  startingQuestions: string[];
  ifThen: { condition: string; action: string }[];
  eiTip: string;
}

const signalCategories: SignalCategory[] = [
  {
    id: "mental_health",
    pillar: "wellbeing",
    label: "Mental Health & Emotional Support",
    icon: Heart,
    color: "text-pink-600 dark:text-pink-400",
    bgColor: "bg-pink-100 dark:bg-pink-900/30",
    borderColor: "border-pink-200 dark:border-pink-800",
    defaultSeverity: "level2",
    exampleStatements: [
      "I feel supported when I'm struggling with my mental health",
      "I have someone I can talk to at work when things are hard",
    ],
    startingQuestions: [
      "What's been the hardest part lately?",
      "How are you holding up right now — really?",
      "What support would make the biggest difference?",
    ],
    ifThen: [
      { condition: "Crisis language (self-harm, hopelessness)", action: "Level 3: pause, contact EAP/crisis line immediately." },
      { condition: "Chronic stress without safety risk", action: "Level 2: EAP referral + workload review." },
      { condition: "Temporary situational stress", action: "Level 1: regular check-ins + flexibility." },
    ],
    eiTip: "Lead with empathy. Validate their experience before offering solutions.",
  },
  {
    id: "organisational_justice",
    pillar: "wellbeing",
    label: "Organisational Justice / Fairness",
    icon: Scale,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    borderColor: "border-blue-200 dark:border-blue-800",
    defaultSeverity: "level1",
    exampleStatements: [
      "Decisions that affect my work are made fairly",
      "I trust that processes here are consistent and equitable",
    ],
    startingQuestions: [
      "What decision felt unfair — and why?",
      "What wasn't clear about the process?",
      "What would fair look like in this situation?",
    ],
    ifThen: [
      { condition: "Procedural unfairness", action: "Explain rationale, improve transparency." },
      { condition: "Distributive unfairness (pay, workload)", action: "Escalate to HR/leadership." },
      { condition: "Interpersonal unfairness", action: "Address respect/communication immediately." },
    ],
    eiTip: "Acknowledge the feeling first. Fairness is deeply emotional — validate before explaining.",
  },
  {
    id: "bullying_harassment",
    pillar: "wellbeing",
    label: "Bullying, Harassment, Discrimination",
    icon: AlertTriangle,
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-100 dark:bg-red-900/30",
    borderColor: "border-red-200 dark:border-red-800",
    defaultSeverity: "level3",
    exampleStatements: [
      "I have experienced bullying or harassment at work",
      "I feel safe from discrimination here",
    ],
    startingQuestions: [
      "Can you tell me what happened? (listen without judgment)",
      "How has this affected you?",
      "What do you need from me right now?",
    ],
    ifThen: [
      { condition: "Any report of bullying/harassment/discrimination", action: "Always Level 3 — escalate to HR/designated contact immediately." },
      { condition: "During the conversation", action: "Ensure psychological safety. Do not investigate yourself." },
      { condition: "Your role", action: "Support and refer. Your role is to protect, not to judge." },
    ],
    eiTip: "Listen without judgment. Resist the urge to minimise or explain away. Believe the person.",
  },
  {
    id: "team_relationships",
    pillar: "wellbeing",
    label: "Team Relationships & Trust",
    icon: Users,
    color: "text-teal-600 dark:text-teal-400",
    bgColor: "bg-teal-100 dark:bg-teal-900/30",
    borderColor: "border-teal-200 dark:border-teal-800",
    defaultSeverity: "level1",
    exampleStatements: [
      "I trust my teammates to support me",
      "There is healthy collaboration in my team",
    ],
    startingQuestions: [
      "What's working well in the team right now?",
      "What's getting in the way of collaboration?",
      "Who do you trust here — and why (or why not)?",
    ],
    ifThen: [
      { condition: "Interpersonal conflict", action: "Facilitate conversation or mediation." },
      { condition: "Systemic distrust", action: "Team retrospective + norm-setting." },
      { condition: "Bullying/exclusion", action: "Escalate per Bullying/Harassment pathway." },
    ],
    eiTip: "Be curious, not corrective. Ask what good teamwork looks like to them before suggesting fixes.",
  },
  {
    id: "leadership_trust",
    pillar: "wellbeing",
    label: "Leadership Trust & Communication",
    icon: Mic,
    color: "text-indigo-600 dark:text-indigo-400",
    bgColor: "bg-indigo-100 dark:bg-indigo-900/30",
    borderColor: "border-indigo-200 dark:border-indigo-800",
    defaultSeverity: "level1",
    exampleStatements: [
      "I trust leadership to make good decisions",
      "Communication from leadership is clear and honest",
    ],
    startingQuestions: [
      "What's unclear or inconsistent from leadership?",
      "What decision or communication felt off — and why?",
      "What would rebuild trust for you?",
    ],
    ifThen: [
      { condition: "It's about you", action: "Own it, commit to change, follow through." },
      { condition: "It's about senior leaders", action: "Share feedback upward, clarify comms." },
      { condition: "It's about misconduct process credibility", action: "Escalate to HR/ethics." },
    ],
    eiTip: "If the feedback is about you, resist defensiveness. Model the vulnerability you want to see.",
  },
  {
    id: "work_life_balance",
    pillar: "wellbeing",
    label: "Work-Life Balance",
    icon: Clock,
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    borderColor: "border-emerald-200 dark:border-emerald-800",
    defaultSeverity: "level1",
    exampleStatements: [
      "I am able to switch off from work when I should",
      "Did I get outside for sunshine minutes today?",
    ],
    startingQuestions: [
      "What's stopping you from switching off?",
      "What's happening after hours — workload, expectations, habit, anxiety?",
      "What's one boundary that would help immediately?",
    ],
    ifThen: [
      { condition: "Workload-driven", action: "Reprioritise, reduce scope, renegotiate deadlines." },
      { condition: 'Culture-driven ("always on")', action: "You model boundaries + reset team norms." },
    ],
    eiTip: "Normalise boundaries. Share your own balance strategies to make it safe for them to set theirs.",
  },
  {
    id: "workload_burnout",
    pillar: "wellbeing",
    label: "Workload Management / Burnout / Fatigue",
    icon: Flame,
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-900/30",
    borderColor: "border-orange-200 dark:border-orange-800",
    defaultSeverity: "level2",
    exampleStatements: [
      "I am overloaded and unable to take on more work",
      "I am confident I will meet expectations with my current commitments",
      "I am able to meet my performance expectations...",
    ],
    startingQuestions: [
      "What's the hardest part of your workload right now?",
      "Which tasks are draining energy vs giving energy?",
      "What would make this sustainable over the next 2-4 weeks?",
    ],
    ifThen: [
      { condition: "They're at capacity", action: "Remove/deferral decisions happen now, not later." },
      { condition: "Fatigue creates safety risk", action: "Adjust work immediately + escalate to WHS/HR as appropriate." },
    ],
    eiTip: "Empathy + active listening smooths difficult conversations.",
  },
  {
    id: "psychological_safety",
    pillar: "wellbeing",
    label: "Psychological Safety",
    icon: Shield,
    color: "text-violet-600 dark:text-violet-400",
    bgColor: "bg-violet-100 dark:bg-violet-900/30",
    borderColor: "border-violet-200 dark:border-violet-800",
    defaultSeverity: "level1",
    exampleStatements: [
      "At work, my opinions seem to count",
      "I can make mistakes and share lessons...",
    ],
    startingQuestions: [
      "What makes it hard to speak up here?",
      "When was the last time you held back an idea — and why?",
      "What would I do differently as your manager to make this safer?",
    ],
    ifThen: [
      { condition: "Fear is linked to a person's behaviour", action: "Potential bullying/harassment pathway." },
      { condition: "Fear is linked to past punishments for mistakes", action: "Reset norms, model learning." },
    ],
    eiTip: "Create safety in this very conversation. Respond to candour with gratitude, not correction.",
  },
  {
    id: "goal_clarity",
    pillar: "performance",
    label: "Goal Clarity & Alignment",
    icon: Target,
    color: "text-cyan-600 dark:text-cyan-400",
    bgColor: "bg-cyan-100 dark:bg-cyan-900/30",
    borderColor: "border-cyan-200 dark:border-cyan-800",
    defaultSeverity: "level1",
    exampleStatements: [
      "I am spending my time working on the most important activities",
      "Achieving my targets is a priority...",
    ],
    startingQuestions: [
      "What feels unclear about success right now?",
      "What are the top 3 priorities this fortnight?",
      "What trade-offs are you being forced into?",
    ],
    ifThen: [
      { condition: "Misalignment with leaders", action: "You clarify and protect focus." },
      { condition: "Too many priorities", action: "Reduce, sequence, and renegotiate." },
    ],
    eiTip: "Help them feel in control. Focus on what can be decided together, not what's imposed.",
  },
  {
    id: "recognition",
    pillar: "performance",
    label: "Recognition for Contributions",
    icon: Award,
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
    borderColor: "border-amber-200 dark:border-amber-800",
    defaultSeverity: "level1",
    exampleStatements: [
      "Excellent performance is recognized...",
      "I feel recognised for my hard work and successes...",
    ],
    startingQuestions: [
      "When do you feel most seen at work? When do you feel invisible?",
      "What kind of recognition is meaningful to you — private, public, opportunity, reward?",
    ],
    ifThen: [
      { condition: "They want feedback", action: "Set cadence (weekly micro-feedback)." },
      { condition: "It's fairness-related recognition", action: "Tie back to organisational justice." },
    ],
    eiTip: "Ask what recognition means to them. Avoid assuming — some prefer private praise, others public.",
  },
  {
    id: "skill_development",
    pillar: "performance",
    label: "Skill Utilisation & Development",
    icon: TrendingUp,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-100 dark:bg-green-900/30",
    borderColor: "border-green-200 dark:border-green-800",
    defaultSeverity: "level1",
    exampleStatements: [
      "I am able to perform at my best in my role",
      "I am confident using all the tools I am expected to...",
    ],
    startingQuestions: [
      "Where do you feel underused or over-stretched?",
      "What skill do you most want to build this quarter?",
      "What's one stretch opportunity you'd be excited by?",
    ],
    ifThen: [
      { condition: "Skills are underutilised", action: "Look for stretch assignments or cross-functional projects." },
      { condition: "Skills gap creating stress", action: "Training plan + temporary workload adjustment." },
    ],
    eiTip: "Frame development as investment, not deficit. Ask what excites them, not just what's missing.",
  },
];

const scripts = [
  {
    id: "opener",
    label: "Standard Supportive Opener",
    color: "text-emerald-700 dark:text-emerald-300",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
    borderColor: "border-emerald-200 dark:border-emerald-800",
    dotColor: "bg-emerald-500",
    text: "Thanks for meeting with me. I wanted to check in after the pulse. My intent is support — understanding what's behind your responses and what would help. Is now a good time to talk privately?",
  },
  {
    id: "deflection",
    label: 'When Employee Deflects ("I\'m fine")',
    color: "text-amber-700 dark:text-amber-300",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
    borderColor: "border-amber-200 dark:border-amber-800",
    dotColor: "bg-amber-500",
    text: "Okay — thank you. I won't push. I did notice some signals that suggest things may be harder than usual. If you're open to it, can I ask one question: what's been the most challenging part of work lately?",
  },
  {
    id: "escalation_emotional",
    label: "When Emotions Escalate",
    color: "text-orange-700 dark:text-orange-300",
    bgColor: "bg-orange-50 dark:bg-orange-950/30",
    borderColor: "border-orange-200 dark:border-orange-800",
    dotColor: "bg-orange-500",
    text: "I can see this is bringing up a lot. Let's pause. Your wellbeing matters more than finishing the conversation. Would you like a short break, or should we continue later today?",
  },
  {
    id: "escalation_safety",
    label: "When You Must Escalate (Safety)",
    color: "text-red-700 dark:text-red-300",
    bgColor: "bg-red-50 dark:bg-red-950/30",
    borderColor: "border-red-200 dark:border-red-800",
    dotColor: "bg-red-500",
    text: "Thank you for telling me. This is serious, and I want to handle it properly and protect you. To do that, I need to involve [HR/designated leader]. I'll share only what's necessary and we'll work through this carefully.",
  },
];

const intents: { value: IntentType; label: string; desc: string }[] = [
  { value: "understand", label: "Understand Experience", desc: "Listen and learn what the employee is going through" },
  { value: "reduce_risk", label: "Reduce Risk / Ensure Safety", desc: "Address immediate concerns and protect wellbeing" },
  { value: "co_create", label: "Co-create Action", desc: "Collaborate on solutions and next steps together" },
  { value: "recognise", label: "Recognise & Reinforce", desc: "Acknowledge contributions and strengthen motivation" },
];

const severityInfo: Record<SeverityLevel, { label: string; desc: string; color: string; bgColor: string; borderColor: string; icon: typeof CheckCircle2 }> = {
  level1: {
    label: "Level 1 — Watch & Support",
    desc: "Mild concern, manageable with conversation and monitoring.",
    color: "text-emerald-700 dark:text-emerald-300",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
    borderColor: "border-emerald-200 dark:border-emerald-800",
    icon: Eye,
  },
  level2: {
    label: "Level 2 — Address Promptly",
    desc: "Moderate risk, needs action within 24-48 hours.",
    color: "text-amber-700 dark:text-amber-300",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
    borderColor: "border-amber-200 dark:border-amber-800",
    icon: CircleAlert,
  },
  level3: {
    label: "Level 3 — Safety-Critical",
    desc: "Immediate escalation required (bullying, harassment, safety risk).",
    color: "text-red-700 dark:text-red-300",
    bgColor: "bg-red-50 dark:bg-red-950/30",
    borderColor: "border-red-200 dark:border-red-800",
    icon: AlertTriangle,
  },
};

const stepLabels = ["Signal", "Triage", "Prepare", "Plan", "Export"];

export default function ToolsManagerSignalToolkit() {
  usePageMeta({
    title: "Manager's Signal Toolkit | Everperform",
    description: "Interactive conversation preparation tool for managers responding to Everperform pulse signals with emotional intelligence.",
    noIndex: true,
  });

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [dateRange, setDateRange] = useState("");
  const [trend, setTrend] = useState<TrendDirection>("stable");
  const [verbatimComments, setVerbatimComments] = useState("");
  const [severity, setSeverity] = useState<SeverityLevel>("level1");
  const [severityOverridden, setSeverityOverridden] = useState(false);
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [customQuestion, setCustomQuestion] = useState("");
  const [selectedScripts, setSelectedScripts] = useState<string[]>(["opener"]);
  const [intent, setIntent] = useState<IntentType>("understand");
  const [commitments, setCommitments] = useState("");
  const [timeline, setTimeline] = useState("");
  const [escalationNotes, setEscalationNotes] = useState("");
  const [nextCheckIn, setNextCheckIn] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [copiedScript, setCopiedScript] = useState<string | null>(null);
  const [expandedIfThen, setExpandedIfThen] = useState(false);

  const category = signalCategories.find((c) => c.id === selectedCategory);

  const handleCategorySelect = (catId: string) => {
    setSelectedCategory(catId);
    setSeverityOverridden(false);
    const cat = signalCategories.find((c) => c.id === catId);
    if (cat) {
      setSeverity(cat.defaultSeverity);
    }
  };

  const handleSeverityChange = (val: SeverityLevel) => {
    setSeverity(val);
    setSeverityOverridden(true);
  };

  const toggleQuestion = (q: string) => {
    setSelectedQuestions((prev) =>
      prev.includes(q) ? prev.filter((x) => x !== q) : [...prev, q]
    );
  };

  const toggleScript = (id: string) => {
    setSelectedScripts((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const copyScript = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedScript(id);
      setTimeout(() => setCopiedScript(null), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedScript(id);
      setTimeout(() => setCopiedScript(null), 2000);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return !!selectedCategory;
      case 1: return !!severity;
      case 2: return selectedQuestions.length > 0 && !!intent;
      case 3: return !!commitments;
      default: return true;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const progress = ((currentStep + 1) / stepLabels.length) * 100;

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        <div className="no-print bg-gradient-to-b from-violet-50 to-background dark:from-violet-950/20 dark:to-background py-8 md:py-12 border-b border-border">
          <div className="container px-4 md:px-6 max-w-4xl mx-auto">
            <Badge className="mb-3 bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300 border-violet-200 dark:border-violet-800">
              <Brain className="h-3 w-3 mr-1" />
              Manager Tool
            </Badge>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3">
              Manager's Signal Toolkit
            </h1>
            <p className="text-muted-foreground max-w-2xl mb-6">
              A preparation guide to respond to Everperform pulse signals with emotional intelligence — especially when HR or senior support isn't immediately available.
            </p>

            <Card className="p-5 bg-violet-50/50 dark:bg-violet-950/20 border-violet-200 dark:border-violet-800">
              <div className="flex items-start gap-3">
                <Handshake className="h-5 w-5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-sm mb-1">Your Manager Promise</h3>
                  <p className="text-sm text-muted-foreground">
                    You are the employee's primary support and custodian of the relationship with the organisation.
                    Your job is to understand what's going on, support wellbeing and safety first, and enable sustainable performance.
                    You are not a therapist or investigator — when things are serious, you pause + escalate.
                  </p>
                </div>
              </div>
            </Card>

            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                {stepLabels.map((label, i) => (
                  <button
                    key={label}
                    onClick={() => {
                      if (i < currentStep) setCurrentStep(i);
                    }}
                    className={`text-xs font-medium transition-colors ${
                      i === currentStep ? "text-violet-700 dark:text-violet-300" :
                      i < currentStep ? "text-violet-500 dark:text-violet-400 cursor-pointer hover:text-violet-700" :
                      "text-muted-foreground/50"
                    }`}
                    data-testid={`button-step-${label.toLowerCase()}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <Progress value={progress} className="h-1.5" />
            </div>
          </div>
        </div>

        <div className="container px-4 md:px-6 max-w-4xl mx-auto py-8 no-print">
          <AnimatePresence mode="wait">
            {currentStep === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-xl font-bold mb-2">Select Signal Category</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Choose the category that best matches the pulse signal you're responding to.
                </p>

                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Wellbeing Signals</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {signalCategories.filter((c) => c.pillar === "wellbeing").map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => handleCategorySelect(cat.id)}
                        className="text-left"
                        data-testid={`button-category-${cat.id}`}
                      >
                        <Card className={`p-4 transition-all duration-200 cursor-pointer h-full ${
                          selectedCategory === cat.id
                            ? `${cat.borderColor} border-2 shadow-md`
                            : "border hover:shadow-sm"
                        }`}>
                          <div className="flex items-start gap-3">
                            <div className={`w-9 h-9 rounded-lg ${cat.bgColor} flex items-center justify-center shrink-0`}>
                              <cat.icon className={`h-4 w-4 ${cat.color}`} />
                            </div>
                            <div>
                              <h4 className="font-medium text-sm">{cat.label}</h4>
                              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                                {cat.exampleStatements[0]}
                              </p>
                            </div>
                          </div>
                        </Card>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Performance Signals</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {signalCategories.filter((c) => c.pillar === "performance").map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => handleCategorySelect(cat.id)}
                        className="text-left"
                        data-testid={`button-category-${cat.id}`}
                      >
                        <Card className={`p-4 transition-all duration-200 cursor-pointer h-full ${
                          selectedCategory === cat.id
                            ? `${cat.borderColor} border-2 shadow-md`
                            : "border hover:shadow-sm"
                        }`}>
                          <div className="flex items-start gap-3">
                            <div className={`w-9 h-9 rounded-lg ${cat.bgColor} flex items-center justify-center shrink-0`}>
                              <cat.icon className={`h-4 w-4 ${cat.color}`} />
                            </div>
                            <div>
                              <h4 className="font-medium text-sm">{cat.label}</h4>
                              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                                {cat.exampleStatements[0]}
                              </p>
                            </div>
                          </div>
                        </Card>
                      </button>
                    ))}
                  </div>
                </div>

                {category && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 pt-4 border-t"
                  >
                    <h3 className="text-lg font-semibold">Context Details</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="employee-name" className="text-sm mb-1.5 block">Employee Name (optional)</Label>
                        <input
                          id="employee-name"
                          type="text"
                          value={employeeName}
                          onChange={(e) => setEmployeeName(e.target.value)}
                          placeholder="e.g. Sarah"
                          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                          data-testid="input-employee-name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="date-range" className="text-sm mb-1.5 block">Date Range</Label>
                        <input
                          id="date-range"
                          type="text"
                          value={dateRange}
                          onChange={(e) => setDateRange(e.target.value)}
                          placeholder="e.g. 1-15 March 2026"
                          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                          data-testid="input-date-range"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="signal-trend" className="text-sm mb-1.5 block">Signal Trend</Label>
                      <Select value={trend} onValueChange={(v) => setTrend(v as TrendDirection)}>
                        <SelectTrigger className="w-full sm:w-48" data-testid="select-trend">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="worsening">Worsening</SelectItem>
                          <SelectItem value="stable">Stable</SelectItem>
                          <SelectItem value="improving">Improving</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="verbatim-comments" className="text-sm mb-1.5 block">Verbatim Comments (if any)</Label>
                      <Textarea
                        id="verbatim-comments"
                        value={verbatimComments}
                        onChange={(e) => setVerbatimComments(e.target.value)}
                        placeholder="Paste any relevant comments from the pulse..."
                        rows={3}
                        data-testid="textarea-comments"
                      />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {currentStep === 1 && category && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-xl font-bold mb-2">Triage Assessment</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Based on <span className="font-medium">{category.label}</span>, the suggested severity is shown below. Override if needed.
                </p>

                <RadioGroup
                  value={severity}
                  onValueChange={(v) => handleSeverityChange(v as SeverityLevel)}
                  className="space-y-3 mb-8"
                >
                  {(["level1", "level2", "level3"] as SeverityLevel[]).map((level) => {
                    const info = severityInfo[level];
                    const isDefault = category.defaultSeverity === level;
                    return (
                      <label
                        key={level}
                        className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          severity === level
                            ? `${info.borderColor} ${info.bgColor}`
                            : "border-border hover:border-border/80"
                        }`}
                        data-testid={`radio-severity-${level}`}
                      >
                        <RadioGroupItem value={level} className="mt-0.5" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <info.icon className={`h-4 w-4 ${info.color}`} />
                            <span className={`font-semibold text-sm ${info.color}`}>{info.label}</span>
                            {isDefault && (
                              <Badge variant="outline" className="text-[10px] px-1.5 py-0">Suggested</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{info.desc}</p>
                        </div>
                      </label>
                    );
                  })}
                </RadioGroup>

                <div>
                  <button
                    onClick={() => setExpandedIfThen(!expandedIfThen)}
                    className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors mb-3"
                    data-testid="button-toggle-if-then"
                  >
                    {expandedIfThen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    If-Then Response Guide for {category.label}
                  </button>
                  <AnimatePresence>
                    {expandedIfThen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-2">
                          {category.ifThen.map((item, i) => (
                            <Card key={i} className="p-3">
                              <div className="flex items-start gap-2">
                                <span className="text-xs font-semibold text-muted-foreground uppercase mt-0.5 shrink-0 w-6">If</span>
                                <div>
                                  <p className="text-sm font-medium">{item.condition}</p>
                                  <p className="text-sm text-muted-foreground mt-0.5">
                                    <span className="font-semibold">Then: </span>{item.action}
                                  </p>
                                </div>
                              </div>
                            </Card>
                          ))}
                        </div>
                        {category.eiTip && category.eiTip.length > 0 && (
                          <Card className="p-3 mt-3 bg-violet-50/50 dark:bg-violet-950/20 border-violet-200 dark:border-violet-800">
                            <div className="flex items-start gap-2">
                              <Brain className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
                              <p className="text-sm text-violet-700 dark:text-violet-300">{category.eiTip}</p>
                            </div>
                          </Card>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && category && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-xl font-bold mb-2">Conversation Preparation</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Select the questions you'd like to use and choose your conversation scripts.
                </p>

                <div className="mb-8">
                  <h3 className="font-semibold text-sm mb-3">Starting Questions for {category.label}</h3>
                  <p className="text-xs text-muted-foreground mb-3">Select the questions you plan to ask:</p>
                  <div className="space-y-2">
                    {category.startingQuestions.map((q, i) => (
                      <button
                        key={i}
                        onClick={() => toggleQuestion(q)}
                        className="text-left w-full"
                        data-testid={`button-question-${i}`}
                      >
                        <Card className={`p-3 transition-all cursor-pointer ${
                          selectedQuestions.includes(q)
                            ? `${category.borderColor} border-2 ${category.bgColor}`
                            : "hover:shadow-sm"
                        }`}>
                          <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              selectedQuestions.includes(q)
                                ? `${category.borderColor} ${category.bgColor}`
                                : "border-muted-foreground/30"
                            }`}>
                              {selectedQuestions.includes(q) && (
                                <Check className={`h-3 w-3 ${category.color}`} />
                              )}
                            </div>
                            <span className="text-sm">"{q}"</span>
                          </div>
                        </Card>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3">
                    <Label htmlFor="custom-question" className="text-xs text-muted-foreground mb-1.5 block">Add a custom question (optional)</Label>
                    <div className="flex gap-2">
                      <input
                        id="custom-question"
                        type="text"
                        value={customQuestion}
                        onChange={(e) => setCustomQuestion(e.target.value)}
                        placeholder="Type your own question..."
                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        data-testid="input-custom-question"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && customQuestion.trim()) {
                            toggleQuestion(customQuestion.trim());
                            setCustomQuestion("");
                          }
                        }}
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          if (customQuestion.trim()) {
                            toggleQuestion(customQuestion.trim());
                            setCustomQuestion("");
                          }
                        }}
                        disabled={!customQuestion.trim()}
                        data-testid="button-add-question"
                      >
                        Add
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-semibold text-sm mb-3">Ready-to-Use Scripts</h3>
                  <p className="text-xs text-muted-foreground mb-3">Select scripts to include in your conversation plan:</p>
                  <div className="space-y-3">
                    {scripts.map((script) => (
                      <Card
                        key={script.id}
                        className={`p-4 transition-all ${
                          selectedScripts.includes(script.id)
                            ? `${script.borderColor} border-2 ${script.bgColor}`
                            : ""
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <button
                            onClick={() => toggleScript(script.id)}
                            className="flex items-center gap-2 text-left"
                            data-testid={`button-script-${script.id}`}
                          >
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              selectedScripts.includes(script.id)
                                ? `${script.borderColor} ${script.bgColor}`
                                : "border-muted-foreground/30"
                            }`}>
                              {selectedScripts.includes(script.id) && (
                                <Check className={`h-3 w-3 ${script.color}`} />
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${script.dotColor}`} />
                              <span className={`text-sm font-medium ${script.color}`}>{script.label}</span>
                            </div>
                          </button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyScript(script.text, script.id)}
                            className="shrink-0 h-7 px-2"
                            aria-label={`Copy ${script.label} script`}
                            data-testid={`button-copy-script-${script.id}`}
                          >
                            {copiedScript === script.id ? (
                              <Check className="h-3 w-3 text-emerald-500" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground italic ml-7">"{script.text}"</p>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-sm mb-3">Your Intent</h3>
                  <p className="text-xs text-muted-foreground mb-3">What is your primary intent for this conversation?</p>
                  <RadioGroup
                    value={intent}
                    onValueChange={(v) => setIntent(v as IntentType)}
                    className="grid sm:grid-cols-2 gap-3"
                  >
                    {intents.map((item) => (
                      <label
                        key={item.value}
                        className={`flex items-start gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                          intent === item.value
                            ? "border-violet-300 dark:border-violet-700 bg-violet-50/50 dark:bg-violet-950/20"
                            : "border-border hover:border-border/80"
                        }`}
                        data-testid={`radio-intent-${item.value}`}
                      >
                        <RadioGroupItem value={item.value} className="mt-0.5" />
                        <div>
                          <span className="text-sm font-medium">{item.label}</span>
                          <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-xl font-bold mb-2">Action Plan</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Document your follow-up commitments and timeline.
                </p>

                <div className="space-y-5">
                  <div>
                    <Label htmlFor="commitments" className="text-sm font-medium mb-1.5 block">Key Commitments *</Label>
                    <Textarea
                      id="commitments"
                      value={commitments}
                      onChange={(e) => setCommitments(e.target.value)}
                      placeholder="What will you commit to doing after this conversation? (e.g., Follow up on workload adjustment, Schedule EAP referral...)"
                      rows={4}
                      data-testid="textarea-commitments"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="timeline" className="text-sm font-medium mb-1.5 block">Timeline</Label>
                      <input
                        id="timeline"
                        type="text"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        placeholder="e.g. Within 48 hours"
                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        data-testid="input-timeline"
                      />
                    </div>
                    <div>
                      <Label htmlFor="next-checkin" className="text-sm font-medium mb-1.5 block">Next Check-in</Label>
                      <input
                        id="next-checkin"
                        type="text"
                        value={nextCheckIn}
                        onChange={(e) => setNextCheckIn(e.target.value)}
                        placeholder="e.g. Friday 21 March"
                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        data-testid="input-next-checkin"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="escalation-notes" className="text-sm font-medium mb-1.5 block">Escalation Notes</Label>
                    <Textarea
                      id="escalation-notes"
                      value={escalationNotes}
                      onChange={(e) => setEscalationNotes(e.target.value)}
                      placeholder="Any notes about escalation needs, HR involvement, or safety considerations..."
                      rows={3}
                      data-testid="textarea-escalation"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 4 && category && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-xl font-bold mb-2">Your Conversation Plan is Ready</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Review below and export as PDF using the button.
                </p>

                <Card className="p-6 mb-6 border-2 border-violet-200 dark:border-violet-800">
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                    <div className="flex items-center gap-3">
                      <img src={logoIcon} alt="Everperform" className="h-6 w-6" />
                      <span className="text-xs font-normal tracking-[0.15em] uppercase">Everperform</span>
                    </div>
                    <Badge className="bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300 border-violet-200 dark:border-violet-800">
                      Conversation Plan
                    </Badge>
                  </div>

                  <div className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-lg bg-muted/50">
                      <div>
                        <span className="text-xs text-muted-foreground">Employee</span>
                        <p className="text-sm font-medium" data-testid="text-review-employee">{employeeName || "Not specified"}</p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">Date Range</span>
                        <p className="text-sm font-medium" data-testid="text-review-daterange">{dateRange || "Not specified"}</p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">Signal Category</span>
                        <p className="text-sm font-medium" data-testid="text-review-category">{category.label}</p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">Trend</span>
                        <p className="text-sm font-medium capitalize" data-testid="text-review-trend">{trend}</p>
                      </div>
                    </div>

                    {verbatimComments && (
                      <div className="p-4 rounded-lg bg-muted/50">
                        <span className="text-xs text-muted-foreground">Verbatim Comments</span>
                        <p className="text-sm mt-1 italic">"{verbatimComments}"</p>
                      </div>
                    )}

                    <div className={`p-4 rounded-lg ${severityInfo[severity].bgColor} ${severityInfo[severity].borderColor} border`}>
                      <div className="flex items-center gap-2">
                        {(() => { const Icon = severityInfo[severity].icon; return <Icon className={`h-4 w-4 ${severityInfo[severity].color}`} />; })()}
                        <span className={`font-semibold text-sm ${severityInfo[severity].color}`} data-testid="text-review-severity">{severityInfo[severity].label}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-xs text-muted-foreground">Intent</span>
                      <p className="text-sm font-medium mt-1">{intents.find((i) => i.value === intent)?.label}</p>
                    </div>

                    <div>
                      <span className="text-xs text-muted-foreground">Questions to Ask</span>
                      <ul className="mt-1 space-y-1">
                        {selectedQuestions.map((q, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <MessageSquare className="h-3 w-3 text-violet-500 shrink-0 mt-1" />
                            "{q}"
                          </li>
                        ))}
                      </ul>
                    </div>

                    {selectedScripts.length > 0 && (
                      <div>
                        <span className="text-xs text-muted-foreground">Scripts</span>
                        <div className="mt-1 space-y-2">
                          {scripts.filter((s) => selectedScripts.includes(s.id)).map((script) => (
                            <div key={script.id} className={`p-3 rounded-lg ${script.bgColor} ${script.borderColor} border`}>
                              <span className={`text-xs font-medium ${script.color}`}>{script.label}</span>
                              <p className="text-sm mt-1 italic">"{script.text}"</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-3 border-t">
                      <span className="text-xs text-muted-foreground">Action Plan</span>
                      <div className="mt-2 space-y-2">
                        <div>
                          <span className="text-xs font-medium">Commitments</span>
                          <p className="text-sm whitespace-pre-line">{commitments}</p>
                        </div>
                        {timeline && (
                          <div>
                            <span className="text-xs font-medium">Timeline</span>
                            <p className="text-sm">{timeline}</p>
                          </div>
                        )}
                        {nextCheckIn && (
                          <div>
                            <span className="text-xs font-medium">Next Check-in</span>
                            <p className="text-sm">{nextCheckIn}</p>
                          </div>
                        )}
                        {escalationNotes && (
                          <div>
                            <span className="text-xs font-medium">Escalation Notes</span>
                            <p className="text-sm">{escalationNotes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>

                <div className="flex justify-center">
                  <Button
                    size="lg"
                    onClick={handlePrint}
                    className="gap-2 bg-violet-600 hover:bg-violet-700 text-white"
                    data-testid="button-export-pdf"
                  >
                    <Printer className="h-4 w-4" />
                    Export as PDF
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
              disabled={currentStep === 0}
              className="gap-1"
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            {currentStep < 4 && (
              <Button
                onClick={() => setCurrentStep((s) => Math.min(4, s + 1))}
                disabled={!canProceed()}
                className="gap-1"
                data-testid="button-next"
              >
                {currentStep === 3 ? "Review Plan" : "Continue"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="hidden print:block p-8">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-violet-600">
            <img src={logoIcon} alt="Everperform" className="h-8 w-8" />
            <div>
              <span className="text-sm font-normal tracking-[0.15em] uppercase">Everperform</span>
              <span className="text-sm text-muted-foreground ml-3">Manager's Signal Toolkit — Conversation Plan</span>
            </div>
          </div>

          {category && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div><span className="text-xs text-gray-500">Employee:</span> <span className="text-sm font-medium ml-1">{employeeName || "—"}</span></div>
                <div><span className="text-xs text-gray-500">Date Range:</span> <span className="text-sm font-medium ml-1">{dateRange || "—"}</span></div>
                <div><span className="text-xs text-gray-500">Category:</span> <span className="text-sm font-medium ml-1">{category.label}</span></div>
                <div><span className="text-xs text-gray-500">Trend:</span> <span className="text-sm font-medium ml-1 capitalize">{trend}</span></div>
              </div>

              {verbatimComments && (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <span className="text-xs text-gray-500">Comments:</span>
                  <p className="text-sm italic mt-1">"{verbatimComments}"</p>
                </div>
              )}

              <div className="p-3 rounded-lg border-2 border-gray-300">
                <span className="text-sm font-bold">{severityInfo[severity].label}</span>
                <span className="text-xs text-gray-500 ml-2">{severityInfo[severity].desc}</span>
              </div>

              <div>
                <span className="text-xs text-gray-500">Intent:</span>
                <span className="text-sm font-medium ml-1">{intents.find((i) => i.value === intent)?.label}</span>
              </div>

              <div>
                <h3 className="text-sm font-bold mb-2">Questions to Ask</h3>
                <ul className="space-y-1">
                  {selectedQuestions.map((q, i) => (
                    <li key={i} className="text-sm pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-violet-400 before:rounded-full">"{q}"</li>
                  ))}
                </ul>
              </div>

              {selectedScripts.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold mb-2">Scripts</h3>
                  {scripts.filter((s) => selectedScripts.includes(s.id)).map((script) => (
                    <div key={script.id} className="mb-3 p-3 bg-gray-50 rounded-lg">
                      <span className="text-xs font-bold">{script.label}</span>
                      <p className="text-sm italic mt-1">"{script.text}"</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t-2 pt-4">
                <h3 className="text-sm font-bold mb-2">Action Plan</h3>
                <div className="space-y-2">
                  <div><span className="text-xs text-gray-500">Commitments:</span><p className="text-sm whitespace-pre-line">{commitments}</p></div>
                  {timeline && <div><span className="text-xs text-gray-500">Timeline:</span> <span className="text-sm">{timeline}</span></div>}
                  {nextCheckIn && <div><span className="text-xs text-gray-500">Next Check-in:</span> <span className="text-sm">{nextCheckIn}</span></div>}
                  {escalationNotes && <div><span className="text-xs text-gray-500">Escalation Notes:</span><p className="text-sm">{escalationNotes}</p></div>}
                </div>
              </div>

              <div className="text-xs text-gray-400 pt-4 border-t">
                Generated by Everperform Manager's Signal Toolkit | Confidential
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
