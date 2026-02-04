import { motion, useInView } from "framer-motion";
import { TrendingDown, AlertTriangle, Users, DollarSign, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useRef, useEffect, useState } from "react";


function AnimatedNumber({ value, prefix, suffix, className }: { value: number; prefix: string; suffix: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 1500;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className={className}>
      {prefix}{displayValue}{suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/[0.02] to-background" />
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[80px]" />
      
      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 glass-badge">
            Why It Matters
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The hidden cost of disconnected data
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            When performance, wellbeing, and compliance live in silos, everyone loses.
          </p>
        </motion.div>
        
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          
          {/* Large feature card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="md:col-span-2 lg:col-span-2 row-span-2"
            data-testid="stat-card-main"
          >
            <div className="h-full p-8 md:p-10 rounded-2xl glass-card bg-gradient-to-br from-red-500/10 via-orange-500/5 to-transparent border-red-500/20 relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-sm font-medium text-red-500">Economic Impact</span>
                </div>
                
                <div className="mb-4">
                  <AnimatedNumber 
                    value={17} 
                    prefix="$" 
                    suffix=" billion"
                    className="text-5xl md:text-6xl lg:text-7xl font-bold"
                  />
                </div>
                
                <p className="text-xl md:text-2xl font-medium mb-3">
                  lost annually to absenteeism and presenteeism
                </p>
                
                <p className="text-muted-foreground mb-6">
                  The Australian economy bleeds productivity when businesses can't see the connection between how people feel and how they perform.
                </p>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                  Source: PwC Australia, 2024
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Smaller stat cards - Glass style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            data-testid="stat-card-1"
          >
            <div className="h-full p-6 rounded-2xl glass-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                </div>
              </div>
              
              <div className="text-3xl md:text-4xl font-bold mb-2">
                1 in 5
              </div>
              
              <p className="text-sm font-medium mb-1">
                Directors unaware of liability
              </p>
              <p className="text-xs text-muted-foreground">
                Under new psychosocial WHS regulations
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            data-testid="stat-card-2"
          >
            <div className="h-full p-6 rounded-2xl glass-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <TrendingDown className="h-5 w-5 text-orange-500" />
                </div>
              </div>
              
              <div className="text-3xl md:text-4xl font-bold mb-2">
                <AnimatedNumber value={74} prefix="" suffix="%" className="" />
              </div>
              
              <p className="text-sm font-medium mb-1">
                React instead of prevent
              </p>
              <p className="text-xs text-muted-foreground">
                Missing early warning signals
              </p>
            </div>
          </motion.div>
          
          {/* Solution highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
            data-testid="stat-card-solution"
          >
            <div className="h-full p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <span className="text-xs font-medium text-primary">The Solution</span>
              </div>
              
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                <AnimatedNumber value={19} prefix="" suffix="x" className="" /> ROI
              </div>
              
              <p className="text-sm mb-4">
                Return per engaged employee with connected intelligence
              </p>
              
              <Link href="/demo">
                <Button size="sm" className="w-full gap-2">
                  See how
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-xs text-muted-foreground mt-10"
        >
          Data from PwC, Safe Work Australia, AICD, Gartner (2023–24)
        </motion.p>
      </div>
    </section>
  );
}
