import { motion, useInView } from "framer-motion";
import { Database, Brain, LineChart, Shield, Heart, TrendingUp, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useRef } from "react";
import backgroundImage from "@assets/image_1770294100576.webp";

const steps = [
  {
    icon: Database,
    iconColor: "text-emerald-400",
    accentColor: "border-emerald-500/30",
    glowColor: "rgba(16, 185, 129, 0.4)",
    number: "01",
    title: "Connect your workforce data",
    description: "Integrate your HRIS, practice management systems, and wellbeing platforms into one secure pipeline. Everperform unifies people data across performance reviews, employee health signals, and compliance records — so nothing falls through the cracks.",
    details: ["HRIS & People Systems", "Practice Management", "Wellbeing Platforms", "Engagement Surveys"],
  },
  {
    icon: Brain,
    iconColor: "text-violet-400",
    accentColor: "border-violet-500/30",
    glowColor: "rgba(139, 92, 246, 0.4)",
    number: "02",
    title: "AI maps the patterns",
    description: "Our AI engine cross-references performance metrics, wellbeing signals, and compliance data to surface hidden correlations — identifying burnout risk, psychosocial hazards, and productivity trends before they become problems.",
    details: ["Performance Analytics", "Wellbeing Monitoring", "Compliance Automation", "Risk Prediction"],
  },
  {
    icon: LineChart,
    iconColor: "text-amber-400",
    accentColor: "border-amber-500/30",
    glowColor: "rgba(245, 158, 11, 0.4)",
    number: "03",
    title: "Drive measurable outcomes",
    description: "Receive a unified EP Score linking performance, wellbeing, and compliance at every level — from individual to organisation. Actionable guidance adapts continuously as the system learns your workforce patterns.",
    details: ["EP Score Dashboard", "Predictive Forecasting", "Board-Ready Reports", "Continuous Learning"],
  },
];

const pillars = [
  { icon: TrendingUp, label: "Performance", color: "text-emerald-400" },
  { icon: Heart, label: "Wellbeing", color: "text-rose-400" },
  { icon: Shield, label: "Compliance", color: "text-blue-400" },
];

function EverperformIcon({ size = 48 }: { size?: number }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="flowLogoGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <circle 
        cx="16" 
        cy="16" 
        r="12" 
        stroke="url(#flowLogoGradient)" 
        strokeWidth="7" 
        fill="none"
      />
    </svg>
  );
}

function TimelineNode({ step, index, isInView }: { step: typeof steps[0]; index: number; isInView: boolean }) {
  const delay = index * 0.5;
  
  return (
    <div className="flex flex-col items-center flex-1 min-w-0">
      <motion.div
        className={`relative w-14 h-14 rounded-xl bg-card border-2 ${step.accentColor} flex items-center justify-center z-10`}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: delay + 0.1 }}
      >
        <motion.div
          className="absolute inset-0 rounded-xl"
          animate={isInView ? {
            boxShadow: [
              `0 0 0px 0px ${step.glowColor.replace("0.4", "0")}`,
              `0 0 20px 4px ${step.glowColor}`,
              `0 0 0px 0px ${step.glowColor.replace("0.4", "0")}`,
            ],
          } : {}}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: delay + 0.5,
            ease: "easeInOut",
          }}
        />
        <step.icon className={`h-6 w-6 ${step.iconColor} relative z-10`} />
      </motion.div>

      <motion.div
        className="mt-1.5 text-sm font-bold text-muted-foreground/60"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: delay + 0.2 }}
      >
        {step.number}
      </motion.div>
    </div>
  );
}

function StepCard({ step, index, isInView }: { step: typeof steps[0]; index: number; isInView: boolean }) {
  const delay = index * 0.5 + 0.3;

  return (
    <motion.div
      className="flex-1 min-w-0"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
    >
      <Card
        className={`p-4 bg-card/90 backdrop-blur-sm border-border/50 h-full`}
        data-testid={`card-step-${step.number}`}
      >
        <div className="flex items-center gap-2 mb-2">
          <step.icon className={`h-4 w-4 ${step.iconColor} shrink-0`} />
          <h3 className="text-sm font-semibold leading-tight">{step.title}</h3>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed mb-3">{step.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {step.details.map((detail) => (
            <span
              key={detail}
              className="text-[10px] px-2 py-0.5 rounded-full bg-muted/50 text-muted-foreground/80 border border-border/30"
            >
              {detail}
            </span>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section className="py-6 md:py-10 relative overflow-hidden" ref={sectionRef}>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-background/30 dark:bg-background/60" />
      
      <div className="container relative px-4 md:px-6">
        <div className="text-center mb-5">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Built to work together
            <br />
            <span className="text-muted-foreground">as one.</span>
          </h2>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <div className="hidden md:block relative mb-4">
            <div className="grid grid-cols-3 gap-3">
              {steps.map((step, index) => (
                <div key={step.number} className="relative flex justify-center">
                  <TimelineNode step={step} index={index} isInView={isInView} />
                  {index < steps.length - 1 && (
                    <div className="absolute top-7 left-[calc(50%+2rem)] right-[calc(-50%+2rem)] h-[2px]">
                      <div className="absolute inset-0 bg-border/30" />
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary/60 to-primary/20"
                        initial={{ width: "0%" }}
                        animate={isInView ? { width: "100%" } : {}}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.5 + 0.3,
                          ease: "easeInOut",
                        }}
                      />
                      <motion.div
                        className="absolute top-1/2 -translate-y-1/2"
                        initial={{ left: "0%", opacity: 0 }}
                        animate={isInView ? { left: ["0%", "100%"], opacity: [0, 1, 0] } : {}}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.5 + 0.3,
                          ease: "easeInOut",
                        }}
                      >
                        <ArrowRight className="h-3 w-3 text-primary/60" />
                      </motion.div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:grid md:grid-cols-3 gap-3">
            {steps.map((step, index) => (
              <StepCard key={step.number} step={step} index={index} isInView={isInView} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 1.8 }}
            className="flex items-center justify-center gap-4 mt-4"
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-border" />
            
            <div 
              className="flex items-center gap-3 px-4 py-2 rounded-full bg-card/80 backdrop-blur-sm border border-border/50"
              data-testid="indicator-ep-score"
            >
              <div className="flex items-center gap-1.5">
                {pillars.map((pillar) => (
                  <pillar.icon key={pillar.label} className={`h-3.5 w-3.5 ${pillar.color}`} />
                ))}
              </div>
              <div className="w-px h-4 bg-border/50" />
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-primary">EP</span>
                </div>
                <span className="text-xs font-medium text-muted-foreground">Your unified EP Score</span>
              </div>
            </div>

            <div className="h-px w-12 bg-gradient-to-l from-transparent to-border" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
