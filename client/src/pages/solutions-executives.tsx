import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Brain,
  Shield,
  BarChart3,
  Sparkles,
  Target,
  Gauge,
  Users,
  LineChart,
  Layers,
  Zap,
  Crown,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { CTASection } from "@/components/cta-section";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useRef, useEffect, useState } from "react";
import personaBoardDirector from "@/assets/images/persona-board-director.jpg";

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

const pillars = [
  {
    title: "Sustaining Performance",
    description:
      "Maintain and elevate organisational performance with real-time visibility into workforce productivity, engagement, and output quality across every business unit.",
    icon: TrendingUp,
    gradient: "from-primary/20 to-primary/5",
  },
  {
    title: "Building Capability",
    description:
      "Identify skill gaps, track development progress, and ensure your workforce is continuously growing to meet the demands of tomorrow's market.",
    icon: Layers,
    gradient: "from-accent/20 to-accent/5",
  },
  {
    title: "Optimising Capacity",
    description:
      "Understand true workforce capacity beyond headcount. See where energy is being spent, where burnout is hiding, and where untapped potential lies.",
    icon: Gauge,
    gradient: "from-primary/20 to-accent/5",
  },
  {
    title: "Ensuring Strategic Success",
    description:
      "Align people strategy with business strategy. Get board-ready intelligence that connects workforce health directly to commercial outcomes.",
    icon: Target,
    gradient: "from-accent/20 to-primary/5",
  },
];

const capabilities = [
  {
    title: "Executive Dashboards",
    description:
      "Board-ready visualisations showing real-time workforce health, risk exposure, and performance trends at the organisational level.",
    icon: BarChart3,
  },
  {
    title: "Strategic Risk Intelligence",
    description:
      "Identify and mitigate psychosocial, compliance, and operational risks before they impact the bottom line or brand reputation.",
    icon: Shield,
  },
  {
    title: "Predictive Analytics",
    description:
      "AI-powered forecasting of turnover, productivity shifts, and capability gaps with scenario planning for workforce decisions.",
    icon: Brain,
  },
  {
    title: "Capacity Optimisation",
    description:
      "See beyond headcount to understand true organisational capacity, energy allocation, and where to invest for maximum return.",
    icon: Gauge,
  },
  {
    title: "Governance & Compliance",
    description:
      "Automated evidence of psychosocial due diligence and WHS compliance, reducing personal liability for directors and officers.",
    icon: CheckCircle2,
  },
  {
    title: "Performance-Wellbeing Link",
    description:
      "The EP Score unifies performance, wellbeing, and compliance into a single metric, making workforce health as measurable as financial health.",
    icon: LineChart,
  },
];

const outcomes = [
  {
    metric: "35",
    suffix: "%",
    label: "Risk Exposure Reduction",
    description: "Through proactive WHS due diligence and compliance automation",
  },
  {
    metric: "90",
    suffix: "%",
    label: "Reporting Time Saved",
    description: "Automated board-ready dashboards replace manual preparation",
  },
  {
    metric: "30",
    suffix: " days",
    label: "Time to Risk Mitigation",
    description: "Average platform response from detection to intervention",
  },
  {
    metric: "3",
    suffix: "x",
    label: "ROI on People Investment",
    description: "Measurable returns from data-driven workforce decisions",
  },
];

const stakeholderBenefits = [
  {
    role: "CEO",
    focus: "Drive sustainable growth and optimise performance across the organisation",
    benefits: [
      "Real-time performance intelligence across all business units",
      "Predictive workforce planning tied to revenue targets",
      "Risk-adjusted capacity insights for strategic decisions",
    ],
  },
  {
    role: "CFO",
    focus: "Quantify people ROI and prevent margin leaks from hidden workforce costs",
    benefits: [
      "Clear ROI metrics for every people investment",
      "Absenteeism and presenteeism cost visibility",
      "Workforce cost forecasting and scenario planning",
    ],
  },
  {
    role: "Board Director",
    focus: "Fulfil fiduciary duty with confidence and reduce personal liability",
    benefits: [
      "Governance dashboards for psychosocial risk oversight",
      "Automated compliance evidence and audit trails",
      "Board-ready reports on workforce health and risks",
    ],
  },
  {
    role: "Partner",
    focus: "Ensure client-facing teams are performing at their peak while managing wellbeing",
    benefits: [
      "Team utilisation and capacity analytics",
      "Burnout risk monitoring for high-value talent",
      "Client delivery quality linked to workforce health",
    ],
  },
];

export default function SolutionsExecutives() {
  usePageMeta({
    title: "For Executives & Directors | Everperform",
    description:
      "Sustain performance, build capability, optimise capacity, and ensure strategic success. AI-powered workforce intelligence for CxOs, Partners, and Board Directors.",
    canonical: "https://everperform.com/solutions/executives",
    ogTitle: "For Executives & Directors | Everperform",
    ogDescription:
      "Board-ready workforce intelligence connecting people health to business outcomes. Drive strategic success with predictive analytics and compliance automation.",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        <section className="py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-card" />
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge variant="secondary" className="mb-4 gap-1">
                  <Crown className="h-3 w-3" />
                  For Executives & Directors
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Strategic Clarity for{" "}
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Decisive Leadership
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                  Sustain performance, build capability, optimise capacity, and
                  ensure strategic success. Everperform gives executives the
                  workforce intelligence needed to lead with confidence and
                  protect the business.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/demo">
                    <Button
                      size="lg"
                      className="gap-2 shadow-lg"
                      data-testid="button-exec-hero-demo"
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
                      data-testid="button-exec-hero-product"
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
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/20 rounded-3xl blur-2xl opacity-60" />
                <Card className="relative overflow-hidden border-0 shadow-2xl glass-card">
                  <div className="relative h-64 md:h-80 overflow-hidden">
                    <img
                      src={personaBoardDirector}
                      alt="Executive using Everperform strategic workforce dashboards"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-primary">
                        Strategic Intelligence
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      "Finally, a platform that gives the board the visibility
                      we need into workforce risks and compliance."
                    </p>
                    <p className="text-xs text-muted-foreground/70 mt-2">
                      Michael Torres, Non-Executive Director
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
                <Target className="h-3 w-3" />
                Four Pillars of Executive Intelligence
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                The Complete Leadership Lens
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everperform addresses the four critical dimensions that drive
                strategic success at the executive level.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 h-full border-border/50 glass-card"
                    data-testid={`card-pillar-${index}`}
                  >
                    <div
                      className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center mb-4 glass-badge`}
                    >
                      <pillar.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pillar.description}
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
                Platform Capabilities
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Intelligence Built for the C-Suite
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Every feature is designed to give executives the clarity and
                confidence to make high-impact decisions.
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
                    data-testid={`card-exec-capability-${index}`}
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
                Executive-Level Results
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Quantifiable improvements that matter in the boardroom and on
                the balance sheet.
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
                    data-testid={`card-exec-outcome-${index}`}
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
                <Users className="h-3 w-3" />
                Tailored for Every Leader
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Your Role. Your Intelligence.
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everperform delivers targeted intelligence based on what matters
                most to your role.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {stakeholderBenefits.map((stakeholder, index) => (
                <motion.div
                  key={stakeholder.role}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="p-6 h-full border-border/50 glass-card"
                    data-testid={`card-stakeholder-${stakeholder.role.toLowerCase()}`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 glass-badge">
                        <span className="text-sm font-bold text-primary">
                          {stakeholder.role}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {stakeholder.focus}
                      </p>
                    </div>
                    <ul className="space-y-2">
                      {stakeholder.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-sm"
                        >
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-foreground/90">{benefit}</span>
                        </li>
                      ))}
                    </ul>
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
