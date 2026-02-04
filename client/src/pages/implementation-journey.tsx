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
    color: "bg-primary/10 text-primary border-primary/20",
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
    color: "bg-accent/10 text-accent border-accent/20",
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
    color: "bg-chart-1/10 text-chart-1 border-chart-1/20",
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
    color: "bg-chart-2/10 text-chart-2 border-chart-2/20",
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
              <span className="gradient-text">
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

      {/* Implementation Phases Section */}
      <section className="py-16 relative" ref={timelineRef} data-testid="visual-timeline-section">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4" variant="outline">
              <Clock className="w-3 h-3 mr-1" />
              Implementation Phases
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Your Path to Success
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A structured approach to deploying Everperform, from initial setup 
              to full organizational adoption.
            </p>
          </motion.div>

          {/* Phase Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {phases.map((phase, index) => {
              const PhaseIcon = phase.icon;
              const isActive = index === activePhase;
              
              return (
                <button
                  key={phase.id}
                  onClick={() => setActivePhase(index)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-default ${
                    isActive
                      ? "bg-primary text-white shadow-soft"
                      : "bg-muted hover:bg-muted/80 text-muted-foreground"
                  }`}
                  data-testid={`tab-phase-${phase.id}`}
                >
                  <PhaseIcon className="w-4 h-4" />
                  <span className="text-sm font-medium hidden sm:inline">{phase.title}</span>
                  <span className="text-sm font-medium sm:hidden">{phase.week}</span>
                </button>
              );
            })}
          </div>

          {/* Phase Content Card */}
          <AnimatePresence mode="wait">
            {phases.map((phase, index) => {
              if (index !== activePhase) return null;
              const PhaseIcon = phase.icon;
              
              return (
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  data-testid={`card-phase-${phase.id}`}
                >
                  <Card className="shadow-soft max-w-4xl mx-auto">
                    <CardContent className="p-6 md:p-8">
                      {/* Phase Header */}
                      <div className="flex items-start gap-4 mb-6 pb-6 border-b border-border">
                        <div className={`w-14 h-14 rounded-lg flex items-center justify-center bg-gradient-to-br ${phase.color} shadow-soft shrink-0`}>
                          <PhaseIcon className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <Badge variant="outline" className="mb-2">
                            {phase.week}
                          </Badge>
                          <h3 className="font-bold text-xl md:text-2xl" data-testid="text-active-phase-title">
                            {phase.title}
                          </h3>
                          <p className="text-muted-foreground">{phase.subtitle}</p>
                        </div>
                        
                        {/* Navigation */}
                        <div className="flex gap-2 shrink-0">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={prevPhase}
                            disabled={activePhase === 0}
                            aria-label="Previous phase"
                            data-testid="button-prev-phase"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={nextPhase}
                            disabled={activePhase === phases.length - 1}
                            aria-label="Next phase"
                            data-testid="button-next-phase"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Two Column Layout */}
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Milestones */}
                        <div>
                          <h4 className="font-semibold text-sm text-muted-foreground mb-4 flex items-center gap-2">
                            <Target className="w-4 h-4 text-primary" />
                            Key Milestones
                          </h4>
                          <div className="space-y-3">
                            {phase.milestones.map((milestone, mIndex) => (
                              <motion.div
                                key={mIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: mIndex * 0.1 }}
                                className="flex items-start gap-3"
                              >
                                <CheckCircle2 className="w-5 h-5 text-chart-1 shrink-0 mt-0.5" />
                                <span className="text-sm">{milestone}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Activities */}
                        <div>
                          <h4 className="font-semibold text-sm text-muted-foreground mb-4 flex items-center gap-2">
                            <Zap className="w-4 h-4 text-accent" />
                            Activities
                          </h4>
                          <div className="space-y-3">
                            {phase.activities.map((activity, aIndex) => (
                              <motion.div
                                key={aIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: aIndex * 0.1 }}
                                className="flex items-start gap-3"
                              >
                                <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                                  <div className="w-2 h-2 rounded-full bg-accent" />
                                </div>
                                <span className="text-sm">{activity}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Progress Indicator */}
                      <div className="mt-8 pt-6 border-t border-border">
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                          <span>Phase {activePhase + 1} of {phases.length}</span>
                          <span>{Math.round(((activePhase + 1) / phases.length) * 100)}% Complete</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${((activePhase + 1) / phases.length) * 100}%` }}
                            transition={{ duration: 0.4 }}
                            data-testid="timeline-progress-bar"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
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
                  <Card className="h-full shadow-soft transition-default" data-testid={`card-stakeholder-${stakeholder.stakeholder.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${stakeholder.color} border`}>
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
                  <Card className="h-full shadow-soft transition-default" data-testid={`card-consideration-${index}`}>
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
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
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4" variant="outline">
              <Target className="w-3 h-3 mr-1" />
              The End Goal
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Trust Equation
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              When employee needs are revealed through signals, and manager action 
              and support becomes visible, you create sustainable performance.
            </p>
          </motion.div>

          {/* Three pillars leading to trust */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10" data-testid="trust-equation-elements">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-soft transition-default text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Eye className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Manager Visibility</h3>
                  <p className="text-sm text-muted-foreground">
                    Leaders gain real-time insight into team dynamics and performance signals.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full shadow-soft transition-default text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-chart-1/10 flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-6 h-6 text-chart-1" />
                  </div>
                  <h3 className="font-semibold mb-2">Timely Action</h3>
                  <p className="text-sm text-muted-foreground">
                    Respond quickly to feedback with meaningful interventions and support.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full shadow-soft transition-default text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">Direct Feedback</h3>
                  <p className="text-sm text-muted-foreground">
                    Transparent communication channels that build psychological safety.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Result */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <Card className="shadow-soft max-w-md mx-auto border-primary/20" data-testid="text-trust-equation-result">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                  <Handshake className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold gradient-text mb-2">
                  Organisational Trust
                </h3>
                <p className="text-sm text-muted-foreground">
                  The foundation for sustainable engagement and high performance.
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
