import { motion } from "framer-motion";
import { Database, Brain, LineChart } from "lucide-react";
import { Card } from "@/components/ui/card";
import backgroundImage from "@assets/image_1770294100576.jpg";

const steps = [
  {
    icon: Database,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    number: "01",
    title: "Connect your data",
    description: "Seamlessly integrate with your HRIS, surveys, and productivity tools to gather workforce data securely.",
  },
  {
    icon: Brain,
    iconBg: "bg-violet-500/20",
    iconColor: "text-violet-400",
    number: "02",
    title: "AI finds the patterns",
    description: "Our AI engine processes performance, wellbeing, and compliance signals to identify trends and risks.",
  },
  {
    icon: LineChart,
    iconBg: "bg-amber-500/20",
    iconColor: "text-amber-400",
    number: "03",
    title: "Drive better outcomes",
    description: "Get actionable insights that improve continuously as the system learns from your organisation.",
  },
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

const animationDuration = 6;

export function HowItWorksSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-background/30 dark:bg-background/60" />
      
      <div className="container relative px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Built to work together
            <br />
            <span className="text-muted-foreground">as one.</span>
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-center max-w-6xl mx-auto">
          <div className="relative h-64 md:h-72">
            <svg viewBox="0 0 800 300" className="w-full h-full" fill="none" preserveAspectRatio="xMidYMid meet">
              <line 
                x1="50" y1="150" 
                x2="190" y2="150" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeOpacity="0.2"
              />
              <line 
                x1="260" y1="150" 
                x2="350" y2="150" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeOpacity="0.2"
              />
              <line 
                x1="450" y1="150" 
                x2="540" y2="150" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeOpacity="0.2"
              />
              <line 
                x1="610" y1="150" 
                x2="750" y2="150" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeOpacity="0.2"
              />
            </svg>
            
            <motion.div 
              className="absolute left-[28%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-primary flex items-center justify-center z-10"
              animate={{
                boxShadow: [
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  "0 0 20px 6px hsl(var(--primary) / 0.4)",
                  "0 0 30px 12px hsl(var(--primary) / 0.7)",
                  "0 0 30px 12px hsl(var(--primary) / 0.7)",
                  "0 0 20px 6px hsl(var(--primary) / 0.4)",
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                ],
              }}
              transition={{
                duration: animationDuration + 2,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.15, 0.20, 0.25, 0.30, 0.35, 0.40, 1],
              }}
              data-testid="node-data-source"
            >
              <Database className="h-4 w-4 text-white" />
            </motion.div>
            
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <motion.div 
                className="w-16 h-16 rounded-2xl bg-background border-2 border-border flex items-center justify-center"
                animate={{
                  scale: [1, 1, 1.05, 1.12, 1.12, 1.05, 1, 1],
                  boxShadow: [
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    "0 0 25px 8px hsl(var(--primary) / 0.3)",
                    "0 0 40px 16px hsl(var(--primary) / 0.5)",
                    "0 0 40px 16px hsl(var(--primary) / 0.5)",
                    "0 0 25px 8px hsl(var(--primary) / 0.3)",
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  ],
                }}
                transition={{
                  duration: animationDuration + 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  times: [0, 0.40, 0.45, 0.50, 0.55, 0.60, 0.65, 1],
                }}
                data-testid="node-everperform"
              >
                <EverperformIcon size={40} />
              </motion.div>
            </div>
            
            <motion.div 
              className="absolute left-[72%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-background border-2 border-border flex items-center justify-center z-10"
              animate={{
                boxShadow: [
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  "0 0 20px 6px rgba(245, 158, 11, 0.35)",
                  "0 0 30px 12px rgba(245, 158, 11, 0.6)",
                  "0 0 30px 12px rgba(245, 158, 11, 0.6)",
                  "0 0 20px 6px rgba(245, 158, 11, 0.35)",
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                ],
              }}
              transition={{
                duration: animationDuration + 2,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.65, 0.70, 0.75, 0.80, 0.85, 0.90, 1],
              }}
              data-testid="node-insights"
            >
              <LineChart className="h-4 w-4 text-amber-500" />
            </motion.div>
          </div>
          
          <div className="space-y-3">
            <div className="hidden lg:flex gap-1.5 mb-4">
              {Array.from({ length: 15 }).map((_, i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-muted-foreground/20" />
              ))}
            </div>
            
            {steps.map((step) => (
              <Card key={step.title} className="p-4 bg-card/80 backdrop-blur-sm border-border/50" data-testid={`card-step-${step.number}`}>
                <step.icon className={`h-4 w-4 ${step.iconColor} mb-3`} />
                <h3 className="text-sm font-semibold mb-1">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col items-center mt-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-primary/50" />
            <div className="w-3 h-3 rounded-full bg-primary/30 border border-primary/50" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-primary/50" />
          </div>
          
          <div 
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20"
            data-testid="indicator-ep-score"
          >
            <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">EP</span>
            </div>
            <span className="text-sm font-medium text-muted-foreground">Your unified EP Score</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
