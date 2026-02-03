import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  Users,
  Target,
  Shield,
  Brain,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  Calendar,
  TrendingUp,
  MessageSquare,
  BarChart3,
  Heart,
  Eye,
  Zap,
  Award,
  Building2,
  UserCheck,
  Briefcase,
  GraduationCap,
  LineChart,
  Handshake,
  ShieldCheck,
  Lightbulb,
  Settings,
  Play,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface Phase {
  id: string;
  week: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  activities: string[];
  milestones: string[];
}

interface StakeholderValue {
  stakeholder: string;
  icon: React.ElementType;
  color: string;
  values: { phase: string; outcome: string }[];
}

const phases: Phase[] = [
  {
    id: "discovery",
    week: "Week 1-2",
    title: "Discovery & Setup",
    subtitle: "Foundation Building",
    icon: Settings,
    color: "from-blue-500 to-cyan-500",
    activities: [
      "Platform configuration & integration",
      "Data source connections established",
      "Initial baseline metrics captured",
      "Stakeholder mapping completed"
    ],
    milestones: [
      "Platform live with data flowing",
      "Leadership alignment session",
      "Communication plan finalized"
    ]
  },
  {
    id: "awareness",
    week: "Week 3-4",
    title: "Awareness & Education",
    subtitle: "Building Understanding",
    icon: GraduationCap,
    color: "from-violet-500 to-purple-500",
    activities: [
      "Executive leadership briefings",
      "Manager training workshops",
      "Signal interpretation guides",
      "Trust-building communication"
    ],
    milestones: [
      "All managers trained on signals",
      "Blind spot awareness sessions",
      "Feedback culture foundation"
    ]
  },
  {
    id: "activation",
    week: "Week 5-8",
    title: "Activation & Practice",
    subtitle: "Guided Implementation",
    icon: Play,
    color: "from-emerald-500 to-teal-500",
    activities: [
      "First signal reviews with coaching",
      "Manager-employee conversations begin",
      "Action planning frameworks",
      "Early wins identification"
    ],
    milestones: [
      "First transparent feedback cycles",
      "Manager accountability visible",
      "Employee trust indicators rising"
    ]
  },
  {
    id: "embedding",
    week: "Month 3-4",
    title: "Embedding & Optimization",
    subtitle: "Behavioral Integration",
    icon: Handshake,
    color: "from-amber-500 to-orange-500",
    activities: [
      "Continuous signal refinement",
      "Advanced coaching for leaders",
      "Team-level insights unlocked",
      "Wellbeing interventions active"
    ],
    milestones: [
      "Sustainable performance patterns",
      "Proactive manager support",
      "Reduced friction in feedback"
    ]
  },
  {
    id: "mastery",
    week: "Month 5-6+",
    title: "Mastery & Scale",
    subtitle: "Organizational Trust",
    icon: Award,
    color: "from-rose-500 to-pink-500",
    activities: [
      "Self-sustaining feedback culture",
      "Predictive insights driving action",
      "Compliance automation embedded",
      "Continuous improvement cycles"
    ],
    milestones: [
      "Organisational trust established",
      "EP Score trending positive",
      "Full ROI realization"
    ]
  }
];

const stakeholderValues: StakeholderValue[] = [
  {
    stakeholder: "HR Leaders",
    icon: Users,
    color: "bg-violet-500/20 text-violet-400 border-violet-500/30",
    values: [
      { phase: "discovery", outcome: "Single source of workforce truth" },
      { phase: "awareness", outcome: "Data-driven culture narrative" },
      { phase: "activation", outcome: "Visible manager engagement" },
      { phase: "embedding", outcome: "Predictive intervention capability" },
      { phase: "mastery", outcome: "Strategic workforce intelligence" }
    ]
  },
  {
    stakeholder: "Executive Leaders",
    icon: Building2,
    color: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    values: [
      { phase: "discovery", outcome: "Board-ready compliance visibility" },
      { phase: "awareness", outcome: "Risk awareness across org" },
      { phase: "activation", outcome: "Real-time performance insights" },
      { phase: "embedding", outcome: "Reduced psychosocial risk exposure" },
      { phase: "mastery", outcome: "Sustainable competitive advantage" }
    ]
  },
  {
    stakeholder: "People Managers",
    icon: UserCheck,
    color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    values: [
      { phase: "discovery", outcome: "Clear expectations established" },
      { phase: "awareness", outcome: "Blind spot awareness & coaching" },
      { phase: "activation", outcome: "Actionable team insights" },
      { phase: "embedding", outcome: "Confident, timely conversations" },
      { phase: "mastery", outcome: "Trusted leader reputation" }
    ]
  },
  {
    stakeholder: "Employees",
    icon: Heart,
    color: "bg-rose-500/20 text-rose-400 border-rose-500/30",
    values: [
      { phase: "discovery", outcome: "Voice in the system" },
      { phase: "awareness", outcome: "Understanding the 'why'" },
      { phase: "activation", outcome: "Manager responsiveness visible" },
      { phase: "embedding", outcome: "Feeling heard & supported" },
      { phase: "mastery", outcome: "Trust in leadership & org" }
    ]
  }
];

const changeConsiderations = [
  {
    title: "Psychological Safety First",
    description: "Create safe spaces for honest feedback without fear of retribution. Transparency works only when trust is established.",
    icon: Shield
  },
  {
    title: "Manager Coaching Priority",
    description: "Invest heavily in coaching managers to receive and act on signals constructively, especially those with blind spots.",
    icon: Lightbulb
  },
  {
    title: "Celebrate Visible Action",
    description: "Publicly recognize managers who respond well to feedback, creating positive role models for the organization.",
    icon: Award
  },
  {
    title: "Gradual Signal Introduction",
    description: "Start with less sensitive signals and progressively introduce more challenging feedback as trust builds.",
    icon: TrendingUp
  }
];

export default function ImplementationJourney() {
  usePageMeta({
    title: "Implementation Journey | Everperform",
    description: "Discover the change management process for deploying Everperform. A visual timeline showing milestones, activities, and stakeholder value across weeks and months.",
    canonical: "https://everperform.com/implementation-journey",
    ogTitle: "Everperform Implementation Journey",
    ogDescription: "The roadmap to organizational trust through transparent performance intelligence. See how stakeholders benefit at every stage.",
  });

  const [activePhase, setActivePhase] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const nextPhase = () => {
    setActivePhase((prev) => (prev < phases.length - 1 ? prev + 1 : prev));
  };

  const prevPhase = () => {
    setActivePhase((prev) => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <div className="min-h-screen flex flex-col bg-background" ref={containerRef}>
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <motion.div 
          className="absolute inset-0 -z-10"
          style={{ y: backgroundY }}
        >
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
        </motion.div>

        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="mb-4" variant="outline">
              <Sparkles className="w-3 h-3 mr-1" />
              Change Management Roadmap
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              The Journey to{" "}
              <span className="bg-gradient-to-r from-primary via-violet-500 to-accent bg-clip-text text-transparent">
                Organisational Trust
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Everperform's transparent pulsing methodology requires thoughtful change management. 
              Explore the timeline of activities, milestones, and the value each stakeholder receives 
              as your organisation transforms.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Visual Iconographic Timeline */}
      <section className="py-12 relative overflow-hidden" data-testid="visual-timeline-section">
        <div className="container mx-auto px-4">
          {/* Timeline Track with Icons */}
          <div className="relative max-w-5xl mx-auto">
            {/* Background Track */}
            <div className="absolute top-1/2 left-0 right-0 h-2 bg-muted/50 rounded-full -translate-y-1/2" />
            
            {/* Animated Progress Fill */}
            <motion.div
              className="absolute top-1/2 left-0 h-2 bg-gradient-to-r from-primary via-violet-500 to-accent rounded-full -translate-y-1/2"
              initial={{ width: "0%" }}
              animate={{ width: `${(activePhase / (phases.length - 1)) * 100}%` }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              data-testid="timeline-progress-bar"
            />
            
            {/* Milestone Icons */}
            <div className="relative flex justify-between items-center py-8">
              {phases.map((phase, index) => {
                const PhaseIcon = phase.icon;
                const isActive = index === activePhase;
                const isPast = index < activePhase;
                const isFuture = index > activePhase;
                
                return (
                  <motion.button
                    key={phase.id}
                    onClick={() => setActivePhase(index)}
                    className="relative flex flex-col items-center group focus:outline-none"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    aria-label={`Go to ${phase.title} phase`}
                    data-testid={`icon-milestone-${phase.id}`}
                  >
                    {/* Glow Effect for Active */}
                    {isActive && (
                      <motion.div
                        className={`absolute inset-0 -m-4 rounded-full bg-gradient-to-br ${phase.color} opacity-30 blur-xl`}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.2, opacity: 0.4 }}
                        transition={{ duration: 0.5 }}
                      />
                    )}
                    
                    {/* Icon Container */}
                    <motion.div
                      className={`relative z-10 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? `bg-gradient-to-br ${phase.color} shadow-xl ring-4 ring-white/20`
                          : isPast
                          ? `bg-gradient-to-br ${phase.color} opacity-80`
                          : "bg-muted border-2 border-muted-foreground/20"
                      }`}
                      animate={{
                        scale: isActive ? 1.1 : 1,
                        y: isActive ? -8 : 0
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <PhaseIcon 
                        className={`w-7 h-7 md:w-9 md:h-9 transition-all duration-300 ${
                          isActive || isPast ? "text-white" : "text-muted-foreground/50"
                        }`}
                      />
                      
                      {/* Checkmark for Completed Phases */}
                      {isPast && (
                        <motion.div
                          className="absolute -top-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", delay: 0.2 }}
                        >
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </motion.div>
                      )}
                      
                      {/* Pulse Animation for Active */}
                      {isActive && (
                        <motion.div
                          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${phase.color}`}
                          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                    </motion.div>
                    
                    {/* Phase Label (minimal text) */}
                    <motion.div
                      className={`mt-3 text-center transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-60"
                      }`}
                      animate={{ y: isActive ? 0 : 4 }}
                    >
                      <span className={`text-xs md:text-sm font-medium block ${
                        isActive ? "text-foreground" : "text-muted-foreground"
                      }`}>
                        {phase.week}
                      </span>
                    </motion.div>
                    
                    {/* Connecting Line Decoration (dots between icons) */}
                    {index < phases.length - 1 && (
                      <div className="absolute top-1/2 left-full w-full -translate-y-1/2 hidden md:flex items-center justify-center pointer-events-none">
                        {[...Array(3)].map((_, dotIndex) => (
                          <motion.div
                            key={dotIndex}
                            className={`w-2 h-2 rounded-full mx-1 ${
                              isPast ? "bg-primary/60" : "bg-muted-foreground/20"
                            }`}
                            initial={{ scale: 0 }}
                            animate={{ scale: isPast ? 1 : 0.5 }}
                            transition={{ delay: dotIndex * 0.1 }}
                          />
                        ))}
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevPhase}
              disabled={activePhase === 0}
              aria-label="Go to previous phase"
              data-testid="button-prev-phase"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <div className="flex items-center gap-3">
              <motion.div
                key={activePhase}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <h3 className="font-bold text-lg md:text-xl" data-testid="text-active-phase-title">
                  {phases[activePhase].title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {phases[activePhase].subtitle}
                </p>
              </motion.div>
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextPhase}
              disabled={activePhase === phases.length - 1}
              aria-label="Go to next phase"
              data-testid="button-next-phase"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Interactive Timeline Section */}
      <section className="py-16 relative" ref={timelineRef}>
        <div className="container mx-auto px-4">

          {/* Timeline Visualization - Mobile View */}
          <div className="lg:hidden">
            <AnimatePresence mode="wait">
              {phases.map((phase, index) => {
                if (index !== activePhase) return null;
                const PhaseIcon = phase.icon;
                
                return (
                  <motion.div
                    key={phase.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                    data-testid={`card-phase-mobile-${phase.id}`}
                  >
                    {/* Phase Header */}
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br ${phase.color} shadow-lg`}>
                        <PhaseIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <Badge variant="outline" className="mb-1 text-xs">
                          {phase.week}
                        </Badge>
                        <h3 className="font-bold text-lg" data-testid={`text-phase-title-${phase.id}`}>{phase.title}</h3>
                        <p className="text-sm text-muted-foreground">{phase.subtitle}</p>
                      </div>
                    </div>

                    {/* Milestones Card */}
                    <Card className="backdrop-blur-sm bg-card/80 border-primary/50" data-testid={`card-milestones-${phase.id}`}>
                      <CardContent className="p-5">
                        <div className="text-sm font-medium text-muted-foreground mb-3">Key Milestones</div>
                        <div className="space-y-3">
                          {phase.milestones.map((milestone, mIndex) => (
                            <div key={mIndex} className="flex items-start gap-3">
                              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                              <span className="text-sm">{milestone}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Activities Card */}
                    <Card className="backdrop-blur-sm bg-card/80 border-accent/50" data-testid={`card-activities-${phase.id}`}>
                      <CardContent className="p-5">
                        <div className="text-sm font-medium text-muted-foreground mb-3">Activities</div>
                        <div className="space-y-3">
                          {phase.activities.map((activity, aIndex) => (
                            <div key={aIndex} className="flex items-start gap-3">
                              <Zap className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                              <span className="text-sm">{activity}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Timeline Visualization - Desktop View */}
          <div className="hidden lg:block relative">
            {/* Central Timeline Line */}
            <div className="absolute left-0 right-0 top-1/2 h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20 transform -translate-y-1/2 rounded-full" />
            
            {/* Progress Indicator */}
            <motion.div
              className="absolute left-0 top-1/2 h-1 bg-gradient-to-r from-primary to-accent rounded-full transform -translate-y-1/2"
              initial={{ width: "0%" }}
              animate={{ width: `${(activePhase / (phases.length - 1)) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />

            {/* Phase Cards */}
            <div className="grid grid-cols-5 gap-4 relative">
              {phases.map((phase, index) => {
                const PhaseIcon = phase.icon;
                const isActive = index === activePhase;
                const isPast = index < activePhase;

                return (
                  <motion.div
                    key={phase.id}
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    data-testid={`card-phase-desktop-${phase.id}`}
                  >
                    {/* Above Timeline - Milestones */}
                    <motion.div
                      className={`mb-8 transition-all duration-300 ${
                        isActive ? "opacity-100" : "opacity-40"
                      }`}
                      animate={{ y: isActive ? 0 : 10 }}
                    >
                      <Card className={`backdrop-blur-sm ${
                        isActive 
                          ? "bg-card/80 border-primary/50 shadow-lg shadow-primary/10" 
                          : "bg-card/40 border-border/50"
                      }`} data-testid={`card-milestone-desktop-${phase.id}`}>
                        <CardContent className="p-4">
                          <Badge 
                            variant="outline" 
                            className={`mb-2 text-xs bg-gradient-to-r ${phase.color} bg-clip-text text-transparent border-current`}
                          >
                            {phase.week}
                          </Badge>
                          <h3 className="font-semibold text-sm mb-1">{phase.title}</h3>
                          <p className="text-xs text-muted-foreground mb-3">{phase.subtitle}</p>
                          
                          <AnimatePresence mode="wait">
                            {isActive && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="space-y-2"
                              >
                                <div className="text-xs font-medium text-muted-foreground mb-1">Key Milestones:</div>
                                {phase.milestones.map((milestone, mIndex) => (
                                  <motion.div
                                    key={mIndex}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: mIndex * 0.1 }}
                                    className="flex items-start gap-2 text-xs"
                                  >
                                    <CheckCircle2 className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                                    <span>{milestone}</span>
                                  </motion.div>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Timeline Node */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setActivePhase(index)}
                      className={`relative z-10 rounded-full transition-all duration-300 ${
                        isActive
                          ? `bg-gradient-to-br ${phase.color} shadow-lg`
                          : isPast
                          ? "bg-primary/50"
                          : "bg-muted border-2 border-muted-foreground/30"
                      }`}
                      aria-label={`Go to ${phase.title} phase`}
                      data-testid={`node-phase-${phase.id}`}
                    >
                      <PhaseIcon className={`w-5 h-5 ${isActive || isPast ? "text-white" : "text-muted-foreground"}`} />
                      
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 rounded-full bg-primary/30"
                          initial={{ scale: 1 }}
                          animate={{ scale: 1.5, opacity: 0 }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      )}
                    </Button>

                    {/* Below Timeline - Activities */}
                    <motion.div
                      className={`mt-8 transition-all duration-300 ${
                        isActive ? "opacity-100" : "opacity-40"
                      }`}
                      animate={{ y: isActive ? 0 : -10 }}
                    >
                      <Card className={`backdrop-blur-sm ${
                        isActive 
                          ? "bg-card/80 border-accent/50 shadow-lg shadow-accent/10" 
                          : "bg-card/40 border-border/50"
                      }`} data-testid={`card-activity-desktop-${phase.id}`}>
                        <CardContent className="p-4">
                          <div className="text-xs font-medium text-muted-foreground mb-2">Activities:</div>
                          <AnimatePresence mode="wait">
                            {isActive && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="space-y-1.5"
                              >
                                {phase.activities.map((activity, aIndex) => (
                                  <motion.div
                                    key={aIndex}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: aIndex * 0.1 }}
                                    className="flex items-start gap-2 text-xs"
                                  >
                                    <Zap className="w-3 h-3 text-accent shrink-0 mt-0.5" />
                                    <span>{activity}</span>
                                  </motion.div>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                          {!isActive && (
                            <div className="text-xs text-muted-foreground">
                              {phase.activities.length} activities
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Stakeholder Value Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4" variant="outline">
              <TrendingUp className="w-3 h-3 mr-1" />
              Stakeholder Outcomes
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Value Delivered at Every Stage
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Each stakeholder group experiences progressive value as the organisation 
              moves through the implementation journey.
            </p>
          </motion.div>

          {/* Stakeholder Value Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stakeholderValues.map((stakeholder, sIndex) => {
              const StakeholderIcon = stakeholder.icon;
              const currentValue = stakeholder.values.find(
                (v) => v.phase === phases[activePhase].id
              );

              return (
                <motion.div
                  key={stakeholder.stakeholder}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: sIndex * 0.1 }}
                >
                  <Card className="h-full backdrop-blur-sm bg-card/60 transition-all" data-testid={`card-stakeholder-${stakeholder.stakeholder.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${stakeholder.color} border`}>
                        <StakeholderIcon className="w-6 h-6" />
                      </div>
                      <h3 className="font-semibold mb-2" data-testid={`text-stakeholder-${stakeholder.stakeholder.toLowerCase().replace(/\s+/g, '-')}`}>{stakeholder.stakeholder}</h3>
                      
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activePhase}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="min-h-[60px]"
                        >
                          <Badge variant="outline" className="mb-2 text-xs">
                            {phases[activePhase].week}
                          </Badge>
                          <p className="text-sm text-muted-foreground" data-testid={`text-outcome-${stakeholder.stakeholder.toLowerCase().replace(/\s+/g, '-')}`}>
                            {currentValue?.outcome}
                          </p>
                        </motion.div>
                      </AnimatePresence>

                      {/* Progress dots */}
                      <div className="flex gap-1 mt-4">
                        {stakeholder.values.map((_, vIndex) => (
                          <div
                            key={vIndex}
                            className={`h-1 flex-1 rounded-full transition-all ${
                              vIndex <= activePhase ? "bg-primary" : "bg-muted"
                            }`}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Change Considerations Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4" variant="outline">
              <Brain className="w-3 h-3 mr-1" />
              Critical Success Factors
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Keys to Successful Adoption
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Transparent signals require careful change management. These considerations 
              ensure adoption without generating tension or resentment.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {changeConsiderations.map((consideration, index) => {
              const ConsiderationIcon = consideration.icon;
              return (
                <motion.div
                  key={consideration.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full backdrop-blur-sm bg-card/60 transition-all" data-testid={`card-consideration-${index}`}>
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <ConsiderationIcon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-2" data-testid={`text-consideration-${index}`}>{consideration.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {consideration.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Trust Equation */}
      <section className="py-16 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge className="mb-4" variant="outline">
              <Target className="w-3 h-3 mr-1" />
              The End Goal
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              The Trust Equation
            </h2>
            
            <Card className="backdrop-blur-sm bg-card/80 border-primary/20">
              <CardContent className="p-8">
                <div className="flex flex-wrap items-center justify-center gap-4 text-lg md:text-xl mb-6" data-testid="trust-equation-elements">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-500/10 border border-violet-500/30"
                  >
                    <Eye className="w-5 h-5 text-violet-400" />
                    <span className="font-medium">Manager Visibility</span>
                  </motion.div>
                  <span className="text-muted-foreground">+</span>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30"
                  >
                    <Zap className="w-5 h-5 text-emerald-400" />
                    <span className="font-medium">Timely Action</span>
                  </motion.div>
                  <span className="text-muted-foreground">+</span>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/30"
                  >
                    <MessageSquare className="w-5 h-5 text-blue-400" />
                    <span className="font-medium">Direct Feedback</span>
                  </motion.div>
                </div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center justify-center gap-4 text-2xl md:text-3xl font-bold"
                >
                  <span className="text-muted-foreground">=</span>
                  <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30" data-testid="text-trust-equation-result">
                    <Handshake className="w-8 h-8 text-primary" />
                    <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      Organisational Trust
                    </span>
                  </div>
                </motion.div>

                <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
                  When employee needs are revealed through signals, and manager action 
                  and support becomes visible, you create the holy grail of engagement 
                  and sustainable performance.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-muted-foreground mb-8">
              Let us show you how Everperform can transform your organisation's 
              approach to performance, wellbeing, and trust.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild data-testid="link-book-demo-cta">
                <Link href="/demo">
                  Book a Demo
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild data-testid="link-discover-path-cta">
                <Link href="/discover">
                  Discover Your Path
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
