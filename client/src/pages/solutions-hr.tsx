import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  ArrowRight,
  CheckCircle2,
  Heart,
  TrendingUp,
  Brain,
  Shield,
  BarChart3,
  Eye,
  Sparkles,
  Target,
  Activity,
  MessageSquare,
  Zap,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { CTASection } from "@/components/cta-section";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useRef, useEffect, useState } from "react";
import personaHrLeader from "@/assets/images/persona-hr-leader.jpg";

function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 2,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (inView) {
      const startTime = Date.now();
      const animate = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / (duration * 1000), 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.floor(value * easeOut));
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplayValue(value);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

const challenges = [
  {
    title: "Employee Experience",
    description:
      "Create and maintain exceptional employee experiences across every touchpoint, from onboarding to development and beyond.",
    icon: Heart,
  },
  {
    title: "People Priorities",
    description:
      "Balance competing demands across recruitment, retention, development, and culture while demonstrating measurable ROI.",
    icon: Target,
  },
  {
    title: "Wellbeing at Scale",
    description:
      "Proactively monitor and support workforce wellbeing before burnout, disengagement, and turnover become costly problems.",
    icon: Activity,
  },
  {
    title: "Data-Driven Decisions",
    description:
      "Move beyond gut-feel to evidence-based people strategy backed by real-time analytics and predictive insights.",
    icon: Brain,
  },
];

const capabilities = [
  {
    title: "Real-Time Workforce Visibility",
    description:
      "See the true state of employee engagement, energy, and availability across every team and department at a glance.",
    icon: Eye,
  },
  {
    title: "Predictive People Analytics",
    description:
      "Identify turnover risk, burnout signals, and performance trends before they become critical. Intervene early with confidence.",
    icon: TrendingUp,
  },
  {
    title: "Wellbeing Intelligence",
    description:
      "Go beyond surveys with continuous, non-intrusive wellbeing monitoring that respects privacy while surfacing actionable patterns.",
    icon: Heart,
  },
  {
    title: "Automated Compliance",
    description:
      "Stay on top of WHS and psychosocial risk obligations with automated monitoring, evidence collection, and audit-ready reporting.",
    icon: Shield,
  },
  {
    title: "AI-Powered Coaching Guides",
    description:
      "Equip managers with contextual, AI-generated conversation guides and recommended actions tailored to each team member.",
    icon: MessageSquare,
  },
  {
    title: "ROI Tracking for People Programs",
    description:
      "Measure the real impact of HR initiatives on engagement, retention, and productivity with clear before-and-after analytics.",
    icon: BarChart3,
  },
];

const outcomes = [
  {
    metric: "40",
    suffix: "%",
    label: "Reduction in Regrettable Turnover",
    description: "Through early intervention and predictive departure analysis",
  },
  {
    metric: "81",
    suffix: "%",
    label: "Burnout Visibility",
    description: "Of at-risk employees identified before they disengage",
  },
  {
    metric: "3",
    suffix: "wks",
    label: "Earlier Detection",
    description: "Spot team issues weeks before they escalate to HR",
  },
  {
    metric: "90",
    suffix: "%",
    label: "Reporting Time Saved",
    description: "Automated dashboards replace manual data gathering",
  },
];

const journeySteps = [
  {
    step: "01",
    title: "Connect Your Systems",
    description:
      "Integrate with your existing HRIS, surveys, and communication tools in days, not months.",
  },
  {
    step: "02",
    title: "Reveal the Baseline",
    description:
      "See the true state of workforce health, engagement, and risk across your organisation.",
  },
  {
    step: "03",
    title: "Act on Insights",
    description:
      "Receive prioritised recommendations and AI-powered coaching guides for your people leaders.",
  },
  {
    step: "04",
    title: "Measure Impact",
    description:
      "Track improvements in retention, engagement, and wellbeing with clear ROI metrics.",
  },
];

export default function SolutionsHR() {
  usePageMeta({
    title: "For HR Professionals | Everperform",
    description:
      "Ensure an excellent employee experience while balancing people priorities and ensuring wellbeing. AI-powered workforce intelligence for strategic HR leaders.",
    canonical: "https://everperform.com/solutions/hr",
    ogTitle: "For HR Professionals | Everperform",
    ogDescription:
      "Transform HR from a support function to a strategic powerhouse with real-time workforce intelligence, predictive analytics, and automated compliance.",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        <section className="py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-card" />
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge variant="secondary" className="mb-4 gap-1">
                  <Users className="h-3 w-3" />
                  For HR Professionals
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Your People Deserve{" "}
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Better Intelligence
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                  Ensure an excellent employee experience while balancing people
                  priorities and ensuring wellbeing. Everperform gives you the
                  real-time visibility and predictive insights to make every
                  people decision count.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/demo">
                    <Button
                      size="lg"
                      className="gap-2 shadow-lg"
                      data-testid="button-hr-hero-demo"
                    >
                      Request a Demo
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/product">
                    <Button
                      size="lg"
                      variant="outline"
                      className="gap-2"
                      data-testid="button-hr-hero-product"
                    >
                      Explore the Platform
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 rounded-3xl blur-2xl opacity-60" />
                <Card className="relative overflow-hidden border-0 shadow-2xl glass-card">
                  <div className="relative h-64 md:h-80 overflow-hidden">
                    <img
                      src={personaHrLeader}
                      alt="HR Professional using Everperform workforce analytics"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-primary">
                        Workforce Intelligence
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      "Everperform has transformed how we approach people
                      strategy. We now have real data to back every decision."
                    </p>
                    <p className="text-xs text-muted-foreground/70 mt-2">
                      Sarah Chen, Chief People Officer
                    </p>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-gradient-to-b from-card to-background">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="secondary" className="mb-4 gap-1">
                <Zap className="h-3 w-3" />
                Your Challenges
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                The Modern HR Dilemma
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Today's HR leaders are expected to deliver strategic impact while
                managing an increasingly complex workforce landscape.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {challenges.map((challenge, index) => (
                <motion.div
                  key={challenge.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 h-full border-border/50 glass-card"
                    data-testid={`card-challenge-${index}`}
                  >
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 glass-badge">
                      <challenge.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {challenge.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {challenge.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="secondary" className="mb-4 gap-1">
                <Brain className="h-3 w-3" />
                How Everperform Helps
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Intelligence That Empowers Your People Strategy
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Transform HR from reactive support to proactive strategy with
                AI-powered workforce intelligence.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capabilities.map((cap, index) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 h-full hover-elevate border-border/50 glass-card"
                    data-testid={`card-capability-${index}`}
                  >
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4 glass-badge">
                      <cap.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{cap.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {cap.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-gradient-to-b from-background via-primary/3 to-card relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
          </div>
          <div className="container px-4 md:px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="secondary" className="mb-4 gap-1">
                <TrendingUp className="h-3 w-3" />
                Measurable Outcomes
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Results That Speak for Themselves
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                HR teams using Everperform see transformative improvements across
                key people metrics.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {outcomes.map((outcome, index) => (
                <motion.div
                  key={outcome.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 text-center border-border/50 glass-card"
                    data-testid={`card-outcome-${index}`}
                  >
                    <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                      <AnimatedCounter
                        value={parseInt(outcome.metric)}
                        suffix={outcome.suffix}
                        duration={1.5}
                      />
                    </div>
                    <p className="text-sm font-semibold mb-1">
                      {outcome.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {outcome.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="secondary" className="mb-4 gap-1">
                <ArrowRight className="h-3 w-3" />
                Your Journey
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                From Insight to Impact in Weeks
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Getting started with Everperform is fast and frictionless.
                Here's what your first month looks like.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {journeySteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 h-full border-border/50 glass-card"
                    data-testid={`card-journey-${index}`}
                  >
                    <div className="text-3xl font-bold text-primary/20 mb-3">
                      {step.step}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
