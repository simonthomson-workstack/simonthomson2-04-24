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
  FileCheck
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { CTASection } from "@/components/cta-section";
import { usePageMeta } from "@/hooks/use-page-meta";

const solutions = [
  {
    id: "hr",
    title: "For HR Leaders",
    subtitle: "Strategic workforce intelligence for people decisions",
    description: "Transform HR from a support function to a strategic powerhouse. Get the insights you need to make data-driven people decisions that impact business outcomes.",
    icon: Users,
    benefits: [
      "Real-time visibility into workforce health and engagement",
      "Predictive analytics for turnover and performance risks",
      "Automated compliance monitoring and reporting",
      "Evidence-based recommendations for HR interventions",
      "ROI tracking for people programs and initiatives",
    ],
    metrics: [
      { label: "Reduced Turnover", value: "32%" },
      { label: "Time Saved", value: "15hrs/week" },
      { label: "Better Decisions", value: "94%" },
    ],
  },
  {
    id: "board",
    title: "For Board Directors",
    subtitle: "Governance dashboards and compliance visibility",
    description: "Fulfil your fiduciary duty with confidence. Get board-ready reports on psychosocial risk, workforce health, and compliance status—all in one dashboard.",
    icon: Building2,
    benefits: [
      "Board-level governance dashboards",
      "Psychosocial risk monitoring and reporting",
      "WHS compliance status and evidence",
      "Executive-level workforce health metrics",
      "Risk mitigation tracking and audit trails",
    ],
    metrics: [
      { label: "Risk Visibility", value: "100%" },
      { label: "Compliance Rate", value: "98%" },
      { label: "Audit Ready", value: "Always" },
    ],
  },
  {
    id: "managers",
    title: "For People Managers",
    subtitle: "Daily guidance to support and develop teams",
    description: "Get the real-time insights and recommendations you need to support your team effectively. No more guessing—know exactly when and how to help.",
    icon: Target,
    benefits: [
      "Real-time team health and engagement visibility",
      "Early warning alerts for team issues",
      "AI-powered coaching recommendations",
      "1:1 meeting preparation and talking points",
      "Performance tracking and goal alignment",
    ],
    metrics: [
      { label: "Team Engagement", value: "+28%" },
      { label: "Issue Detection", value: "3 weeks early" },
      { label: "Manager Confidence", value: "91%" },
    ],
  },
  {
    id: "compliance",
    title: "For Compliance Officers",
    subtitle: "Automated psychosocial risk management",
    description: "Stay ahead of WHS regulations with automated monitoring, evidence collection, and audit-ready documentation. Reduce compliance burden while improving outcomes.",
    icon: Shield,
    benefits: [
      "Automated psychosocial hazard detection",
      "Risk register management and tracking",
      "Evidence logging and audit trails",
      "Regulatory compliance reporting",
      "Incident documentation and follow-up",
    ],
    metrics: [
      { label: "Compliance Automation", value: "85%" },
      { label: "Risk Reduction", value: "67%" },
      { label: "Audit Prep Time", value: "-75%" },
    ],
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
        <section className="py-20 md:py-28 bg-gradient-to-b from-background to-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <Badge variant="secondary" className="mb-4">Solutions</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Built for every leader in your organisation
              </h1>
              <p className="text-lg text-muted-foreground">
                Whether you're in HR, on the board, managing teams, or overseeing compliance—
                Everperform gives you the intelligence you need to make better people decisions.
              </p>
            </motion.div>
          </div>
        </section>
        
        {/* Solutions by Persona */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="space-y-20">
              {solutions.map((solution, index) => (
                <motion.div
                  key={solution.id}
                  id={solution.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <solution.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold">{solution.title}</h2>
                        <p className="text-muted-foreground">{solution.subtitle}</p>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-6">{solution.description}</p>
                    
                    <ul className="space-y-3 mb-8">
                      {solution.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Link href="/demo">
                      <Button className="gap-2" data-testid={`button-${solution.id}-demo`}>
                        See It In Action
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                  
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <Card className="p-6 md:p-8 bg-gradient-to-br from-card to-muted/30">
                      <h3 className="text-lg font-semibold mb-6 text-center">Key Outcomes</h3>
                      <div className="grid grid-cols-3 gap-4">
                        {solution.metrics.map((metric) => (
                          <div key={metric.label} className="text-center p-4 rounded-lg bg-background/80 border">
                            <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">
                              {metric.value}
                            </div>
                            <p className="text-xs text-muted-foreground">{metric.label}</p>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-6 p-4 rounded-lg border bg-primary/5 border-primary/20">
                        <p className="text-sm text-center text-muted-foreground">
                          "Everperform has transformed how we approach {solution.id === "hr" ? "people strategy" : solution.id === "board" ? "governance" : solution.id === "managers" ? "team leadership" : "compliance"}."
                        </p>
                      </div>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Use Cases */}
        <section className="py-12 md:py-16 bg-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge variant="secondary" className="mb-4">Use Cases</Badge>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Solve your biggest workforce challenges
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                From compliance to performance management, Everperform adapts to your specific needs.
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 h-full hover-elevate shadow-soft transition-default" data-testid={`usecase-${useCase.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <useCase.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{useCase.title}</h3>
                    <p className="text-sm text-muted-foreground">{useCase.description}</p>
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
