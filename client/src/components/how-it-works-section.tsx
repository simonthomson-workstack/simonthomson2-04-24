import { motion } from "framer-motion";
import { Database, Brain, LineChart, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import backgroundImage from "@assets/image_1770294100576.jpg";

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

const fullPath = "M50 150 L750 150";
const animationDuration = 4;

export function HowItWorksSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      {/* Slight overlay for better text contrast */}
      <div className="absolute inset-0 bg-background/30 dark:bg-background/60" />
      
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
          <div className="relative h-64 md:h-72">
            {/* Flow diagram SVG */}
            <svg viewBox="0 0 800 300" className="w-full h-full" fill="none" preserveAspectRatio="xMidYMid meet">
              {/* Full continuous line */}
              <line 
                x1="50" y1="150" 
                x2="750" y2="150" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeOpacity="0.15"
              />
              
              {/* Animated blue dot traveling along the path */}
              <motion.circle
                r="8"
                fill="hsl(var(--primary))"
                animate={{
                  offsetDistance: ["0%", "100%"],
                }}
                transition={{
                  duration: animationDuration,
                  repeat: Infinity,
                  ease: "linear",
                  repeatDelay: 1,
                }}
                style={{
                  offsetPath: `path('${fullPath}')`,
                  filter: "drop-shadow(0 0 12px hsl(var(--primary)))",
                }}
              />
              
              {/* Trailing glow */}
              <motion.circle
                r="16"
                fill="hsl(var(--primary))"
                opacity={0.15}
                animate={{
                  offsetDistance: ["0%", "100%"],
                }}
                transition={{
                  duration: animationDuration,
                  repeat: Infinity,
                  ease: "linear",
                  repeatDelay: 1,
                  delay: 0.02,
                }}
                style={{
                  offsetPath: `path('${fullPath}')`,
                }}
              />
            </svg>
            
            {/* Data source node - Database icon with glow effect */}
            <motion.div 
              className="absolute left-[28%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-primary flex items-center justify-center z-10"
              animate={{
                boxShadow: [
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  "0 0 30px 8px hsl(var(--primary) / 0.6)",
                  "0 0 30px 8px hsl(var(--primary) / 0.6)",
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                ],
              }}
              transition={{
                duration: animationDuration + 1,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.2, 0.25, 0.35, 0.4],
              }}
            >
              <Database className="h-4 w-4 text-white" />
            </motion.div>
            
            {/* Center - Everperform Icon with expansion effect */}
            <motion.div 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-2xl bg-background border-2 border-border flex items-center justify-center z-10"
              animate={{
                scale: [1, 1, 1.15, 1.15, 1],
                boxShadow: [
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  "0 0 40px 12px hsl(var(--primary) / 0.4)",
                  "0 0 40px 12px hsl(var(--primary) / 0.4)",
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                ],
              }}
              transition={{
                duration: animationDuration + 1,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.45, 0.5, 0.6, 0.65],
              }}
            >
              <EverperformIcon size={40} />
            </motion.div>
            
            {/* Insights node - Chart icon with glow effect */}
            <motion.div 
              className="absolute left-[72%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-background border-2 border-border flex items-center justify-center z-10"
              animate={{
                boxShadow: [
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  "0 0 30px 8px hsl(251 91% 95% / 0.8)",
                  "0 0 30px 8px hsl(251 91% 95% / 0.8)",
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                ],
              }}
              transition={{
                duration: animationDuration + 1,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.68, 0.73, 0.83, 0.88],
              }}
            >
              <LineChart className="h-4 w-4 text-amber-500" />
            </motion.div>
            
            {/* Check icon - appears when dot reaches end */}
            <motion.div 
              className="absolute right-[2%] top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center z-10"
              animate={{
                scale: [0, 0, 1.2, 1],
                opacity: [0, 0, 1, 1],
              }}
              transition={{
                duration: animationDuration + 1,
                repeat: Infinity,
                ease: "backOut",
                times: [0, 0.9, 0.95, 1],
              }}
            >
              <CheckCircle className="h-4 w-4 text-white" />
            </motion.div>
            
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
