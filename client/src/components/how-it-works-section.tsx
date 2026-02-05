import { motion } from "framer-motion";
import { Database, Brain, LineChart, CheckCircle, Zap } from "lucide-react";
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Built to work together
            <br />
            <span className="text-muted-foreground">as one.</span>
          </h2>
        </motion.div>
        
        {/* Main content - Chart and Cards in a row */}
        <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-center max-w-6xl mx-auto">
          {/* Left - Wide Flow Diagram */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative h-72 md:h-96">
              {/* Flow diagram SVG */}
              <svg viewBox="0 0 800 300" className="w-full h-full" fill="none" preserveAspectRatio="xMidYMid meet">
                {/* Main loop path - rounded rectangle shape */}
                <motion.path
                  d="M150 150 C150 80 200 40 350 40 L450 40 C600 40 650 80 650 150 C650 220 600 260 450 260 L350 260 C200 260 150 220 150 150"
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
                    offsetPath: "path('M150 150 C150 80 200 40 350 40 L450 40 C600 40 650 80 650 150 C650 220 600 260 450 260 L350 260 C200 260 150 220 150 150')",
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
                    offsetPath: "path('M150 150 C150 80 200 40 350 40 L450 40 C600 40 650 80 650 150 C650 220 600 260 450 260 L350 260 C200 260 150 220 150 150')",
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
                    offsetPath: "path('M150 150 C150 80 200 40 350 40 L450 40 C600 40 650 80 650 150 C650 220 600 260 450 260 L350 260 C200 260 150 220 150 150')",
                  }}
                />
                
                {/* Connecting lines extending outward */}
                <line x1="50" y1="150" x2="130" y2="150" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" strokeDasharray="4 4" />
                <line x1="670" y1="150" x2="750" y2="150" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" strokeDasharray="4 4" />
                <line x1="400" y1="0" x2="400" y2="30" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" strokeDasharray="4 4" />
                <line x1="400" y1="270" x2="400" y2="300" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" strokeDasharray="4 4" />
              </svg>
              
              {/* Center platform icon */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-2xl bg-background border-2 border-border shadow-lg flex items-center justify-center"
              >
                <Zap className="h-8 w-8 text-primary" />
              </motion.div>
              
              {/* Data source node - left */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                viewport={{ once: true }}
                className="absolute left-[15%] top-1/2 -translate-y-1/2 w-14 h-14 rounded-xl bg-primary flex items-center justify-center shadow-lg"
              >
                <Database className="h-6 w-6 text-white" />
              </motion.div>
              
              {/* Check node - top left */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute left-[32%] top-[15%] w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shadow-md"
              >
                <CheckCircle className="h-4 w-4 text-white" />
              </motion.div>
              
              {/* AI node - top */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.6 }}
                viewport={{ once: true }}
                className="absolute left-1/2 -translate-x-1/2 top-[5%] w-10 h-10 rounded-lg bg-violet-500 flex items-center justify-center shadow-md"
              >
                <Brain className="h-5 w-5 text-white" />
              </motion.div>
              
              {/* Insights node - right */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.7 }}
                viewport={{ once: true }}
                className="absolute right-[15%] top-1/2 -translate-y-1/2 w-14 h-14 rounded-xl bg-background border-2 border-border flex items-center justify-center shadow-lg"
              >
                <LineChart className="h-6 w-6 text-amber-500" />
              </motion.div>
              
              {/* Bottom node */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.8 }}
                viewport={{ once: true }}
                className="absolute left-1/2 -translate-x-1/2 bottom-[5%] w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center"
              >
                <div className="w-3 h-3 rounded-full bg-primary" />
              </motion.div>
            </div>
          </motion.div>
          
          {/* Right - Step Cards stacked */}
          <div className="space-y-3">
            {/* Dotted line at top */}
            <div className="hidden lg:flex gap-1.5 mb-4">
              {Array.from({ length: 15 }).map((_, i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-muted-foreground/20" />
              ))}
            </div>
            
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                viewport={{ once: true }}
              >
                <Card className="p-4 bg-card/80 backdrop-blur-sm border-border/50">
                  <step.icon className={`h-4 w-4 ${step.iconColor} mb-3`} />
                  <h3 className="text-sm font-semibold mb-1">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
