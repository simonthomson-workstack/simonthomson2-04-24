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
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface Phase {
  id: string;
  week: string;
  title: string;
  subtitle: string;
  activities: string[];
  milestones: string[];
}

interface StakeholderValue {
  stakeholder: string;
  values: { phase: string; outcome: string }[];
}

const phases: Phase[] = [
  {
    id: "discovery",
    week: "Week 1-2",
    title: "Discovery & Setup",
    subtitle: "Foundation Building",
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
    description: "Create safe spaces for honest feedback without fear of retribution. Transparency works only when trust is established."
  },
  {
    title: "Manager Coaching Priority",
    description: "Invest heavily in coaching managers to receive and act on signals constructively, especially those with blind spots."
  },
  {
    title: "Celebrate Visible Action",
    description: "Publicly recognize managers who respond well to feedback, creating positive role models for the organization."
  },
  {
    title: "Gradual Signal Introduction",
    description: "Start with less sensitive signals and progressively introduce more challenging feedback as trust builds."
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
              const isActive = index === activePhase;
              
              return (
                <button
                  key={phase.id}
                  onClick={() => setActivePhase(index)}
                  className={`px-4 py-2 rounded-lg transition-default text-sm font-medium ${
                    isActive
                      ? "bg-primary text-white shadow-soft"
                      : "bg-muted hover:bg-muted/80 text-muted-foreground"
                  }`}
                  data-testid={`tab-phase-${phase.id}`}
                >
                  <span className="hidden sm:inline">{phase.title}</span>
                  <span className="sm:hidden">{phase.week}</span>
                </button>
              );
            })}
          </div>

          {/* Phase Content Card */}
          <AnimatePresence mode="wait">
            {phases.map((phase, index) => {
              if (index !== activePhase) return null;
              
              return (
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  data-testid={`card-phase-${phase.id}`}
                >
                  <Card className="shadow-soft max-w-4xl mx-auto glass-card">
                    <CardContent className="p-6 md:p-8">
                      {/* Phase Header */}
                      <div className="flex items-start gap-4 mb-6 pb-6 border-b border-border">
                        <div className="flex-1">
                          <p className="text-sm text-primary font-medium mb-1">
                            {phase.week}
                          </p>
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
                          <h4 className="font-semibold text-sm text-muted-foreground mb-4">
                            Key Milestones
                          </h4>
                          <div className="space-y-3">
                            {phase.milestones.map((milestone, mIndex) => (
                              <motion.div
                                key={mIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: mIndex * 0.1 }}
                                className="flex items-start gap-3 pl-4 border-l-2 border-primary/30"
                              >
                                <span className="text-sm">{milestone}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Activities */}
                        <div>
                          <h4 className="font-semibold text-sm text-muted-foreground mb-4">
                            Activities
                          </h4>
                          <div className="space-y-3">
                            {phase.activities.map((activity, aIndex) => (
                              <motion.div
                                key={aIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: aIndex * 0.1 }}
                                className="flex items-start gap-3 pl-4 border-l-2 border-accent/30"
                              >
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
      <section className="py-16 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4" variant="outline">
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
                  <Card className="h-full shadow-soft transition-default glass-card" data-testid={`card-stakeholder-${stakeholder.stakeholder.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3" data-testid={`text-stakeholder-${stakeholder.stakeholder.toLowerCase().replace(/\s+/g, '-')}`}>{stakeholder.stakeholder}</h3>
                      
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
              return (
                <motion.div
                  key={consideration.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full shadow-soft transition-default glass-card" data-testid={`card-consideration-${index}`}>
                    <CardContent className="p-6">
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
      <section className="py-16 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4" variant="outline">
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
              <Card className="h-full shadow-soft transition-default border-l-4 border-l-primary glass-card">
                <CardContent className="p-6">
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
              <Card className="h-full shadow-soft transition-default border-l-4 border-l-chart-1 glass-card">
                <CardContent className="p-6">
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
              <Card className="h-full shadow-soft transition-default border-l-4 border-l-accent glass-card">
                <CardContent className="p-6">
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
            <Card className="shadow-soft max-w-md mx-auto bg-gradient-to-br from-primary/5 to-accent/5 glass-card-elevated" data-testid="text-trust-equation-result">
              <CardContent className="p-6">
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
