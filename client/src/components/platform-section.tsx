import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Activity, 
  Heart, 
  Shield, 
  Brain, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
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
    heroGradient: "bg-gradient-to-br from-emerald-950 via-slate-950 to-slate-950",
    accentColor: "text-emerald-400",
    accentBg: "bg-emerald-500/10",
    accentBorder: "border-emerald-500/20",
    accentGlow: "shadow-emerald-500/20",
    chartBarColor: "bg-emerald-400",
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
    heroGradient: "bg-gradient-to-br from-violet-950 via-slate-950 to-slate-950",
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10",
    accentBorder: "border-violet-500/20",
    accentGlow: "shadow-violet-500/20",
    chartBarColor: "bg-violet-400",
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
    heroGradient: "bg-gradient-to-br from-amber-950 via-slate-950 to-slate-950",
    accentColor: "text-amber-400",
    accentBg: "bg-amber-500/10",
    accentBorder: "border-amber-500/20",
    accentGlow: "shadow-amber-500/20",
    chartBarColor: "bg-amber-400",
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
    heroGradient: "bg-gradient-to-br from-blue-950 via-slate-950 to-slate-950",
    accentColor: "text-blue-400",
    accentBg: "bg-blue-500/10",
    accentBorder: "border-blue-500/20",
    accentGlow: "shadow-blue-500/20",
    chartBarColor: "bg-blue-400",
    metric: { value: "94%", label: "Prediction accuracy" },
    chartData: [72, 75, 78, 82, 85, 88, 89, 91, 92, 93, 94, 94],
    image: platformAiImg,
    imageAlt: "Data analytics and AI technology",
  },
];

interface PlatformSectionProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function PlatformSection({ activeTab: externalTab, onTabChange }: PlatformSectionProps = {}) {
  const [internalTab, setInternalTab] = useState("performance");
  const activeTab = externalTab ?? internalTab;
  const setActiveTab = onTabChange ?? setInternalTab;
  const activeContent = platformTabs.find(t => t.id === activeTab) || platformTabs[0];
  
  return (
    <section id="platform" className={`relative ${activeContent.heroGradient}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/[0.03] via-transparent to-transparent" />
      <div className="flex lg:min-h-screen relative">
        {/* Sticky Side Navigation */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <div className="sticky top-0 h-screen flex flex-col justify-center px-6 z-50">
            <div className="mb-10">
              <Badge variant="secondary" className="mb-3 bg-white/10 text-white border-white/20" data-testid="badge-platform">Platform</Badge>
              <h3 className="text-lg font-semibold mb-1 text-white">Explore the pillars</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Discover how we unify your organisation's priorities
              </p>
            </div>
            
            <nav className="space-y-1 overflow-visible" data-testid="platform-sidenav">
              {platformTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      const section = document.getElementById('platform');
                      if (section) {
                        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-lg text-left transition-all duration-200 overflow-visible ${
                      isActive 
                        ? `${tab.accentBg} ${tab.accentBorder} border` 
                        : "hover:bg-white/[0.06] border border-transparent"
                    }`}
                    data-testid={`sidenav-${tab.id}`}
                  >
                    <div className={`flex items-center justify-center w-8 h-8 rounded-md transition-colors ${
                      isActive ? tab.accentBg : "bg-white/10"
                    }`}>
                      <tab.icon className={`h-4 w-4 transition-colors ${isActive ? tab.accentColor : "text-white/50"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`text-sm font-medium block ${isActive ? "text-white" : "text-white/70"}`}>
                        {tab.label}
                      </span>
                      <span className="text-[11px] text-white/40 block truncate">
                        {tab.subtitle}
                      </span>
                    </div>
                    {isActive && (
                      <div className={`w-1.5 h-1.5 rounded-full ${tab.chartBarColor}`} />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-10 pt-6 border-t border-white/10">
              <Link href="/demo">
                <Button variant="outline" size="sm" className="w-full gap-2 text-white border-white/20 bg-white/[0.06] hover:bg-white/[0.12]" data-testid="button-sidebar-demo">
                  Book a demo
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Hero Area */}
              <div className="relative py-12 md:py-20 lg:py-32">
                <div className="relative px-5 md:px-8 lg:px-12 max-w-5xl">
                  {/* Mobile tab selector */}
                  <div className="lg:hidden flex gap-2 mb-8 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
                    {platformTabs.map((tab) => (
                      <Button
                        key={tab.id}
                        variant={activeTab === tab.id ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-shrink-0 gap-1.5 text-xs ${activeTab !== tab.id ? "text-white/70" : ""}`}
                        data-testid={`mobile-tab-${tab.id}`}
                      >
                        <tab.icon className="h-3.5 w-3.5" />
                        {tab.label}
                      </Button>
                    ))}
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${activeContent.accentBg} ${activeContent.accentBorder} border mb-4 md:mb-6`}>
                        <activeContent.icon className={`h-3.5 w-3.5 ${activeContent.accentColor}`} />
                        <span className={`text-xs font-medium ${activeContent.accentColor}`}>{activeContent.label}</span>
                      </div>
                      
                      <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6 leading-[1.08] text-white">
                        {activeContent.title}
                      </h2>
                      <p className="text-base md:text-lg lg:text-xl text-white/60 mb-6 md:mb-8 max-w-xl leading-relaxed">
                        {activeContent.description}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <Link href="/demo">
                          <Button className="gap-2" data-testid={`button-demo-hero-${activeTab}`}>
                            See it in action
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Link href="/demo">
                          <Button variant="outline" className="gap-2 backdrop-blur-md bg-white/[0.08]" data-testid={`button-learn-${activeTab}`}>
                            Learn more
                          </Button>
                        </Link>
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="hidden md:block"
                    >
                      <div className="relative aspect-[4/3] max-w-lg ml-auto rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                        <img 
                          src={activeContent.image} 
                          alt={activeContent.imageAlt}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        
                        {/* Floating metric card on image */}
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="absolute bottom-3 left-3 right-3 md:bottom-4 md:left-4 md:right-4 rounded-lg bg-black/50 backdrop-blur-2xl border border-white/10 p-3 md:p-4"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <p className="text-[10px] md:text-xs text-white/50 uppercase tracking-wider">Key Impact</p>
                              <p className={`text-xl md:text-2xl font-bold ${activeContent.accentColor}`}>{activeContent.metric.value}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-[10px] md:text-xs text-white/70">{activeContent.metric.label}</p>
                              <div className="flex items-center gap-1 mt-1 justify-end">
                                <TrendingUp className="h-3 w-3 text-emerald-400" />
                                <span className="text-[11px] text-emerald-400">Verified</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
              
              {/* Content Area */}
              <div className="py-10 md:py-16 lg:py-24 border-t border-white/[0.06]">
                <div className="px-4 md:px-8 lg:px-12 max-w-5xl">
                  {/* Capabilities Grid */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mb-10 md:mb-20"
                  >
                    <div className="mb-5 md:mb-8">
                      <p className={`text-xs md:text-sm font-semibold ${activeContent.accentColor} mb-1.5 md:mb-2 tracking-wider uppercase`}>Capabilities</p>
                      <h3 className="text-lg md:text-2xl lg:text-3xl font-bold text-white">
                        What you get with {activeContent.label}
                      </h3>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
                      {activeContent.features.map((feature, index) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.05 * index }}
                        >
                          <div className="p-3 md:p-4 flex items-start gap-2.5 md:gap-3 rounded-lg bg-white/[0.05] border border-white/10">
                            <div className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-full ${activeContent.accentBg} flex items-center justify-center`}>
                              <CheckCircle2 className={`h-3.5 w-3.5 ${activeContent.accentColor}`} />
                            </div>
                            <span className="text-xs md:text-sm font-medium leading-snug text-white/80">{feature}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                  
                  {/* Metrics and Chart Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 items-stretch">
                    {/* Left - Key Metric */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <div className="p-4 md:p-8 h-full flex flex-col justify-between rounded-lg bg-white/[0.05] border border-white/10">
                        <div>
                          <div className="flex items-center gap-2.5 md:gap-3 mb-4 md:mb-8">
                            <div className={`p-1.5 md:p-2.5 rounded-lg ${activeContent.accentBg}`}>
                              <activeContent.icon className={`h-4 w-4 md:h-5 md:w-5 ${activeContent.accentColor}`} />
                            </div>
                            <span className="text-xs md:text-sm font-medium text-white/50">{activeContent.label} Impact</span>
                          </div>
                          
                          <div className={`text-3xl md:text-6xl lg:text-7xl font-bold ${activeContent.accentColor} mb-1 md:mb-2 tracking-tight`}>
                            {activeContent.metric.value}
                          </div>
                          <p className="text-sm md:text-lg text-white/50">{activeContent.metric.label}</p>
                        </div>
                        
                        <div className="mt-4 md:mt-8 pt-3 md:pt-6 border-t border-white/10">
                          <div className="flex items-center gap-2 text-xs md:text-sm text-white/50">
                            <TrendingUp className="h-3.5 w-3.5 md:h-4 md:w-4 text-emerald-400 flex-shrink-0" />
                            <span>Consistent improvement over 12 months</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                    
                    {/* Right - Chart Visualization */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      <div className="p-4 md:p-8 h-full flex flex-col rounded-lg bg-white/[0.05] border border-white/10">
                        <div className="flex items-center justify-between mb-3 md:mb-6 flex-wrap gap-2">
                          <span className="text-xs md:text-sm font-medium text-white/50">Trend Over Time</span>
                          <div className="flex gap-1.5 md:gap-2">
                            <BarChart3 className="h-3.5 w-3.5 md:h-4 md:w-4 text-white/30" />
                            <LineChart className="h-3.5 w-3.5 md:h-4 md:w-4 text-white/30" />
                            <PieChart className="h-3.5 w-3.5 md:h-4 md:w-4 text-white/30" />
                          </div>
                        </div>
                        
                        {/* Chart bars */}
                        <div className="flex items-end gap-[3px] md:gap-1.5 h-28 md:h-48 mb-3 md:mb-6 flex-1">
                          {activeContent.chartData.map((height, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              animate={{ height: `${height}%` }}
                              transition={{ duration: 0.5, delay: i * 0.04 }}
                              className={`flex-1 ${activeContent.chartBarColor} rounded-sm opacity-70`}
                            />
                          ))}
                        </div>
                        
                        {/* AI Insight */}
                        <div className={`p-2.5 md:p-4 rounded-lg ${activeContent.accentBg} ${activeContent.accentBorder} border`}>
                          <div className="flex items-start gap-2 md:gap-3">
                            <Zap className={`h-3.5 w-3.5 md:h-4 md:w-4 ${activeContent.accentColor} flex-shrink-0 mt-0.5`} />
                            <div>
                              <p className="text-xs md:text-sm font-medium text-white">AI Insight</p>
                              <p className="text-[11px] md:text-xs text-white/50 mt-0.5">
                                Based on current trajectory, expect continued improvement in the coming quarter.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-8 md:mt-16 text-center"
                  >
                    <Link href="/demo">
                      <Button size="lg" className="gap-2 w-full sm:w-auto" data-testid={`button-demo-${activeTab}`}>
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
