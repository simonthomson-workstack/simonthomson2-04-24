import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useRef, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

function AnimatedNumber({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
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
    <span ref={ref}>
      {prefix}{displayValue}{suffix}
    </span>
  );
}

const stats = [
  {
    value: 17,
    prefix: "$",
    suffix: "B",
    label: "Lost annually to absenteeism",
    sublabel: "In Australian productivity",
  },
  {
    value: 74,
    prefix: "",
    suffix: "%",
    label: "React instead of prevent",
    sublabel: "Companies lacking predictive tools",
  },
  {
    value: 5,
    prefix: "1 in ",
    suffix: "",
    label: "Directors at risk",
    sublabel: "Under new WHS regulations",
  },
  {
    value: 40,
    prefix: "",
    suffix: "%",
    label: "Turnover reduction",
    sublabel: "With Everperform insights",
  },
];

export function StatsSection() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/[0.02] to-background" />
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-destructive/5 blur-[120px] -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px]" />
      
      <div className="container relative px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-6 border-destructive/30 text-destructive glass-badge">
              The Problem
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              The hidden cost of 
              <span className="text-destructive"> disconnected data</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              When performance, wellbeing, and compliance live in silos, organisations lose billions annually. 
              The cost isn't just financial—it's human.
            </p>
            <Link href="/demo">
              <Button variant="outline" className="gap-2" data-testid="button-stats-learn-more">
                See how we solve this
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
          
          {/* Right side - Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className={`p-6 rounded-2xl glass-card ${
                    index === 0 ? "bg-gradient-to-br from-destructive/10 via-destructive/5 to-transparent border-destructive/20" : ""
                  }`}
                  data-testid={`stat-card-${index}`}
                >
                  <div className={`text-4xl md:text-5xl font-bold mb-2 ${
                    index === 0 ? "text-destructive" : 
                    index === 3 ? "text-chart-2" : ""
                  }`}>
                    <AnimatedNumber 
                      value={stat.value} 
                      prefix={stat.prefix} 
                      suffix={stat.suffix}
                    />
                  </div>
                  <p className="font-medium mb-1">{stat.label}</p>
                  <p className="text-sm text-muted-foreground">{stat.sublabel}</p>
                </motion.div>
              ))}
            </div>
            
            {/* Source citation */}
            <p className="text-xs text-muted-foreground mt-6 text-center">
              Sources: PwC Australia 2024, Safe Work Australia, McKinsey Global Institute
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
