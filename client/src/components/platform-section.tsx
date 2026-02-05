import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Activity, 
  Heart, 
  Shield, 
  Brain, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  Users,
  Zap,
  BarChart3,
  LineChart,
  PieChart
} from "lucide-react";
import { Link } from "wouter";

import platformPerformanceImg from "@/assets/images/platform-performance.jpg";
import platformWellbeingImg from "@/assets/images/platform-wellbeing.jpg";
import platformComplianceImg from "@/assets/images/platform-compliance.jpg";
import platformAiImg from "@/assets/images/platform-ai.jpg";

const platformTabs = [
  {
    id: "performance",
    label: "Performance",
    icon: Activity,
    title: "Performance Intelligence",
    subtitle: "Measure, predict, and optimise team outcomes",
    description: "Transform performance management from periodic reviews to continuous intelligence. Our AI-driven system monitors team dynamics, identifies high performers, and provides actionable insights to drive productivity.",
    features: [
      "Real-time performance dashboards",
      "AI-powered goal tracking",
      "Manager effectiveness metrics",
      "Continuous feedback loops",
      "Predictive productivity forecasting",
      "Team dynamics analysis",
    ],
    gradient: "from-green-500/10 via-emerald-500/5 to-transparent",
    heroGradient: "bg-gradient-to-r from-green-500/10 via-emerald-500/5 to-transparent",
    overlayGradient: "bg-gradient-to-t from-green-500/20 to-transparent",
    accentColor: "text-green-500",
    bgAccent: "bg-green-500",
    metric: { value: "+23%", label: "Average productivity gain" },
    chartData: [35, 42, 38, 55, 48, 65, 58, 72, 68, 85, 78, 92],
    image: platformPerformanceImg,
    imageAlt: "Team collaborating on performance goals",
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    icon: Heart,
    title: "Wellbeing Analytics",
    subtitle: "Support employee health before issues arise",
    description: "Move from reactive wellness programs to proactive wellbeing intelligence. Detect early warning signs, track engagement trends, and create psychologically safe workplaces.",
    features: [
      "Continuous wellbeing monitoring",
      "Early burnout detection",
      "Team engagement tracking",
      "Psychological safety metrics",
      "Work-life balance insights",
      "Mental health trend analysis",
    ],
    gradient: "from-primary/10 via-violet-500/5 to-transparent",
    heroGradient: "bg-gradient-to-r from-violet-500/10 via-purple-500/5 to-transparent",
    overlayGradient: "bg-gradient-to-t from-violet-500/20 to-transparent",
    accentColor: "text-primary",
    bgAccent: "bg-primary",
    metric: { value: "41%", label: "Burnout prevention rate" },
    chartData: [45, 52, 48, 62, 55, 70, 65, 78, 72, 88, 82, 95],
    image: platformWellbeingImg,
    imageAlt: "Employee wellness and mindfulness",
  },
  {
    id: "compliance",
    label: "Compliance",
    icon: Shield,
    title: "Compliance Assurance",
    subtitle: "Automated psychosocial risk management",
    description: "Stay ahead of WHS regulations with automated compliance monitoring. Generate board-ready reports, maintain audit trails, and ensure your organisation meets all regulatory requirements.",
    features: [
      "Psychosocial hazard detection",
      "Risk register management",
      "Board-ready governance reports",
      "Audit trail & evidence logging",
      "Regulatory change alerts",
      "Automated compliance scoring",
    ],
    gradient: "from-amber-500/10 via-orange-500/5 to-transparent",
    heroGradient: "bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent",
    overlayGradient: "bg-gradient-to-t from-amber-500/20 to-transparent",
    accentColor: "text-amber-500",
    bgAccent: "bg-amber-500",
    metric: { value: "98%", label: "Compliance rate achieved" },
    chartData: [88, 90, 89, 92, 91, 95, 94, 97, 96, 98, 97, 99],
    image: platformComplianceImg,
    imageAlt: "Professional reviewing compliance documents",
  },
  {
    id: "ai",
    label: "AI Engine",
    icon: Brain,
    title: "AI Intelligence Engine",
    subtitle: "The brain powering adaptive workforce intelligence",
    description: "Our AI engine continuously learns from every interaction, improving predictions across your organisation. Get personalised recommendations, automated insights, and pattern recognition at scale.",
    features: [
      "Predictive analytics & forecasting",
      "Automated insights generation",
      "Pattern recognition at scale",
      "Personalised recommendations",
      "Natural language processing",
      "Continuous learning models",
    ],
    gradient: "from-blue-500/10 via-cyan-500/5 to-transparent",
    heroGradient: "bg-gradient-to-r from-blue-500/10 via-cyan-500/5 to-transparent",
    overlayGradient: "bg-gradient-to-t from-blue-500/20 to-transparent",
    accentColor: "text-blue-500",
    bgAccent: "bg-blue-500",
    metric: { value: "94%", label: "Prediction accuracy" },
    chartData: [72, 75, 78, 82, 85, 88, 89, 91, 92, 93, 94, 94],
    image: platformAiImg,
    imageAlt: "Data analytics and AI technology",
  },
];

export function PlatformSection() {
  const [activeTab, setActiveTab] = useState("performance");
  const activeContent = platformTabs.find(t => t.id === activeTab) || platformTabs[0];
  
  return (
    <section id="platform" className="relative overflow-hidden bg-background">
      <div className="flex min-h-screen">
        {/* Sticky Side Navigation */}
        <div className="hidden lg:block w-64 flex-shrink-0 border-r border-border/50">
          <div className="sticky top-0 h-screen py-20 px-6">
            <div className="mb-8">
              <Badge variant="secondary" className="mb-4 glass-badge">Platform</Badge>
              <p className="text-sm text-muted-foreground">
                Discover how we unify your organisation's priorities
              </p>
            </div>
            
            <nav className="space-y-2 p-3 rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 animate-pulse-subtle">
              <p className="text-xs font-medium text-primary/70 uppercase tracking-wider mb-3 px-1">Select a pillar</p>
              {platformTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                    activeTab === tab.id 
                      ? "bg-primary/10 border-l-2 border-primary shadow-sm" 
                      : "hover:bg-muted/50 hover:border-l-2 hover:border-primary/30"
                  }`}
                  data-testid={`sidenav-${tab.id}`}
                >
                  <div className={`w-2 h-2 rounded-full ${activeTab === tab.id ? tab.bgAccent : "bg-muted-foreground/30"}`} />
                  <span className={`text-sm font-medium ${activeTab === tab.id ? "text-foreground" : "text-muted-foreground"}`}>
                    {tab.label.toUpperCase()}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1">
          {/* Hero Section for active tab */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Hero Area */}
              <div className={`relative py-24 md:py-32 lg:py-40 transition-all duration-500 ${activeContent.heroGradient}`}>
                <div className="container px-4 md:px-6">
                  {/* Mobile tab selector */}
                  <div className="lg:hidden flex gap-2 mb-8 overflow-x-auto pb-2">
                    {platformTabs.map((tab) => (
                      <Button
                        key={tab.id}
                        variant={activeTab === tab.id ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setActiveTab(tab.id)}
                        className="flex-shrink-0 gap-2"
                        data-testid={`mobile-tab-${tab.id}`}
                      >
                        <tab.icon className="h-4 w-4" />
                        {tab.label}
                      </Button>
                    ))}
                  </div>
                  
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                        {activeContent.title.split(" ")[0]}.{" "}
                        <span className="text-muted-foreground">
                          {activeContent.title.split(" ").slice(1).join(" ")}
                        </span>
                      </h2>
                      <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
                        {activeContent.description}
                      </p>
                      <Link href="/demo">
                        <Button variant="outline" className="gap-2" data-testid={`button-learn-${activeTab}`}>
                          Learn more
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="hidden lg:block"
                    >
                      <div className="relative aspect-square max-w-md ml-auto rounded-2xl overflow-hidden shadow-2xl border border-border/20">
                        <img 
                          src={activeContent.image} 
                          alt={activeContent.imageAlt}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute inset-0 ${activeContent.overlayGradient} mix-blend-overlay`} />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
              
              {/* Light Content Area */}
              <div className="bg-background py-16 md:py-24">
                <div className="container px-4 md:px-6">
                  {/* Capabilities Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mb-16"
                  >
                    <p className="text-sm font-medium text-muted-foreground mb-3 tracking-wider">CAPABILITIES</p>
                    <h3 className="text-2xl md:text-3xl font-bold mb-8">
                      Built to deliver the most comprehensive
                      <br />
                      <span className={activeContent.accentColor}>insights across your organisation</span>
                    </h3>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {activeContent.features.map((feature, index) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.1 * index }}
                          className="flex items-center gap-3 p-4 rounded-lg border border-border/50 bg-card/50"
                        >
                          <CheckCircle2 className={`h-5 w-5 ${activeContent.accentColor} flex-shrink-0`} />
                          <span className="text-sm font-medium">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                  
                  {/* Metrics and Chart Section */}
                  <div className="grid lg:grid-cols-2 gap-8 items-center">
                    {/* Left - Key Metric */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="p-8 rounded-2xl border border-border/50 bg-card/50"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className={`p-2 rounded-lg ${activeContent.bgAccent}/10`}>
                          <activeContent.icon className={`h-6 w-6 ${activeContent.accentColor}`} />
                        </div>
                        <span className="text-sm font-medium text-muted-foreground">{activeContent.label} Impact</span>
                      </div>
                      
                      <div className={`text-6xl md:text-7xl font-bold ${activeContent.accentColor} mb-3`}>
                        {activeContent.metric.value}
                      </div>
                      <p className="text-lg text-muted-foreground">{activeContent.metric.label}</p>
                      
                      <div className="mt-8 pt-6 border-t border-border/50">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span>Consistent improvement over 12 months</span>
                        </div>
                      </div>
                    </motion.div>
                    
                    {/* Right - Chart Visualization */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="p-8 rounded-2xl border border-border/50 bg-card/50"
                    >
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-sm font-medium text-muted-foreground">Trend Over Time</span>
                        <div className="flex gap-2">
                          <BarChart3 className="h-4 w-4 text-muted-foreground" />
                          <LineChart className="h-4 w-4 text-muted-foreground" />
                          <PieChart className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                      
                      {/* Chart bars */}
                      <div className="flex items-end gap-2 h-48 mb-6">
                        {activeContent.chartData.map((height, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                            className={`flex-1 ${activeContent.bgAccent} rounded-t opacity-80`}
                          />
                        ))}
                      </div>
                      
                      {/* AI Insight */}
                      <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
                        <div className="flex items-start gap-3">
                          <Zap className="h-5 w-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium">AI Insight</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Based on current trajectory, expect continued improvement in the coming quarter.
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mt-12 text-center"
                  >
                    <Link href="/demo">
                      <Button size="lg" className="gap-2" data-testid={`button-demo-${activeTab}`}>
                        See {activeContent.label} in action
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
