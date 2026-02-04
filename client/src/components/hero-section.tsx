import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  TrendingUp,
  Users,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const pillars = [
  { name: "Performance", color: "hsl(var(--chart-1))", letter: "P" },
  { name: "Wellbeing", color: "hsl(var(--chart-2))", letter: "W" },
  { name: "Compliance", color: "hsl(var(--chart-3))", letter: "C" },
];

export function HeroSection() {
  const [animationPhase, setAnimationPhase] = useState<"orbiting" | "converging" | "unified">("orbiting");
  const [showScore, setShowScore] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setAnimationPhase("converging"), 3000);
    const timer2 = setTimeout(() => setAnimationPhase("unified"), 4500);
    const timer3 = setTimeout(() => setShowScore(true), 5000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-gradient-to-bl from-primary/20 to-transparent blur-[120px]"
        />
        <motion.div
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-accent/15 to-transparent blur-[100px]"
        />
      </div>

      <div className="container relative px-4 md:px-6 z-10 py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Badge variant="secondary" className="mb-6">
                AI-Powered Workforce Intelligence
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]"
              data-testid="hero-heading"
            >
              One score.
              <br />
              <span className="gradient-text">Complete visibility.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed"
              data-testid="hero-tagline"
            >
              Unite performance, wellbeing, and compliance into a single metric.
              Make faster decisions with AI that predicts risks before they
              happen.
            </motion.p>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-chart-2" />
                <span>ISO 27001 Certified</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-chart-2" />
                <span>SOC 2 Type II</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-chart-2" />
                <span>GDPR Compliant</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/demo">
                <Button
                  size="lg"
                  className="gap-2 w-full sm:w-auto"
                  data-testid="button-hero-demo"
                >
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-10 pt-8 border-t border-border/50"
            >
              <p className="text-sm text-muted-foreground mb-3">
                Trusted by forward-thinking teams
              </p>
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    50,000+ employees monitored
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    34% risk reduction
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
          {/* Right Column - Animated Logo Transformation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="relative flex items-center justify-center min-h-[400px] md:min-h-[500px]"
          >
            {/* Orbiting Pillars Animation */}
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Outer glow ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: animationPhase === "unified" ? 0.6 : 0.3,
                  scale: animationPhase === "unified" ? 1 : 0.9,
                }}
                transition={{ duration: 1 }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-accent/10 to-chart-2/20 blur-2xl"
              />

              {/* Three orbiting orbs */}
              {pillars.map((pillar, index) => {
                const angle = (index * 120) * (Math.PI / 180);
                const radius = animationPhase === "unified" ? 0 : animationPhase === "converging" ? 40 : 100;
                
                return (
                  <motion.div
                    key={pillar.name}
                    initial={{ 
                      x: Math.cos(angle) * 120,
                      y: Math.sin(angle) * 120,
                      scale: 0,
                      opacity: 0 
                    }}
                    animate={{ 
                      x: animationPhase === "orbiting" 
                        ? [Math.cos(angle) * 100, Math.cos(angle + Math.PI/6) * 110, Math.cos(angle + Math.PI/3) * 100, Math.cos(angle) * 100]
                        : Math.cos(angle) * radius,
                      y: animationPhase === "orbiting"
                        ? [Math.sin(angle) * 100, Math.sin(angle + Math.PI/6) * 110, Math.sin(angle + Math.PI/3) * 100, Math.sin(angle) * 100]
                        : Math.sin(angle) * radius,
                      scale: animationPhase === "unified" ? 0 : 1,
                      opacity: animationPhase === "unified" ? 0 : 1,
                    }}
                    transition={{ 
                      duration: animationPhase === "orbiting" ? 8 : 1.5,
                      repeat: animationPhase === "orbiting" ? Infinity : 0,
                      ease: "easeInOut"
                    }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{ zIndex: 10 }}
                  >
                    <motion.div
                      animate={{ 
                        boxShadow: [
                          `0 0 20px ${pillar.color}40`,
                          `0 0 40px ${pillar.color}60`,
                          `0 0 20px ${pillar.color}40`,
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center backdrop-blur-sm border-2"
                      style={{ 
                        backgroundColor: `${pillar.color}20`,
                        borderColor: `${pillar.color}50`,
                      }}
                    >
                      <span 
                        className="text-2xl md:text-3xl font-bold"
                        style={{ color: pillar.color }}
                      >
                        {pillar.letter}
                      </span>
                    </motion.div>
                    
                    {/* Label */}
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: animationPhase === "orbiting" ? 1 : 0 }}
                      transition={{ duration: 0.5 }}
                      className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs md:text-sm font-medium text-muted-foreground whitespace-nowrap"
                    >
                      {pillar.name}
                    </motion.p>
                  </motion.div>
                );
              })}

              {/* Center EP Logo - appears after convergence */}
              <AnimatePresence>
                {animationPhase === "unified" && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 200,
                      damping: 20,
                      delay: 0.2
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {/* Pulsing ring */}
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 0.3, 0.5]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute w-56 h-56 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-primary/30 via-accent/20 to-chart-2/30 blur-xl"
                    />
                    
                    {/* Main unified circle */}
                    <div className="relative">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute -inset-4 rounded-full"
                        style={{
                          background: `conic-gradient(from 0deg, hsl(var(--chart-1)), hsl(var(--chart-2)), hsl(var(--chart-3)), hsl(var(--chart-1)))`,
                          opacity: 0.6,
                        }}
                      />
                      <div className="relative h-44 w-44 md:h-56 md:w-56 rounded-full bg-gradient-to-br from-primary via-primary/90 to-accent flex items-center justify-center shadow-2xl">
                        <div className="h-36 w-36 md:h-48 md:w-48 rounded-full bg-card flex flex-col items-center justify-center gap-1">
                          <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-xs md:text-sm text-muted-foreground uppercase tracking-widest"
                          >
                            EP Score
                          </motion.span>
                          
                          <AnimatePresence>
                            {showScore && (
                              <motion.span
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ 
                                  type: "spring",
                                  stiffness: 300,
                                  damping: 20
                                }}
                                className="text-5xl md:text-7xl font-bold gradient-text"
                              >
                                87
                              </motion.span>
                            )}
                          </AnimatePresence>
                          
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: showScore ? 1 : 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex items-center gap-1 text-chart-2"
                          >
                            <TrendingUp className="h-3 w-3" />
                            <span className="text-xs font-medium">+5 this month</span>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Connecting lines during convergence */}
              {animationPhase === "converging" && (
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 5 }}>
                  {pillars.map((pillar, index) => {
                    const angle = (index * 120) * (Math.PI / 180);
                    const x = 50 + Math.cos(angle) * 15;
                    const y = 50 + Math.sin(angle) * 15;
                    
                    return (
                      <motion.line
                        key={pillar.name}
                        x1="50%"
                        y1="50%"
                        x2={`${x}%`}
                        y2={`${y}%`}
                        stroke={pillar.color}
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        initial={{ opacity: 0, pathLength: 0 }}
                        animate={{ opacity: 0.5, pathLength: 1 }}
                        transition={{ duration: 1 }}
                      />
                    );
                  })}
                </svg>
              )}
            </div>

            {/* Subtitle text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 5.5 }}
              className="absolute -bottom-4 md:bottom-0 left-1/2 -translate-x-1/2 text-center"
            >
              <p className="text-sm text-muted-foreground">
                Performance + Wellbeing + Compliance = <span className="font-semibold text-primary">Complete Visibility</span>
              </p>
            </motion.div>

            {/* Ambient glow effects */}
            <motion.div
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-chart-1/20 blur-3xl"
            />
            <motion.div
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-chart-2/20 blur-3xl"
            />
            <motion.div
              animate={{ opacity: [0.2, 0.3, 0.2] }}
              transition={{ duration: 6, repeat: Infinity, delay: 2 }}
              className="absolute top-1/4 -right-16 w-24 h-24 rounded-full bg-chart-3/20 blur-2xl"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
