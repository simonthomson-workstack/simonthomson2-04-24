import { motion } from "framer-motion";
import { Database, Brain, LineChart, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: Database,
    iconColor: "text-green-500",
    title: "We connect to your existing systems.",
    description: "Everperform seamlessly integrates with your HRIS, surveys, and productivity tools to gather workforce data securely.",
  },
  {
    icon: Brain,
    iconColor: "text-violet-500",
    title: "AI analyzes patterns in real-time.",
    description: "Our AI engine processes performance, wellbeing, and compliance signals to identify trends and risks.",
  },
  {
    icon: LineChart,
    iconColor: "text-primary",
    title: "The system improves with every interaction.",
    description: "Everperform learns from your data, resulting in better outcomes for your organisation.",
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

const straightFlowPath = "M80 150 L320 150 L480 150 L720 150";
const animationDuration = 4;

export function HowItWorksSection() {
  return (
    <section className="py-24 md:py-32 bg-muted/30 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
        backgroundSize: '32px 32px'
      }} />
      
      <div className="container relative px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Built to work together
            <br />
            <span className="text-muted-foreground">as one.</span>
          </h2>
        </div>
        
        {/* Main content - Chart and Cards in a row */}
        <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-center max-w-6xl mx-auto">
          {/* Left - Animated Flow Diagram */}
          <div className="relative h-72 md:h-80">
            {/* Flow diagram SVG */}
            <svg viewBox="0 0 800 300" className="w-full h-full" fill="none" preserveAspectRatio="xMidYMid meet">
              {/* Main straight line path */}
              <path
                d={straightFlowPath}
                stroke="currentColor"
                strokeWidth="3"
                strokeOpacity="0.15"
                fill="none"
                strokeLinecap="round"
              />
              
              {/* Animated pulsing dot traveling the path */}
              <motion.circle
                r="8"
                fill="hsl(var(--primary))"
                animate={{
                  offsetDistance: ["0%", "100%"],
                }}
                transition={{
                  duration: animationDuration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 1,
                }}
                style={{
                  offsetPath: `path('${straightFlowPath}')`,
                  filter: "drop-shadow(0 0 8px hsl(var(--primary)))",
                }}
              />
              
              {/* Trailing glow effect */}
              <motion.circle
                r="12"
                fill="hsl(var(--primary))"
                opacity={0.3}
                animate={{
                  offsetDistance: ["0%", "100%"],
                }}
                transition={{
                  duration: animationDuration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 1,
                  delay: 0.05,
                }}
                style={{
                  offsetPath: `path('${straightFlowPath}')`,
                }}
              />
              
              {/* Second trailing dot */}
              <motion.circle
                r="5"
                fill="hsl(var(--primary))"
                opacity={0.5}
                animate={{
                  offsetDistance: ["0%", "100%"],
                }}
                transition={{
                  duration: animationDuration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 1,
                  delay: 0.1,
                }}
                style={{
                  offsetPath: `path('${straightFlowPath}')`,
                }}
              />
            </svg>
            
            {/* Data source node - left (Server/Database) */}
            <motion.div 
              className="absolute left-[8%] top-1/2 -translate-y-1/2 w-16 h-16 rounded-xl bg-primary flex items-center justify-center shadow-lg"
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: animationDuration + 1,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.15, 0.3],
              }}
            >
              <Database className="h-7 w-7 text-white" />
            </motion.div>
            
            {/* Center - Everperform Icon */}
            <motion.div 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-2xl bg-background border-2 border-border shadow-lg flex items-center justify-center"
              animate={{
                scale: [1, 1, 1.1, 1.1, 1],
                borderColor: [
                  "hsl(var(--border))",
                  "hsl(var(--border))",
                  "hsl(var(--primary) / 0.5)",
                  "hsl(var(--primary) / 0.5)",
                  "hsl(var(--border))",
                ],
              }}
              transition={{
                duration: animationDuration + 1,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.35, 0.45, 0.55, 0.7],
              }}
            >
              <EverperformIcon size={48} />
            </motion.div>
            
            {/* Insights node - right (Chart) */}
            <motion.div 
              className="absolute right-[8%] top-1/2 -translate-y-1/2 w-16 h-16 rounded-xl bg-background border-2 border-border flex items-center justify-center shadow-lg"
              animate={{
                scale: [1, 1, 1, 1.1, 1],
                borderColor: [
                  "hsl(var(--border))",
                  "hsl(var(--border))",
                  "hsl(var(--border))",
                  "hsl(var(--amber-500) / 0.5)",
                  "hsl(var(--border))",
                ],
              }}
              transition={{
                duration: animationDuration + 1,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.6, 0.75, 0.85, 1],
              }}
            >
              <LineChart className="h-7 w-7 text-amber-500" />
            </motion.div>
            
            {/* Check icon - appears at end of animation */}
            <motion.div 
              className="absolute right-[5%] top-[25%] w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-lg"
              animate={{
                scale: [0, 0, 0, 1.2, 1],
                opacity: [0, 0, 0, 1, 1],
              }}
              transition={{
                duration: animationDuration + 1,
                repeat: Infinity,
                ease: "easeOut",
                times: [0, 0.7, 0.8, 0.9, 1],
              }}
            >
              <CheckCircle className="h-5 w-5 text-white" />
            </motion.div>
            
            {/* Labels below icons */}
            <div className="absolute left-[8%] top-[68%] -translate-x-1/2 text-center">
              <p className="text-xs text-muted-foreground font-medium">Data Sources</p>
            </div>
            <div className="absolute left-1/2 top-[68%] -translate-x-1/2 text-center">
              <p className="text-xs text-muted-foreground font-medium">Everperform AI</p>
            </div>
            <div className="absolute right-[8%] top-[68%] translate-x-1/2 text-center">
              <p className="text-xs text-muted-foreground font-medium">Insights</p>
            </div>
          </div>
          
          {/* Right - Step Cards stacked */}
          <div className="space-y-3">
            {/* Dotted line at top */}
            <div className="hidden lg:flex gap-1.5 mb-4">
              {Array.from({ length: 15 }).map((_, i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-muted-foreground/20" />
              ))}
            </div>
            
            {steps.map((step) => (
              <Card key={step.title} className="p-4 bg-card/80 backdrop-blur-sm border-border/50">
                <step.icon className={`h-4 w-4 ${step.iconColor} mb-3`} />
                <h3 className="text-sm font-semibold mb-1">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
