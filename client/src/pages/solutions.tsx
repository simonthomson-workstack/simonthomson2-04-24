import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Building2, 
  Target, 
  Shield, 
  ArrowRight, 
  CheckCircle2,
  Brain,
  LineChart,
  Heart,
  FileCheck,
  Sparkles,
  TrendingUp,
  BarChart3,
  Search,
  FileText,
  ShieldCheck,
  RefreshCw
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { CTASection } from "@/components/cta-section";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useRef, useEffect, useState } from "react";

import personaHrLeader from "@/assets/images/persona-hr-leader.jpg";
import personaBoardDirector from "@/assets/images/persona-board-director.jpg";
import personaPeopleManager from "@/assets/images/persona-people-manager.jpg";
import personaCompliance from "@/assets/images/persona-compliance.jpg";

function AnimatedCounter({ 
  value, 
  suffix = "", 
  prefix = "",
  duration = 2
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
      const endTime = startTime + duration * 1000;
      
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
      {prefix}{displayValue}{suffix}
    </span>
  );
}

function parseMetricValue(value: string): { num: number; prefix: string; suffix: string } {
  const match = value.match(/^([+-]?)(\d+)(.*)$/);
  if (match) {
    return {
      prefix: match[1] || "",
      num: parseInt(match[2], 10),
      suffix: match[3] || ""
    };
  }
  return { num: 0, prefix: "", suffix: value };
}

const solutions = [
  {
    id: "hr",
    title: "For HR Leaders",
    subtitle: "Strategic workforce intelligence for people decisions",
    description: "Transform HR from a support function to a strategic powerhouse. Get the insights you need to make data-driven people decisions that impact business outcomes.",
    icon: Users,
    image: personaHrLeader,
    gradient: "from-primary/20 via-primary/10 to-accent/20",
    accentColor: "emerald",
    benefits: [
      "Real-time visibility into workforce health and engagement",
      "Predictive analytics for turnover and performance risks",
      "Automated compliance monitoring and reporting",
      "Evidence-based recommendations for HR interventions",
      "ROI tracking for people programs and initiatives",
    ],
    metrics: [
      { label: "Turnover Reduction", value: "40%", source: "Regrettable departure intervention" },
      { label: "Absenteeism Savings", value: "$4K", source: "Per FTE annually (DHS 2023)" },
      { label: "Burnout Detection", value: "81%", source: "Workforce visibility (GoodHabitz)" },
    ],
    testimonial: {
      quote: "Everperform has transformed how we approach people strategy. We now have real data to back every decision.",
      author: "Sarah Chen",
      role: "Chief People Officer"
    }
  },
  {
    id: "board",
    title: "For Board Directors",
    subtitle: "Governance dashboards and compliance visibility",
    description: "Fulfil your fiduciary duty with confidence. Get board-ready reports on psychosocial risk, workforce health, and compliance status—all in one dashboard.",
    icon: Building2,
    image: personaBoardDirector,
    gradient: "from-primary/20 via-accent/10 to-primary/20",
    accentColor: "blue",
    benefits: [
      "Board-level governance dashboards",
      "Psychosocial risk monitoring and reporting",
      "WHS compliance status and evidence",
      "Executive-level workforce health metrics",
      "Risk mitigation tracking and audit trails",
    ],
    metrics: [
      { label: "Time to Mitigation", value: "30 days", source: "Platform avg response" },
      { label: "Risk Exposure Reduction", value: "35%", source: "WHS due diligence" },
      { label: "Reporting Time Saved", value: "90%", source: "Automated dashboards" },
    ],
    testimonial: {
      quote: "Finally, a platform that gives the board the visibility we need into workforce risks and compliance.",
      author: "Michael Torres",
      role: "Non-Executive Director"
    }
  },
  {
    id: "managers",
    title: "For People Managers",
    subtitle: "Daily guidance to support and develop teams",
    description: "Get the real-time insights and recommendations you need to support your team effectively. No more guessing—know exactly when and how to help.",
    icon: Target,
    image: personaPeopleManager,
    gradient: "from-accent/20 via-primary/10 to-accent/20",
    accentColor: "amber",
    benefits: [
      "Real-time team health and engagement visibility",
      "Early warning alerts for team issues",
      "AI-powered coaching recommendations",
      "1:1 meeting preparation and talking points",
      "Performance tracking and goal alignment",
    ],
    metrics: [
      { label: "Burnout Prevention", value: "61%", source: "Early intervention (Foremind)" },
      { label: "Early Detection", value: "3wks", source: "Before issues escalate" },
      { label: "Presenteeism Visibility", value: "3x", source: "Hidden cost detection" },
    ],
    testimonial: {
      quote: "I can now spot team issues before they escalate. It's like having a coach in my pocket.",
      author: "Emma Wilson",
      role: "Engineering Manager"
    }
  },
  {
    id: "compliance",
    title: "For Compliance Officers",
    subtitle: "Automated psychosocial risk management",
    description: "Stay ahead of WHS regulations with automated monitoring, evidence collection, and audit-ready documentation. Reduce compliance burden while improving outcomes.",
    icon: Shield,
    image: personaCompliance,
    gradient: "from-primary/15 via-accent/10 to-primary/20",
    accentColor: "purple",
    benefits: [
      "Automated psychosocial hazard detection",
      "Risk register management and tracking",
      "Evidence logging and audit trails",
      "Regulatory compliance reporting",
      "Incident documentation and follow-up",
    ],
    metrics: [
      { label: "Audit Prep Reduction", value: "75%", source: "Automated documentation" },
      { label: "Validated Psychosocial Risk Coverage", value: "100%", source: "Full hazard tracking" },
      { label: "Turnover Tracking", value: "10.8%", source: "National benchmark (Mercer)" },
    ],
    testimonial: {
      quote: "Compliance used to be a nightmare. Now it's automated and I can focus on actually reducing risks.",
      author: "David Park",
      role: "Head of Compliance"
    }
  },
];

const useCases = [
  {
    title: "WHS Compliance",
    description: "Meet psychosocial risk obligations under WHS 2024 regulations with continuous monitoring, risk registers, and board-level reporting.",
    icon: FileCheck,
  },
  {
    title: "Performance Management",
    description: "Move beyond annual reviews to continuous performance intelligence with real-time goal tracking and AI-powered insights.",
    icon: LineChart,
  },
  {
    title: "Wellbeing Programs",
    description: "Design and measure the impact of wellbeing initiatives with data-driven insights into what actually works for your people.",
    icon: Heart,
  },
  {
    title: "AI Workforce Intelligence",
    description: "Leverage AI to predict trends, identify risks, and generate recommendations tailored to your organisation's context.",
    icon: Brain,
  },
];

const roleCards = [
  {
    label: "Governance & Risk",
    title: "Board Director",
    description: "Mitigate liability and ensure psychosocial compliance. Protect the firm's reputation.",
    icon: Shield,
    anchor: "board",
    href: "/solutions/executives",
  },
  {
    label: "Growth & ROI",
    title: "CEO & Executive",
    description: "Drive sustainable growth. Optimise performance and prevent margin leaks.",
    icon: BarChart3,
    anchor: "hr",
    href: "/solutions/executives",
  },
  {
    label: "Culture & Retention",
    title: "HR & People Leader",
    description: "Proactive intervention. Turn engagement data into action before burnout strikes.",
    icon: Users,
    anchor: "hr",
    href: "/solutions/hr",
  },
  {
    label: "Team Effectiveness",
    title: "Team Manager",
    description: "Real-time capacity management. Lead effectively with AI-driven coaching tools.",
    icon: Target,
    anchor: "managers",
    href: "/solutions/managers",
  },
];

const orchestrationPhases = [
  {
    phase: "Phase 1",
    title: "The Diagnostic",
    description: "We ingest existing data to instantly reveal where your organisation is \"flying blind\" on burnout and availability.",
    icon: Search,
    steps: [
      { title: "Establish the Baseline", description: "See the true state of workforce availability and energy." },
      { title: "Expose Hidden Risks", description: "Identify where high performance is actually masking high burnout risk." },
    ],
  },
  {
    phase: "Phase 2",
    title: "The Defensibility",
    description: "We transform raw insights into a defensible legal record, moving you from \"gut feel\" to documented compliance.",
    icon: FileText,
    steps: [
      { title: "Digitise Duty of Care", description: "Automatically populate a Risk Register to satisfy legal due diligence." },
      { title: "Equip Your Leaders", description: "Provide AI guides so managers can address risks safely and effectively." },
    ],
  },
  {
    phase: "Phase 3",
    title: "The Governance",
    description: "We embed a repeatable cycle. The system proves that \"reasonable steps\" are being taken, protecting your reputation.",
    icon: ShieldCheck,
    steps: [
      { title: "Prove Reasonable Steps", description: "Create an automatic audit trail of every coaching intervention." },
      { title: "Close the Loop", description: "Validate that risks are being managed, protecting the firm's assets." },
    ],
  },
];

export default function Solutions() {
  usePageMeta({
    title: "Solutions | Everperform",
    description: "Everperform solutions for HR leaders, board directors, people managers, and compliance officers. Transform workforce intelligence for your role.",
    canonical: "https://everperform.com/solutions",
    ogTitle: "Solutions | Everperform",
    ogDescription: "Built for every leader in your organisation. Find the right solution for HR, compliance, management, and governance.",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-background via-primary/5 to-card relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
          </div>
          <div className="container px-4 md:px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="secondary" className="mb-4 gap-1">
                  <Sparkles className="h-3 w-3" />
                  Solutions by Role
                </Badge>
              </motion.div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Intelligence for Every{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Level of Leadership</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                From the Boardroom to the front lines, Everperform connects compliance, performance, and wellbeing.
                Select your role to see how we solve your specific challenges.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {roleCards.map((role, index) => (
                <motion.div
                  key={role.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <Link
                    href={role.href}
                    data-testid={`link-role-${role.title.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block h-full"
                  >
                    <Card 
                      className="p-5 h-full hover-elevate cursor-pointer border-border/50 glass-card"
                    >
                      <p className="text-xs font-medium text-primary mb-2">{role.label}</p>
                      <div className="flex items-center gap-2.5 mb-3">
                        <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 glass-badge">
                          <role.icon className="h-4 w-4 text-primary" />
                        </div>
                        <h3 className="text-base font-semibold">{role.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{role.description}</p>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Solutions by Persona */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
          <div className="container px-4 md:px-6">
            <div className="space-y-32">
              {solutions.map((solution, index) => (
                <motion.div
                  key={solution.id}
                  id={solution.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center scroll-mt-24`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 === 1 ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex items-center gap-4 mb-6">
                        <div 
                          className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center shadow-lg`}
                        >
                          <solution.icon className="h-7 w-7 text-primary" />
                        </div>
                        <div>
                          <h2 className="text-3xl md:text-4xl font-bold">{solution.title}</h2>
                          <p className="text-muted-foreground text-lg">{solution.subtitle}</p>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-8 text-lg leading-relaxed">{solution.description}</p>
                      
                      <ul className="space-y-4 mb-8">
                        {solution.benefits.map((benefit, benefitIndex) => (
                          <motion.li 
                            key={benefit} 
                            className="flex items-start gap-3"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 * benefitIndex }}
                            viewport={{ once: true }}
                          >
                            <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 glass-badge">
                              <CheckCircle2 className="h-4 w-4 text-primary" />
                            </div>
                            <span className="text-foreground/90">{benefit}</span>
                          </motion.li>
                        ))}
                      </ul>
                      
                      <Link href="/demo">
                        <Button size="lg" className="gap-2 shadow-lg" data-testid={`button-${solution.id}-demo`}>
                          See It In Action
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </motion.div>
                  </div>
                  
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.7, delay: 0.1 }}
                      viewport={{ once: true }}
                      className="relative"
                    >
                      <div className={`absolute -inset-4 bg-gradient-to-br ${solution.gradient} rounded-3xl blur-2xl opacity-60`} />
                      
                      <Card className="relative overflow-hidden border-0 shadow-2xl glass-card">
                        <div className="relative h-48 md:h-56 overflow-hidden">
                          <img 
                            src={solution.image} 
                            alt={solution.title}
                            className="w-full h-full object-cover object-top"
                          />
                          <div className={`absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent`} />
                          <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-40`} />
                        </div>
                        
                        <div className="p-6 md:p-8">
                          <div className="flex items-center gap-2 mb-6">
                            <TrendingUp className="h-5 w-5 text-primary" />
                            <h3 className="text-lg font-semibold">Key Outcomes</h3>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 mb-6">
                            {solution.metrics.map((metric, metricIndex) => {
                              const parsed = parseMetricValue(metric.value);
                              return (
                                <motion.div 
                                  key={metric.label} 
                                  className="text-center p-3 rounded-xl bg-gradient-to-br from-primary/5 via-transparent to-accent/5 border border-border/50 hover-elevate glass-card"
                                  initial={{ opacity: 0, y: 20 }}
                                  whileInView={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.5, delay: 0.2 + metricIndex * 0.1 }}
                                  viewport={{ once: true }}
                                >
                                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                                    {parsed.num > 0 ? (
                                      <AnimatedCounter 
                                        value={parsed.num} 
                                        prefix={parsed.prefix} 
                                        suffix={parsed.suffix}
                                        duration={1.5}
                                      />
                                    ) : (
                                      metric.value
                                    )}
                                  </div>
                                  <p className="text-xs text-foreground font-medium mb-1">{metric.label}</p>
                                  {'source' in metric && (
                                    <p className="text-[10px] text-muted-foreground/70 leading-tight">{metric.source}</p>
                                  )}
                                </motion.div>
                              );
                            })}
                          </div>
                          
                          <motion.div 
                            className={`p-4 rounded-xl bg-gradient-to-r ${solution.gradient} border border-primary/10`}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            viewport={{ once: true }}
                          >
                            <p className="text-sm italic text-foreground/80 mb-2">
                              "{solution.testimonial.quote}"
                            </p>
                            <p className="text-xs text-muted-foreground">
                              <span className="font-semibold">{solution.testimonial.author}</span> — {solution.testimonial.role}
                            </p>
                          </motion.div>
                        </div>
                      </Card>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Intelligent Risk Orchestration */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-background via-primary/3 to-card relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />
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
                <RefreshCw className="h-3 w-3" />
                System Intelligence
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Intelligent Risk Orchestration
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                An AI-driven cycle that moves your organisation from reactive risk to proactive immunity. 
                We reveal the hidden vulnerabilities in your system and provide the proof that you are managing them.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {orchestrationPhases.map((phase, index) => (
                <motion.div
                  key={phase.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                >
                  <Card 
                    className="p-6 h-full border-border/50 glass-card"
                    data-testid={`orchestration-phase-${index + 1}`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 glass-badge">
                        <phase.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-primary">{phase.phase}</p>
                        <h3 className="text-lg font-semibold">{phase.title}</h3>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                      {phase.description}
                    </p>

                    <div className="space-y-3">
                      {phase.steps.map((step, stepIndex) => (
                        <motion.div
                          key={step.title}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.2 + stepIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-3"
                        >
                          <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-xs font-bold text-primary">{stepIndex + 1}</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium">{step.title}</p>
                            <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-card via-card to-background relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />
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
                <Brain className="h-3 w-3" />
                Use Cases
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Solve your biggest workforce challenges
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From compliance to performance management, Everperform adapts to your specific needs.
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card 
                    className="p-6 h-full hover-elevate shadow-soft transition-all duration-300 group border-border/50 hover:border-primary/30 glass-card" 
                    data-testid={`usecase-${useCase.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div 
                      className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-5 glass-badge"
                    >
                      <useCase.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{useCase.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{useCase.description}</p>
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
