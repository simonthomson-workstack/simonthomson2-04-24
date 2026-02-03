import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Activity, 
  Heart, 
  Shield, 
  Brain, 
  CheckCircle2, 
  ArrowRight,
  BarChart3,
  Users,
  LineChart,
  Lock,
  Zap,
  Target
} from "lucide-react";
import { Link } from "wouter";

const platformTabs = [
  {
    id: "performance",
    label: "Performance",
    icon: Activity,
    title: "Performance Intelligence",
    subtitle: "Measure, predict, and optimise team outcomes",
    description: "Transform performance management from periodic reviews to continuous intelligence. Get real-time visibility into team productivity, goal progress, and outcome metrics—all powered by AI that learns and adapts.",
    features: [
      "Real-time performance dashboards",
      "AI-powered goal tracking & predictions",
      "Team productivity insights",
      "Manager effectiveness metrics",
      "Continuous feedback loops",
      "Outcome-based performance signals",
    ],
    metrics: [
      { label: "Productivity Gain", value: "+23%", color: "text-green-500" },
      { label: "Goal Completion", value: "89%", color: "text-primary" },
      { label: "Review Time Saved", value: "65%", color: "text-accent" },
    ],
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    icon: Heart,
    title: "Wellbeing Analytics",
    subtitle: "Support employee health before issues arise",
    description: "Move from reactive wellness programs to proactive wellbeing intelligence. Monitor engagement, stress signals, and team dynamics in real-time to support your people when they need it most.",
    features: [
      "Continuous wellbeing monitoring",
      "Early burnout detection",
      "Team engagement tracking",
      "Pulse survey automation",
      "Psychological safety metrics",
      "Work-life balance indicators",
    ],
    metrics: [
      { label: "Burnout Prevention", value: "41%", color: "text-accent" },
      { label: "Engagement Score", value: "84%", color: "text-green-500" },
      { label: "Turnover Reduction", value: "32%", color: "text-primary" },
    ],
  },
  {
    id: "compliance",
    label: "Compliance",
    icon: Shield,
    title: "Compliance Assurance",
    subtitle: "Automated psychosocial risk management",
    description: "Stay ahead of WHS regulations with automated compliance monitoring. Track psychosocial hazards, manage risk registers, and provide board-level assurance with defensible evidence.",
    features: [
      "Psychosocial hazard detection",
      "Risk register management",
      "WHS 2024 compliance tracking",
      "Board-ready governance reports",
      "Incident documentation",
      "Audit trail & evidence logging",
    ],
    metrics: [
      { label: "Compliance Rate", value: "98%", color: "text-green-500" },
      { label: "Risk Reduction", value: "67%", color: "text-accent" },
      { label: "Audit Time Saved", value: "75%", color: "text-primary" },
    ],
  },
  {
    id: "ai",
    label: "AI Engine",
    icon: Brain,
    title: "AI Intelligence Engine",
    subtitle: "The brain powering adaptive workforce intelligence",
    description: "The Everperform AI Engine continuously learns from every interaction, improving predictions and recommendations across your entire organisation. Built AI-first—not bolted on as an afterthought.",
    features: [
      "Continuous machine learning",
      "Predictive analytics & forecasting",
      "Automated insights generation",
      "Natural language processing",
      "Pattern recognition at scale",
      "Personalised recommendations",
    ],
    metrics: [
      { label: "Prediction Accuracy", value: "94%", color: "text-primary" },
      { label: "Insights Generated", value: "10K+", color: "text-accent" },
      { label: "Learning Improvement", value: "+15%/mo", color: "text-green-500" },
    ],
  },
];

export function PlatformSection() {
  const [activeTab, setActiveTab] = useState("performance");
  
  return (
    <section id="platform" className="py-20 md:py-28">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4">Platform</Badge>
          <h2 className="text-heading-2 mb-4">
            One platform. Complete workforce intelligence.
          </h2>
          <p className="text-body-large text-muted-foreground max-w-2xl mx-auto">
            Everperform unites performance, wellbeing, and compliance into a single AI-driven platform—giving you the complete picture of your workforce.
          </p>
        </motion.div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 h-auto p-1 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-white/20 dark:border-white/10">
              {platformTabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="flex items-center gap-2 py-3 px-4 transition-all duration-200 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  data-testid={`tab-${tab.id}`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          
          {platformTabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="mt-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid lg:grid-cols-2 gap-8 items-center">
                    {/* Content Side */}
                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <tab.icon className="h-5 w-5 text-primary" />
                          </div>
                          <span className="text-sm text-muted-foreground">{tab.subtitle}</span>
                        </div>
                        <h3 className="text-heading-3 mb-4">{tab.title}</h3>
                        <p className="text-muted-foreground">{tab.description}</p>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {tab.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="pt-4">
                        <Link href="/demo">
                          <Button className="gap-2" data-testid={`button-learn-more-${tab.id}`}>
                            Learn More
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                    
                    {/* Visual Side */}
                    <div className="relative">
                      <Card className="p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border-white/30 dark:border-white/10">
                        {/* Metrics Row */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          {tab.metrics.map((metric) => (
                            <div key={metric.label} className="text-center p-4 rounded-lg bg-background/80 shadow-soft">
                              <div className={`text-2xl md:text-3xl font-bold ${metric.color}`}>
                                {metric.value}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">{metric.label}</div>
                            </div>
                          ))}
                        </div>
                        
                        {/* Mock Chart/Visual */}
                        <div className="h-48 rounded-lg bg-background/50 shadow-soft flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
                          <div className="flex items-end gap-2 h-32 px-4">
                            {[40, 65, 45, 80, 60, 90, 75, 85, 70, 95, 80, 88].map((height, i) => (
                              <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${height}%` }}
                                transition={{ duration: 0.5, delay: i * 0.05 }}
                                className="w-full bg-gradient-to-t from-primary to-primary/50 rounded-t"
                              />
                            ))}
                          </div>
                        </div>
                        
                        {/* AI Insight Card */}
                        <div className="mt-4 p-4 rounded-lg shadow-soft bg-primary/5">
                          <div className="flex items-start gap-3">
                            <Brain className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">AI-Generated Insight</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Based on current trends, your team is projected to exceed Q4 targets by 12%.
                              </p>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
