import { motion } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { IntegrationsSection } from "@/components/integrations-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  Bot,
  Zap,
  Workflow,
  Brain,
  Sparkles,
  Code2,
  Layers,
  Rocket,
  Clock,
  Shield,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  FileText,
  BarChart3,
  Users,
  Mail,
  Calendar,
  Database,
  RefreshCw,
  Target,
  Lightbulb,
} from "lucide-react";

const automationCategories = [
  {
    icon: MessageSquare,
    title: "Conversational AI",
    description: "Build intelligent chatbots and virtual assistants that understand context and provide meaningful responses to employees and managers.",
    features: ["Natural language understanding", "Multi-turn conversations", "Contextual memory", "Sentiment analysis"],
    color: "from-primary to-accent",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Design and deploy automated workflows that streamline HR processes, approvals, and routine tasks across your organization.",
    features: ["Visual workflow builder", "Conditional logic", "Multi-step processes", "Error handling"],
    color: "from-primary to-primary/70",
  },
  {
    icon: Brain,
    title: "Intelligent Agents",
    description: "Create autonomous AI agents that can analyze data, make recommendations, and take actions on behalf of your team.",
    features: ["Goal-oriented behavior", "Learning capabilities", "Decision making", "Task prioritization"],
    color: "from-accent to-accent/70",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description: "Build custom predictive models that forecast trends, identify risks, and surface opportunities before they emerge.",
    features: ["Trend forecasting", "Risk prediction", "Anomaly detection", "Pattern recognition"],
    color: "from-accent/80 to-primary/80",
  },
];

const useCases = [
  {
    icon: Users,
    title: "Onboarding Automation",
    description: "Automate new hire workflows from offer acceptance to day-one readiness with personalized onboarding journeys.",
  },
  {
    icon: FileText,
    title: "Document Processing",
    description: "Extract insights from performance reviews, surveys, and compliance documents using intelligent document analysis.",
  },
  {
    icon: Mail,
    title: "Smart Notifications",
    description: "Build context-aware notification systems that alert the right people at the right time with actionable insights.",
  },
  {
    icon: Calendar,
    title: "Meeting Intelligence",
    description: "Automate meeting prep, capture action items, and track follow-ups with AI-powered meeting assistants.",
  },
  {
    icon: Database,
    title: "Data Sync & Integration",
    description: "Create automated data pipelines that keep your HR systems synchronized and your insights up-to-date.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Monitoring",
    description: "Deploy agents that continuously monitor wellbeing metrics and compliance indicators, surfacing issues proactively.",
  },
];

const features = [
  {
    icon: Code2,
    title: "No-Code Builder",
    description: "Visual drag-and-drop interface for building automations without writing code",
  },
  {
    icon: Layers,
    title: "Pre-Built Templates",
    description: "Start with proven templates for common HR and compliance workflows",
  },
  {
    icon: Zap,
    title: "Instant Deployment",
    description: "Deploy your automations instantly with one-click publishing",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 compliant with role-based access and full audit trails",
  },
  {
    icon: Clock,
    title: "24/7 Operation",
    description: "Your agents work around the clock, never missing a beat",
  },
  {
    icon: Target,
    title: "Goal Tracking",
    description: "Set objectives and track how your automations impact outcomes",
  },
];

const steps = [
  {
    number: "01",
    title: "Define Your Goal",
    description: "Tell us what you want to achieve. Whether it's reducing manual work, improving response times, or gaining better insights.",
  },
  {
    number: "02",
    title: "Design Your Workflow",
    description: "Use our visual builder to map out your automation. Connect triggers, actions, and conditions with simple drag-and-drop.",
  },
  {
    number: "03",
    title: "Train Your Agent",
    description: "Teach your AI agent using examples and feedback. The more it learns, the smarter it becomes.",
  },
  {
    number: "04",
    title: "Deploy & Monitor",
    description: "Launch your automation and watch it work. Track performance, refine behavior, and scale as needed.",
  },
];

export default function AIStudio() {
  usePageMeta({
    title: "AI Studio - Build Automation, Workflows & Agents | Everperform",
    description: "Create custom AI automations, intelligent workflows, and autonomous agents with Everperform AI Studio. No-code tools to make your work more efficient and effective.",
    canonical: "https://everperform.com/ai-studio",
  });

  return (
    <div className="min-h-screen bg-background pt-16">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />

        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge variant="outline" className="mb-4 border-primary/50" data-testid="badge-hero">
              AI-Powered Automation Platform
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="gradient-text">AI Studio</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Build Your Own Automation, Workflows & Agents
            </p>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Make your work more efficient and effective with custom AI solutions. 
              No coding required - just your ideas and our intelligent platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/demo">
                <Button size="lg" className="gap-2" data-testid="button-start-building">
                  <Rocket className="w-4 h-4" />
                  Start Building
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-watch-demo">
                <Bot className="w-4 h-4" />
                Watch Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <IntegrationsSection />

      {/* Automation Categories */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Will You <span className="gradient-text">Build</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From simple automations to sophisticated AI agents, the possibilities are endless
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {automationCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover-elevate shadow-soft transition-default glass-card" data-testid={`card-category-${category.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-3`}>
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                    <CardDescription className="text-base">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Real-World <span className="gradient-text">Use Cases</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how organizations are transforming their operations with AI Studio
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {useCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover-elevate shadow-soft transition-default glass-card" data-testid={`card-usecase-${useCase.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <CardHeader>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 glass-badge flex items-center justify-center mb-2">
                      <useCase.icon className="w-5 h-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{useCase.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{useCase.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From idea to deployment in four simple steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <Card className="h-full glass-card" data-testid={`card-step-${step.number}`}>
                  <CardHeader>
                    <div className="text-4xl font-bold gradient-text mb-2">{step.number}</div>
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-muted-foreground/30" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Platform <span className="gradient-text">Features</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to build, deploy, and manage intelligent automations
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 p-4"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent glass-badge flex items-center justify-center shrink-0">
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Make Work More <span className="gradient-text">Efficient & Effective</span>
              </h2>
              <div className="space-y-4">
                {[
                  "Reduce manual, repetitive tasks by up to 80%",
                  "Respond to employee needs in real-time, 24/7",
                  "Surface insights before they become problems",
                  "Scale your HR operations without scaling headcount",
                  "Ensure consistent, compliant processes every time",
                  "Free your team to focus on strategic, human work",
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="relative overflow-hidden glass-card">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
                <CardContent className="relative p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <Lightbulb className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-4xl font-bold gradient-text">10x</div>
                      <div className="text-muted-foreground">Faster Workflows</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 rounded-lg bg-background/50">
                      <div className="text-2xl font-bold">40%</div>
                      <div className="text-sm text-muted-foreground">Cost Reduction</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-background/50">
                      <div className="text-2xl font-bold">99.9%</div>
                      <div className="text-sm text-muted-foreground">Uptime</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-background/50">
                      <div className="text-2xl font-bold">24/7</div>
                      <div className="text-sm text-muted-foreground">Availability</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-background/50">
                      <div className="text-2xl font-bold">&lt;1hr</div>
                      <div className="text-sm text-muted-foreground">Setup Time</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5">
              <CardContent className="p-8 md:p-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Build Your First <span className="gradient-text">AI Agent</span>?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join forward-thinking organizations using AI Studio to transform their workforce operations.
                  Get started today with a personalized demo.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/demo">
                    <Button size="lg" className="gap-2" data-testid="button-cta-demo">
                      <Bot className="w-4 h-4" />
                      Request a Demo
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
