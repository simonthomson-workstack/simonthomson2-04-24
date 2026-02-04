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
  Zap
} from "lucide-react";
import { Link } from "wouter";

const platformTabs = [
  {
    id: "performance",
    label: "Performance",
    icon: Activity,
    title: "Performance Intelligence",
    subtitle: "Measure, predict, and optimise team outcomes",
    description: "Transform performance management from periodic reviews to continuous intelligence.",
    features: [
      "Real-time performance dashboards",
      "AI-powered goal tracking",
      "Manager effectiveness metrics",
      "Continuous feedback loops",
    ],
    gradient: "from-green-500/20 via-emerald-500/10 to-transparent",
    accentColor: "green-500",
    metric: { value: "+23%", label: "Average productivity gain" },
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    icon: Heart,
    title: "Wellbeing Analytics",
    subtitle: "Support employee health before issues arise",
    description: "Move from reactive wellness programs to proactive wellbeing intelligence.",
    features: [
      "Continuous wellbeing monitoring",
      "Early burnout detection",
      "Team engagement tracking",
      "Psychological safety metrics",
    ],
    gradient: "from-primary/20 via-violet-500/10 to-transparent",
    accentColor: "primary",
    metric: { value: "41%", label: "Burnout prevention rate" },
  },
  {
    id: "compliance",
    label: "Compliance",
    icon: Shield,
    title: "Compliance Assurance",
    subtitle: "Automated psychosocial risk management",
    description: "Stay ahead of WHS regulations with automated compliance monitoring.",
    features: [
      "Psychosocial hazard detection",
      "Risk register management",
      "Board-ready governance reports",
      "Audit trail & evidence logging",
    ],
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    accentColor: "amber-500",
    metric: { value: "98%", label: "Compliance rate achieved" },
  },
  {
    id: "ai",
    label: "AI Engine",
    icon: Brain,
    title: "AI Intelligence Engine",
    subtitle: "The brain powering adaptive workforce intelligence",
    description: "Continuously learns from every interaction, improving predictions across your organisation.",
    features: [
      "Predictive analytics & forecasting",
      "Automated insights generation",
      "Pattern recognition at scale",
      "Personalised recommendations",
    ],
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    accentColor: "blue-500",
    metric: { value: "94%", label: "Prediction accuracy" },
  },
];

export function PlatformSection() {
  const [activeTab, setActiveTab] = useState("performance");
  const activeContent = platformTabs.find(t => t.id === activeTab) || platformTabs[0];
  
  return (
    <section id="platform" className="py-20 md:py-28 relative overflow-hidden">
      {/* Dynamic gradient background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 bg-gradient-to-br ${activeContent.gradient}`}
        />
      </AnimatePresence>
      
      <div className="container relative px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4 glass-badge">Platform</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            One platform.
            <br />
            <span className="gradient-text">Complete workforce intelligence.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everperform unites performance, wellbeing, and compliance into a single AI-driven platform.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl glass-card">
            {platformTabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "ghost"}
                onClick={() => setActiveTab(tab.id)}
                className="gap-2 rounded-xl"
                data-testid={`tab-${tab.id}`}
              >
                <tab.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="max-w-6xl mx-auto"
          >
            {/* Large Product Visual */}
            <div className="relative mb-12">
              <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                {/* Browser chrome */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-slate-900/80">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs text-white/40 font-mono">everperform.app/{activeContent.id}</span>
                  </div>
                </div>
                
                {/* Dashboard content */}
                <div className="p-6 md:p-8 lg:p-10 min-h-[400px]">
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Left panel - Main metric */}
                    <div className="md:col-span-1 space-y-4">
                      <div className={`p-6 rounded-xl bg-gradient-to-br ${activeContent.gradient} border border-white/10`}>
                        <div className="flex items-center gap-2 mb-4">
                          <activeContent.icon className="h-5 w-5 text-white/80" />
                          <span className="text-sm text-white/60">{activeContent.label} Score</span>
                        </div>
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.5, delay: 0.2 }}
                          className="text-5xl md:text-6xl font-bold text-white mb-2"
                        >
                          {activeContent.metric.value}
                        </motion.div>
                        <p className="text-sm text-white/50">{activeContent.metric.label}</p>
                      </div>
                      
                      {/* Quick stats */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-4 rounded-lg bg-white/5 border border-white/5">
                          <Users className="h-4 w-4 text-white/50 mb-2" />
                          <div className="text-lg font-semibold text-white">2,847</div>
                          <div className="text-xs text-white/40">Active users</div>
                        </div>
                        <div className="p-4 rounded-lg bg-white/5 border border-white/5">
                          <TrendingUp className="h-4 w-4 text-green-400 mb-2" />
                          <div className="text-lg font-semibold text-green-400">+12%</div>
                          <div className="text-xs text-white/40">vs last month</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Right panel - Chart visualization */}
                    <div className="md:col-span-2 p-6 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-sm text-white/60">Trend Analysis</span>
                        <div className="flex gap-2">
                          <span className="text-xs px-2 py-1 rounded bg-white/10 text-white/60">7D</span>
                          <span className="text-xs px-2 py-1 rounded bg-primary text-white">30D</span>
                          <span className="text-xs px-2 py-1 rounded bg-white/10 text-white/60">90D</span>
                        </div>
                      </div>
                      
                      {/* Chart bars */}
                      <div className="flex items-end gap-2 h-48">
                        {[35, 45, 40, 60, 55, 70, 65, 80, 75, 85, 80, 90, 85, 95, 88].map((height, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ duration: 0.5, delay: i * 0.03 }}
                            className="flex-1 bg-gradient-to-t from-primary to-primary/40 rounded-t"
                          />
                        ))}
                      </div>
                      
                      {/* AI insight */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20"
                      >
                        <div className="flex items-start gap-3">
                          <Zap className="h-5 w-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-white/90">AI Insight</p>
                            <p className="text-xs text-white/60 mt-1">
                              Based on current trajectory, expect a 15% improvement in team outcomes by end of quarter.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating glow */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-20 bg-primary/20 rounded-full blur-[60px]" />
            </div>

            {/* Feature list and CTA */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">{activeContent.title}</h3>
                <p className="text-muted-foreground mb-6">{activeContent.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeContent.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center md:justify-end">
                <Link href="/demo">
                  <Button size="lg" className="gap-2" data-testid={`button-learn-more-${activeTab}`}>
                    See it in action
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
