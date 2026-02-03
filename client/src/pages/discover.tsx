import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Building2, 
  UserCheck,
  TrendingUp,
  Heart,
  Shield,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Target,
  BarChart3,
  Brain,
  Activity,
  Eye,
  Scale,
  Briefcase,
  AlertTriangle,
  Lightbulb,
  Network,
  Zap
} from "lucide-react";
import { Link } from "wouter";

type Persona = "hr-leader" | "board-director" | "people-manager" | null;
type JourneyStep = "selection" | "pillar-1" | "pillar-2" | "pillar-3" | "convergence";

interface PersonaData {
  id: Persona;
  title: string;
  subtitle: string;
  icon: typeof Users;
  color: string;
  gradient: string;
  pillars: {
    title: string;
    icon: typeof TrendingUp;
    challenge: string;
    insight: string;
    solution: string;
    metrics: string[];
  }[];
  purpose: string;
}

const personas: Record<Exclude<Persona, null>, PersonaData> = {
  "hr-leader": {
    id: "hr-leader",
    title: "HR Leader",
    subtitle: "Chief People Officer, HR Director, Head of People & Culture",
    icon: Users,
    color: "text-violet-500",
    gradient: "from-violet-500/20 to-purple-500/20",
    pillars: [
      {
        title: "Talent Optimization",
        icon: TrendingUp,
        challenge: "You're expected to drive productivity, but lack visibility into what's actually impacting performance across teams.",
        insight: "Traditional performance metrics only tell part of the story. Without understanding the wellbeing and compliance context, interventions miss the mark.",
        solution: "Everperform's Performance Intelligence surfaces hidden patterns—connecting output data with engagement signals and workload indicators to reveal actionable insights.",
        metrics: ["Team productivity trends", "Skill utilization rates", "Performance trajectory predictions"]
      },
      {
        title: "Employee Experience",
        icon: Heart,
        challenge: "Wellbeing initiatives feel disconnected from business outcomes, making it hard to justify investment and measure impact.",
        insight: "Wellbeing isn't separate from performance—it's foundational. Organizations that understand this connection outperform those that don't.",
        solution: "Everperform's Wellbeing Intelligence links sentiment data to performance outcomes, proving ROI and enabling targeted interventions before problems escalate.",
        metrics: ["Engagement correlation scores", "Burnout risk indicators", "Intervention effectiveness rates"]
      },
      {
        title: "Risk Mitigation",
        icon: Shield,
        challenge: "Compliance feels like a checkbox exercise rather than a strategic advantage. WHS requirements create administrative burden without clear connection to culture.",
        insight: "Compliance and culture are two sides of the same coin. When done right, compliance builds trust and protects your people.",
        solution: "Everperform's Compliance Intelligence automates obligations while surfacing psychosocial risks, turning compliance from cost center to competitive advantage.",
        metrics: ["Compliance automation rate", "Psychosocial risk scores", "Incident prevention metrics"]
      }
    ],
    purpose: "You see the full picture of your people—and you need tools that connect the dots between performance, wellbeing, and compliance to drive strategic decisions."
  },
  "board-director": {
    id: "board-director",
    title: "Board Director",
    subtitle: "Non-Executive Director, Board Member, Audit Committee Chair",
    icon: Building2,
    color: "text-blue-500",
    gradient: "from-blue-500/20 to-cyan-500/20",
    pillars: [
      {
        title: "Strategic Oversight",
        icon: Eye,
        challenge: "You need visibility into workforce dynamics that drive enterprise value, but current reporting lacks the depth and integration you need.",
        insight: "Workforce risk is often invisible until it becomes a crisis. Leading boards are demanding proactive, data-driven insights.",
        solution: "Everperform's Performance Intelligence delivers board-ready dashboards that connect workforce metrics to strategic outcomes and enterprise value.",
        metrics: ["Workforce productivity index", "Human capital ROI", "Strategic alignment scores"]
      },
      {
        title: "Governance Accountability",
        icon: Scale,
        challenge: "Psychosocial hazards and wellbeing risks are governance priorities, but you lack the data to fulfill your duty of care obligations.",
        insight: "Regulatory focus on psychosocial safety is intensifying. Directors who can demonstrate proactive management will differentiate their organizations.",
        solution: "Everperform's Wellbeing Intelligence provides governance-grade reporting on psychosocial risks, enabling informed oversight and demonstrable accountability.",
        metrics: ["Psychosocial governance scores", "Wellbeing trend analysis", "Risk mitigation evidence"]
      },
      {
        title: "Regulatory Compliance",
        icon: Briefcase,
        challenge: "WHS regulations are becoming more complex, with personal liability implications. You need assurance that obligations are being met.",
        insight: "Compliance isn't just about avoiding penalties—it's about protecting people and building sustainable organizational performance.",
        solution: "Everperform's Compliance Intelligence delivers executive-level compliance dashboards with audit trails, ensuring you have the evidence to demonstrate due diligence.",
        metrics: ["Regulatory compliance status", "Audit readiness scores", "Due diligence documentation"]
      }
    ],
    purpose: "You're accountable for governance and oversight—and you need a single source of truth that connects workforce wellbeing to enterprise performance and risk."
  },
  "people-manager": {
    id: "people-manager",
    title: "People Manager",
    subtitle: "Team Lead, Department Manager, Operations Manager",
    icon: UserCheck,
    color: "text-emerald-500",
    gradient: "from-emerald-500/20 to-teal-500/20",
    pillars: [
      {
        title: "Team Productivity",
        icon: Target,
        challenge: "You're accountable for team output but lack real-time visibility into what's helping or hindering your team's performance.",
        insight: "Performance isn't just about working harder—it's about working smarter. Understanding team dynamics unlocks sustainable productivity.",
        solution: "Everperform's Performance Intelligence gives you real-time team dashboards with AI-powered recommendations, helping you coach effectively and remove blockers.",
        metrics: ["Team velocity metrics", "Collaboration patterns", "Capacity utilization"]
      },
      {
        title: "Team Health",
        icon: Activity,
        challenge: "You want to support your team's wellbeing but struggle to identify who needs help before they burn out or disengage.",
        insight: "Early intervention is everything. By the time someone raises their hand, they're often already considering leaving.",
        solution: "Everperform's Wellbeing Intelligence provides early warning signals and conversation starters, empowering you to support your team proactively.",
        metrics: ["Team engagement pulse", "Stress indicators", "Support conversation prompts"]
      },
      {
        title: "Duty of Care",
        icon: AlertTriangle,
        challenge: "You have compliance responsibilities but feel unsupported in understanding and meeting your WHS obligations as a frontline leader.",
        insight: "Managers are the frontline of safety culture. When empowered with the right tools, you become a crucial protective factor.",
        solution: "Everperform's Compliance Intelligence provides manager-specific guidance and checklists, helping you fulfill your duty of care with confidence.",
        metrics: ["Team safety check-ins", "Hazard response times", "Compliance task completion"]
      }
    ],
    purpose: "You're closest to your people—and you need practical tools that help you balance productivity with wellbeing while meeting your duty of care obligations."
  }
};

const stepLabels = ["Select Your Role", "Pillar 1", "Pillar 2", "Pillar 3", "The Connection"];

export default function Discover() {
  usePageMeta({
    title: "Discover Your Path | Everperform",
    description: "Explore workforce intelligence from your unique stakeholder perspective. Choose your role and discover how Performance, Wellbeing, and Compliance connect through the EP Score.",
    canonical: "https://everperform.com/discover",
    ogTitle: "Discover Your Path to Workforce Intelligence",
    ogDescription: "An interactive journey through the three pillars of workforce intelligence, tailored to HR Leaders, Board Directors, and People Managers.",
  });

  const [selectedPersona, setSelectedPersona] = useState<Persona>(null);
  const [currentStep, setCurrentStep] = useState<JourneyStep>("selection");
  const [completedPillars, setCompletedPillars] = useState<number[]>([]);
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const handlePersonaSelect = (persona: Persona) => {
    setSelectedPersona(persona);
    setCurrentStep("pillar-1");
    setCompletedPillars([]);
  };

  const handleNextStep = () => {
    if (currentStep === "pillar-1") {
      setCompletedPillars([...completedPillars, 0]);
      setCurrentStep("pillar-2");
    } else if (currentStep === "pillar-2") {
      setCompletedPillars([...completedPillars, 1]);
      setCurrentStep("pillar-3");
    } else if (currentStep === "pillar-3") {
      setCompletedPillars([...completedPillars, 2]);
      setCurrentStep("convergence");
    }
  };

  const handlePrevStep = () => {
    if (currentStep === "pillar-1") {
      setSelectedPersona(null);
      setCurrentStep("selection");
    } else if (currentStep === "pillar-2") {
      setCurrentStep("pillar-1");
    } else if (currentStep === "pillar-3") {
      setCurrentStep("pillar-2");
    } else if (currentStep === "convergence") {
      setCurrentStep("pillar-3");
    }
  };

  const handleRestart = () => {
    setSelectedPersona(null);
    setCurrentStep("selection");
    setCompletedPillars([]);
  };

  const getCurrentPillarIndex = () => {
    if (currentStep === "pillar-1") return 0;
    if (currentStep === "pillar-2") return 1;
    if (currentStep === "pillar-3") return 2;
    return -1;
  };

  const getStepIndex = () => {
    const steps: JourneyStep[] = ["selection", "pillar-1", "pillar-2", "pillar-3", "convergence"];
    return steps.indexOf(currentStep);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main ref={sectionRef} className="pt-20 relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 pointer-events-none"
          style={{ y: backgroundY }}
        >
          <div className="absolute top-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/3 rounded-full blur-3xl" />
        </motion.div>

        <div className="container px-4 md:px-6 py-12 relative">
          <ProgressIndicator currentStep={getStepIndex()} totalSteps={5} labels={stepLabels} />
          
          <AnimatePresence mode="wait">
            {currentStep === "selection" && (
              <PersonaSelection 
                key="selection"
                onSelect={handlePersonaSelect} 
              />
            )}
            
            {(currentStep === "pillar-1" || currentStep === "pillar-2" || currentStep === "pillar-3") && selectedPersona && (
              <PillarJourney
                key={currentStep}
                persona={personas[selectedPersona]}
                pillarIndex={getCurrentPillarIndex()}
                onNext={handleNextStep}
                onPrev={handlePrevStep}
                completedPillars={completedPillars}
              />
            )}
            
            {currentStep === "convergence" && selectedPersona && (
              <ConvergenceReveal
                key="convergence"
                selectedPersona={personas[selectedPersona]}
                onRestart={handleRestart}
              />
            )}
          </AnimatePresence>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

function ProgressIndicator({ currentStep, totalSteps, labels }: { currentStep: number; totalSteps: number; labels: string[] }) {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-center gap-2 mb-4">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <div key={index} className="flex items-center">
            <motion.div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                index < currentStep 
                  ? "bg-primary text-primary-foreground" 
                  : index === currentStep 
                    ? "bg-primary/20 text-primary border-2 border-primary" 
                    : "bg-muted text-muted-foreground"
              }`}
              initial={{ scale: 0.8 }}
              animate={{ scale: index === currentStep ? 1.1 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {index < currentStep ? <CheckCircle2 className="w-5 h-5" /> : index + 1}
            </motion.div>
            {index < totalSteps - 1 && (
              <div className={`w-8 md:w-16 h-1 mx-1 rounded transition-colors ${
                index < currentStep ? "bg-primary" : "bg-muted"
              }`} />
            )}
          </div>
        ))}
      </div>
      <p className="text-center text-sm text-muted-foreground">{labels[currentStep]}</p>
    </div>
  );
}

function PersonaSelection({ onSelect }: { onSelect: (persona: Persona) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto"
    >
      <div className="text-center mb-12">
        <Badge variant="outline" className="mb-4 border-primary/30">
          <Sparkles className="mr-2 h-3 w-3" />
          Interactive Journey
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text" data-testid="text-discover-heading">
          Discover Your Path to Workforce Intelligence
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Every stakeholder has unique priorities—but they all connect through a shared need for performance, wellbeing, and compliance. 
          Choose your role to begin your personalized journey.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {Object.values(personas).map((persona, index) => (
          <motion.div
            key={persona.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card 
              className="group cursor-pointer hover-elevate h-full transition-all duration-300 hover:border-primary/50"
              onClick={() => onSelect(persona.id)}
              data-testid={`card-persona-${persona.id}`}
            >
              <CardContent className="p-6 h-full flex flex-col">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${persona.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <persona.icon className={`w-8 h-8 ${persona.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{persona.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-grow">{persona.subtitle}</p>
                <div className="flex items-center text-sm font-medium text-primary group-hover:translate-x-1 transition-transform">
                  Start Your Journey <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.p 
        className="text-center text-sm text-muted-foreground mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Each journey explores the three pillars of workforce intelligence from your unique perspective.
      </motion.p>
    </motion.div>
  );
}

function PillarJourney({ 
  persona, 
  pillarIndex, 
  onNext, 
  onPrev,
  completedPillars 
}: { 
  persona: PersonaData; 
  pillarIndex: number; 
  onNext: () => void; 
  onPrev: () => void;
  completedPillars: number[];
}) {
  const pillar = persona.pillars[pillarIndex];
  const pillarColors = ["from-violet-500 to-purple-600", "from-rose-500 to-pink-600", "from-blue-500 to-cyan-600"];
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${persona.gradient} flex items-center justify-center`}>
          <persona.icon className={`w-6 h-6 ${persona.color}`} />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{persona.title}'s Journey</p>
          <h2 className="text-2xl font-bold">Pillar {pillarIndex + 1}: {pillar.title}</h2>
        </div>
      </div>

      <div className="grid gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="overflow-hidden">
            <div className={`h-2 bg-gradient-to-r ${pillarColors[pillarIndex]}`} />
            <CardContent className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillarColors[pillarIndex]} flex items-center justify-center flex-shrink-0`}>
                  <pillar.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <Badge variant="outline" className="mb-2">The Challenge</Badge>
                  <p className="text-lg">{pillar.challenge}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <Badge variant="secondary" className="mb-2">The Insight</Badge>
                  <p className="text-lg">{pillar.insight}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-emerald-500/20 bg-emerald-500/5">
            <CardContent className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <Badge className="mb-2 bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-emerald-500/30">The Solution</Badge>
                  <p className="text-lg">{pillar.solution}</p>
                </div>
              </div>
              
              <div className="pl-16">
                <p className="text-sm font-medium text-muted-foreground mb-3">Key Metrics You'll Access:</p>
                <div className="flex flex-wrap gap-2">
                  {pillar.metrics.map((metric, i) => (
                    <Badge key={i} variant="outline" className="bg-background">
                      <BarChart3 className="w-3 h-3 mr-1" />
                      {metric}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div 
        className="flex justify-between items-center mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Button variant="ghost" onClick={onPrev} data-testid="button-journey-prev">
          <ArrowLeft className="mr-2 w-4 h-4" />
          {pillarIndex === 0 ? "Choose Different Role" : "Previous Pillar"}
        </Button>
        
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div 
              key={i} 
              className={`w-3 h-3 rounded-full transition-colors ${
                completedPillars.includes(i) 
                  ? "bg-primary" 
                  : i === pillarIndex 
                    ? "bg-primary/50" 
                    : "bg-muted"
              }`} 
            />
          ))}
        </div>

        <Button onClick={onNext} data-testid="button-journey-next">
          {pillarIndex === 2 ? "See The Connection" : "Next Pillar"}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </motion.div>
    </motion.div>
  );
}

function ConvergenceReveal({ selectedPersona, onRestart }: { selectedPersona: PersonaData; onRestart: () => void }) {
  const otherPersonas = Object.values(personas).filter(p => p.id !== selectedPersona.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto"
    >
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <Badge variant="outline" className="mb-4 border-primary/30">
            <Network className="mr-2 h-3 w-3" />
            The Connection
          </Badge>
        </motion.div>
        
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Different Perspectives. Shared Truth. One Platform.
        </motion.h2>
        
        <motion.p 
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          You've explored the three pillars from your perspective as a <span className="text-primary font-medium">{selectedPersona.title}</span>. 
          Now see how your journey connects with others across your organization.
        </motion.p>
      </div>

      {/* Orbital Convergence Visualization */}
      <div className="relative py-20 md:py-28" data-testid="convergence-orbital">
        {/* Outer Connection Ring - Animated */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] md:w-[480px] md:h-[480px] rounded-full border-2 border-dashed border-primary/20"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: 360 }}
          transition={{ 
            scale: { duration: 0.8, delay: 0.3 },
            rotate: { duration: 60, repeat: Infinity, ease: "linear" }
          }}
        />
        
        {/* Middle Ring with Pulse */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] md:w-[360px] md:h-[360px] rounded-full border border-primary/30"
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ 
            scale: { duration: 3, repeat: Infinity },
          }}
        />
        
        {/* Data Flow Particles - Animated dots flowing to center */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute left-1/2 top-1/2 w-3 h-3 rounded-full bg-gradient-to-r from-primary to-accent"
            initial={{ 
              x: Math.cos((i * 120 - 90) * Math.PI / 180) * 200,
              y: Math.sin((i * 120 - 90) * Math.PI / 180) * 200,
              scale: 0.5,
              opacity: 0
            }}
            animate={{
              x: [
                Math.cos((i * 120 - 90) * Math.PI / 180) * 200,
                0
              ],
              y: [
                Math.sin((i * 120 - 90) * Math.PI / 180) * 200,
                0
              ],
              scale: [0.5, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.7,
              ease: "easeInOut"
            }}
            style={{ marginLeft: "-6px", marginTop: "-6px" }}
          />
        ))}
        
        {/* Central EP Score Hub */}
        <motion.div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 md:w-48 md:h-48 z-20"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1, delay: 0.4 }}
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 via-purple-500 to-blue-500 blur-xl opacity-40" />
          
          {/* Main Hub */}
          <div className="relative w-full h-full rounded-full bg-gradient-to-br from-violet-500 via-purple-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-violet-500/40">
            {/* Pulse Rings */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-white/30"
              animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-white/20"
              animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
            
            <div className="text-center text-white relative z-10">
              <Brain className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-2" />
              <span className="text-lg md:text-2xl font-bold block">EP Score</span>
              <p className="text-xs md:text-sm opacity-80">Unified Intelligence</p>
            </div>
          </div>
        </motion.div>

        {/* Stakeholder Nodes - Positioned around the hub */}
        {Object.values(personas).map((persona, index) => {
          const isSelected = persona.id === selectedPersona.id;
          const angle = (index * 120 - 90) * (Math.PI / 180);
          const radius = 160; // Distance from center on mobile
          const radiusMd = 220; // Distance from center on desktop
          const delay = 0.6 + index * 0.15;
          
          // Connection line SVG path
          const lineEndX = Math.cos(angle) * 80;
          const lineEndY = Math.sin(angle) * 80;
          
          return (
            <motion.div
              key={persona.id}
              className="absolute left-1/2 top-1/2 z-10"
              style={{
                transform: `translate(-50%, -50%) translate(${Math.cos(angle) * radius}px, ${Math.sin(angle) * radius}px)`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay, type: "spring" }}
            >
              {/* Connection Line to Center */}
              <motion.div
                className="absolute left-1/2 top-1/2 -z-10"
                style={{
                  width: radius + 20,
                  height: "3px",
                  background: `linear-gradient(to right, ${isSelected ? "rgb(139, 92, 246)" : "rgb(139, 92, 246, 0.3)"}, transparent)`,
                  transformOrigin: "left center",
                  transform: `rotate(${(angle * 180 / Math.PI) + 180}deg)`,
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: delay + 0.3, duration: 0.5 }}
              />
              
              {/* Stakeholder Card */}
              <div 
                className={`relative w-28 md:w-40 ${isSelected ? "scale-110" : ""} transition-transform`}
                style={{ transform: "translate(-50%, -50%)" }}
              >
                <Card className={`${isSelected ? "border-primary shadow-xl shadow-primary/30 ring-2 ring-primary/20" : "border-border/50"} backdrop-blur-sm bg-card/90`}>
                  <CardContent className="p-3 md:p-4 text-center">
                    {/* Icon with glow for selected */}
                    <div className="relative mx-auto mb-2">
                      {isSelected && (
                        <motion.div
                          className={`absolute inset-0 rounded-xl bg-gradient-to-br ${persona.gradient} blur-lg opacity-50`}
                          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.3, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                      <div className={`relative w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${persona.gradient} flex items-center justify-center mx-auto`}>
                        <persona.icon className={`w-6 h-6 md:w-7 md:h-7 ${persona.color}`} />
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-xs md:text-sm mb-1">{persona.title}</h3>
                    {isSelected && (
                      <Badge variant="secondary" className="text-[10px] md:text-xs">Your Journey</Badge>
                    )}
                  </CardContent>
                </Card>
                
                {/* Need/Insight Label */}
                <motion.div
                  className="mt-2 text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: delay + 0.4 }}
                >
                  <p className="text-[10px] md:text-xs text-muted-foreground leading-tight px-1">
                    {index === 0 && "Strategic Oversight"}
                    {index === 1 && "Governance & Trust"}
                    {index === 2 && "Team Connection"}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
        
        {/* Three Pillars Orbiting Icons */}
        {[
          { icon: TrendingUp, color: "text-violet-500", bg: "bg-violet-500/20", label: "Performance", angle: 30 },
          { icon: Heart, color: "text-rose-500", bg: "bg-rose-500/20", label: "Wellbeing", angle: 150 },
          { icon: Shield, color: "text-blue-500", bg: "bg-blue-500/20", label: "Compliance", angle: 270 },
        ].map((pillar, index) => {
          const PillarIcon = pillar.icon;
          const angle = pillar.angle * (Math.PI / 180);
          const radius = 100;
          
          return (
            <motion.div
              key={pillar.label}
              className="absolute left-1/2 top-1/2 z-30"
              style={{
                transform: `translate(-50%, -50%) translate(${Math.cos(angle) * radius}px, ${Math.sin(angle) * radius}px)`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1 + index * 0.15, type: "spring" }}
            >
              <motion.div
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full ${pillar.bg} flex items-center justify-center shadow-lg border border-white/10`}
                animate={{ 
                  y: [0, -4, 0],
                }}
                transition={{ 
                  duration: 2 + index * 0.3, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <PillarIcon className={`w-5 h-5 md:w-6 md:h-6 ${pillar.color}`} />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Unified Message Section */}
      <motion.div
        className="mt-4 space-y-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
      >
        <Card className="border-primary/30 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 overflow-hidden relative">
          {/* Subtle animated background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5"
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            style={{ backgroundSize: "200% 200%" }}
          />
          
          <CardContent className="p-6 md:p-8 relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Where Data Meets Human Need</h3>
                <p className="text-sm text-muted-foreground">The Everperform Difference</p>
              </div>
            </div>
            
            <p className="text-muted-foreground mb-6">
              Each stakeholder brings unique demands—HR needs strategic insight, executives need governance clarity, 
              and managers balance workflows with wellbeing. Everperform becomes the shared unifying point where:
            </p>
            
            {/* Visual Connection Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <motion.div 
                className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border/50"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-violet-500/5 flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-6 h-6 text-violet-500" />
                </div>
                <div>
                  <p className="font-medium text-sm">Data-Driven Insights</p>
                  <p className="text-xs text-muted-foreground">Objective truth across all levels</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border/50"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/20 to-rose-500/5 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <p className="font-medium text-sm">Employee Experience</p>
                  <p className="text-xs text-muted-foreground">Human need at the center</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border/50"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center flex-shrink-0">
                  <Network className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="font-medium text-sm">Connected Context</p>
                  <p className="text-xs text-muted-foreground">Change navigated together</p>
                </div>
              </motion.div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="outline" onClick={onRestart} data-testid="button-restart-journey">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Explore Another Perspective
          </Button>
          <Link href="/demo">
            <Button size="lg" data-testid="button-convergence-demo">
              Book a Demo
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
