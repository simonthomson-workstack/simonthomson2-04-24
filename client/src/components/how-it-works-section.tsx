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

const flowPath = "M150 150 C150 80 200 40 350 40 L450 40 C600 40 650 80 650 150 C650 220 600 260 450 260 L350 260 C200 260 150 220 150 150";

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
          <div className="relative h-72 md:h-96">
            {/* Flow diagram SVG */}
            <svg viewBox="0 0 800 300" className="w-full h-full" fill="none" preserveAspectRatio="xMidYMid meet">
              {/* Main loop path - rounded rectangle shape */}
              <path
                d={flowPath}
                stroke="currentColor"
                strokeWidth="4"
                strokeOpacity="0.15"
                fill="none"
                strokeLinecap="round"
              />
              
              {/* Animated flowing dots on path */}
              <motion.circle
                r="6"
                fill="hsl(var(--primary))"
                animate={{
                  offsetDistance: ["0%", "100%"],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  offsetPath: `path('${flowPath}')`,
                }}
              />
              <motion.circle
                r="6"
                fill="hsl(var(--primary))"
                animate={{
                  offsetDistance: ["33%", "133%"],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  offsetPath: `path('${flowPath}')`,
                }}
              />
              <motion.circle
                r="6"
                fill="hsl(var(--primary))"
                animate={{
                  offsetDistance: ["66%", "166%"],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  offsetPath: `path('${flowPath}')`,
                }}
              />
              
              {/* Connecting lines extending outward */}
              <line x1="50" y1="150" x2="130" y2="150" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" strokeDasharray="4 4" />
              <line x1="670" y1="150" x2="750" y2="150" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" strokeDasharray="4 4" />
              <line x1="400" y1="0" x2="400" y2="30" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" strokeDasharray="4 4" />
              <line x1="400" y1="270" x2="400" y2="300" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" strokeDasharray="4 4" />
            </svg>
            
            {/* Center - Everperform Icon with pulse */}
            <motion.div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-2xl bg-background border-2 border-border shadow-lg flex items-center justify-center"
              animate={{
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  "0 20px 25px -5px rgba(0, 0, 0, 0.15)",
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <EverperformIcon size={56} />
            </motion.div>
            
            {/* Data source node - left with pulse */}
            <motion.div 
              className="absolute left-[15%] top-1/2 -translate-y-1/2 w-14 h-14 rounded-xl bg-primary flex items-center justify-center shadow-lg"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.9, 1, 0.9],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0,
              }}
            >
              <Database className="h-6 w-6 text-white" />
            </motion.div>
            
            {/* Check node - top left with bounce */}
            <motion.div 
              className="absolute left-[32%] top-[15%] w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shadow-md"
              animate={{
                scale: [1, 1.15, 1],
                y: [0, -3, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            >
              <CheckCircle className="h-4 w-4 text-white" />
            </motion.div>
            
            {/* AI node - top with glow pulse */}
            <motion.div 
              className="absolute left-1/2 -translate-x-1/2 top-[5%] w-10 h-10 rounded-lg bg-violet-500 flex items-center justify-center shadow-md"
              animate={{
                scale: [1, 1.1, 1],
                boxShadow: [
                  "0 4px 6px -1px rgba(139, 92, 246, 0.3)",
                  "0 10px 15px -3px rgba(139, 92, 246, 0.5)",
                  "0 4px 6px -1px rgba(139, 92, 246, 0.3)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <Brain className="h-5 w-5 text-white" />
            </motion.div>
            
            {/* Insights node - right with pulse */}
            <motion.div 
              className="absolute right-[15%] top-1/2 -translate-y-1/2 w-14 h-14 rounded-xl bg-background border-2 border-border flex items-center justify-center shadow-lg"
              animate={{
                scale: [1, 1.08, 1],
                borderColor: ["hsl(var(--border))", "hsl(var(--primary) / 0.5)", "hsl(var(--border))"],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5,
              }}
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <LineChart className="h-6 w-6 text-amber-500" />
              </motion.div>
            </motion.div>
            
            {/* Bottom node with pulse */}
            <motion.div 
              className="absolute left-1/2 -translate-x-1/2 bottom-[5%] w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
            >
              <motion.div 
                className="w-3 h-3 rounded-full bg-primary"
                animate={{
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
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
