import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Target,
  ArrowRight,
  CheckCircle2,
  Heart,
  TrendingUp,
  Brain,
  Shield,
  BarChart3,
  Sparkles,
  Users,
  AlertTriangle,
  MessageSquare,
  Award,
  Zap,
  Clock,
  Eye,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { CTASection } from "@/components/cta-section";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useRef, useEffect, useState } from "react";
import personaPeopleManager from "@/assets/images/persona-people-manager.jpg";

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

const priorities = [
  {
    title: "Building the Best Teams",
    description:
      "Understand team dynamics, identify strengths and gaps, and make informed decisions about development, hiring, and resource allocation.",
    icon: Users,
    gradient: "from-primary/20 to-primary/5",
  },
  {
    title: "Ensuring Safety & Wellbeing",
    description:
      "Proactively monitor team wellbeing and psychosocial safety. Spot burnout risk, disengagement, and hazards before they become incidents.",
    icon: Heart,
    gradient: "from-accent/20 to-accent/5",
  },
  {
    title: "Achieving Targets",
    description:
      "Track performance against goals in real-time. Understand what's helping or hindering your team's ability to deliver on commitments.",
    icon: Target,
    gradient: "from-primary/20 to-accent/5",
  },
  {
    title: "Ensuring Quality",
    description:
      "Connect output quality to team health. Understand how workload, wellbeing, and capacity influence the standard of work being delivered.",
    icon: Award,
    gradient: "from-accent/20 to-primary/5",
  },
];

const features = [
  {
    title: "Team Health Dashboard",
    description:
      "At-a-glance visibility into your team's engagement, energy, and capacity. See who needs support and who is thriving.",
    icon: Eye,
  },
  {
    title: "Early Warning Alerts",
    description:
      "Get notified when team members show signs of burnout, disengagement, or declining performance, weeks before it becomes visible.",
    icon: AlertTriangle,
  },
  {
    title: "AI Coaching Guides",
    description:
      "Receive contextual, AI-generated conversation guides and recommended actions tailored to each team member's current situation.",
    icon: MessageSquare,
  },
  {
    title: "1:1 Meeting Preparation",
    description:
      "Walk into every one-on-one with data-backed talking points, development suggestions, and wellbeing check-in prompts.",
    icon: Clock,
  },
  {
    title: "Performance & Goal Tracking",
    description:
      "Monitor progress against individual and team goals with real-time updates. Understand blockers and celebrate wins as they happen.",
    icon: BarChart3,
  },
  {
    title: "Safety & Compliance",
    description:
      "Fulfil your WHS obligations with automated psychosocial risk monitoring, documented interventions, and evidence of reasonable steps.",
    icon: Shield,
  },
];

const outcomes = [
  {
    metric: "61",
    suffix: "%",
    label: "Burnout Prevention",
    description: "Of at-risk situations resolved through early intervention",
  },
  {
    metric: "3",
    suffix: "wks",
    label: "Earlier Issue Detection",
    description: "Spot problems weeks before they escalate to HR or incidents",
  },
  {
    metric: "3",
    suffix: "x",
    label: "Presenteeism Visibility",
    description: "Hidden productivity costs identified and addressed",
  },
  {
    metric: "40",
    suffix: "%",
    label: "Turnover Reduction",
    description: "In team members identified as at-risk of departure",
  },
];

const dayInLife = [
  {
    time: "Morning",
    title: "Start with Clarity",
    description:
      "Open your team dashboard to see overnight alerts, wellbeing trends, and today's priorities. Know exactly where to focus your energy.",
    icon: Eye,
  },
  {
    time: "Mid-Morning",
    title: "Prepared 1:1s",
    description:
      "Your next meeting has AI-prepared talking points covering performance, wellbeing, and development. No more scrambling for context.",
    icon: MessageSquare,
  },
  {
    time: "Afternoon",
    title: "Proactive Intervention",
    description:
      "An early warning flags a team member showing signs of burnout. You have a coaching guide ready with recommended actions.",
    icon: AlertTriangle,
  },
  {
    time: "End of Day",
    title: "Track & Report",
    description:
      "Review team progress against targets, log any interventions, and see automated compliance documentation being maintained.",
    icon: BarChart3,
  },
];

export default function SolutionsManagers() {
  usePageMeta({
    title: "For Managers | Everperform",
    description:
      "Build the best teams possible while ensuring safety, wellbeing, and quality. AI-powered tools for managers to achieve targets and support their people.",
    canonical: "https://everperform.com/solutions/managers",
    ogTitle: "For Managers | Everperform",
    ogDescription:
      "Daily guidance to build high-performing teams. Real-time insights, early warning alerts, and AI coaching to achieve targets while ensuring wellbeing.",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        <section className="py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-card" />
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-20 w-72 h-72 bg-accent/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge variant="secondary" className="mb-4 gap-1">
                  <Target className="h-3 w-3" />
                  For Managers
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Lead Your Team with{" "}
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Confidence & Care
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                  Build the best teams possible while ensuring safety and
                  wellbeing. Everperform gives you the real-time insights and
                  AI-powered coaching to achieve targets and support your people
                  every day.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/demo">
                    <Button
                      size="lg"
                      className="gap-2 shadow-lg"
                      data-testid="button-mgr-hero-demo"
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
                      data-testid="button-mgr-hero-product"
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
                <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 via-primary/10 to-accent/20 rounded-3xl blur-2xl opacity-60" />
                <Card className="relative overflow-hidden border-0 shadow-2xl glass-card">
                  <div className="relative h-64 md:h-80 overflow-hidden">
                    <img
                      src={personaPeopleManager}
                      alt="Manager using Everperform team intelligence tools"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-primary">
                        Team Intelligence
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      "I can now spot team issues before they escalate. It's
                      like having a coach in my pocket."
                    </p>
                    <p className="text-xs text-muted-foreground/70 mt-2">
                      Emma Wilson, Engineering Manager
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
                What Matters to You
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                The Manager's Balancing Act
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                You're expected to hit targets, develop people, ensure safety,
                and maintain quality, all at the same time. Everperform helps you
                do it all.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {priorities.map((priority, index) => (
                <motion.div
                  key={priority.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 h-full border-border/50 glass-card"
                    data-testid={`card-priority-${index}`}
                  >
                    <div
                      className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${priority.gradient} flex items-center justify-center mb-4 glass-badge`}
                    >
                      <priority.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      {priority.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {priority.description}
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
                Your Toolkit
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Everything You Need to Lead Effectively
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Practical, daily tools that make you a better manager without
                adding to your workload.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 h-full hover-elevate border-border/50 glass-card"
                    data-testid={`card-mgr-feature-${index}`}
                  >
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4 glass-badge">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-gradient-to-b from-background via-primary/3 to-card relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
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
                Measurable Impact
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Results Your Team Will Feel
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Managers using Everperform report measurable improvements in
                team health and performance.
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
                    data-testid={`card-mgr-outcome-${index}`}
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
                <Clock className="h-3 w-3" />
                A Day with Everperform
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How Your Day Changes
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                See how Everperform integrates into your daily workflow to make
                you a more effective, proactive leader.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {dayInLife.map((step, index) => (
                <motion.div
                  key={step.time}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 h-full border-border/50 glass-card"
                    data-testid={`card-day-${index}`}
                  >
                    <div className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
                      {step.time}
                    </div>
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 glass-badge">
                      <step.icon className="h-5 w-5 text-primary" />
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
