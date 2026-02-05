import { motion } from "framer-motion";
import { Database, Brain, LineChart, CheckCircle, ArrowRight, Zap } from "lucide-react";

const steps = [
  {
    icon: Database,
    iconBg: "bg-primary",
    title: "We connect to your existing systems.",
    description: "Everperform seamlessly integrates with your HRIS, surveys, and productivity tools to gather workforce data securely and automatically.",
  },
  {
    icon: Brain,
    iconBg: "bg-violet-500",
    title: "AI analyzes patterns in real-time.",
    description: "Our AI engine processes performance, wellbeing, and compliance signals to identify trends, risks, and opportunities before they become issues.",
  },
  {
    icon: LineChart,
    iconBg: "bg-amber-500",
    title: "You get actionable insights instantly.",
    description: "Receive the EP Score and personalised recommendations that help you make better decisions for your people and organisation.",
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
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Built to work together
            <br />
            <span className="text-muted-foreground">as one.</span>
          </h2>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          {/* Left - Visual Flow Diagram */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Flow diagram */}
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Outer track */}
              <svg viewBox="0 0 400 400" className="w-full h-full" fill="none">
                {/* Main loop path */}
                <motion.path
                  d="M100 200 C100 100 150 50 250 50 C350 50 380 100 380 200 C380 300 330 350 230 350 C130 350 100 300 100 200"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeOpacity="0.15"
                  fill="none"
                  strokeLinecap="round"
                />
                
                {/* Animated flowing dots on path */}
                <motion.circle
                  r="4"
                  fill="hsl(var(--primary))"
                  animate={{
                    offsetDistance: ["0%", "100%"],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    offsetPath: "path('M100 200 C100 100 150 50 250 50 C350 50 380 100 380 200 C380 300 330 350 230 350 C130 350 100 300 100 200')",
                  }}
                />
                <motion.circle
                  r="4"
                  fill="hsl(var(--primary))"
                  animate={{
                    offsetDistance: ["33%", "133%"],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    offsetPath: "path('M100 200 C100 100 150 50 250 50 C350 50 380 100 380 200 C380 300 330 350 230 350 C130 350 100 300 100 200')",
                  }}
                />
                <motion.circle
                  r="4"
                  fill="hsl(var(--primary))"
                  animate={{
                    offsetDistance: ["66%", "166%"],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    offsetPath: "path('M100 200 C100 100 150 50 250 50 C350 50 380 100 380 200 C380 300 330 350 230 350 C130 350 100 300 100 200')",
                  }}
                />
                
                {/* Connecting lines to center */}
                <line x1="100" y1="200" x2="180" y2="200" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" />
                <line x1="250" y1="50" x2="250" y2="120" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" />
                <line x1="380" y1="200" x2="300" y2="200" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" />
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
                className="absolute left-[30%] top-[25%] w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shadow-md"
              >
                <CheckCircle className="h-4 w-4 text-white" />
              </motion.div>
              
              {/* AI node - top */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.6 }}
                viewport={{ once: true }}
                className="absolute left-1/2 -translate-x-1/2 top-[8%] w-10 h-10 rounded-lg bg-violet-500 flex items-center justify-center shadow-md"
              >
                <Brain className="h-5 w-5 text-white" />
              </motion.div>
              
              {/* Insights node - right */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.7 }}
                viewport={{ once: true }}
                className="absolute right-[12%] top-1/2 -translate-y-1/2 w-14 h-14 rounded-xl bg-background border-2 border-border flex items-center justify-center shadow-lg"
              >
                <LineChart className="h-6 w-6 text-amber-500" />
              </motion.div>
            </div>
          </motion.div>
          
          {/* Right - Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${step.iconBg} flex items-center justify-center`}>
                  <step.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
