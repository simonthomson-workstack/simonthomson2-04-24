import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Heart, Shield, Building2, Users, User } from "lucide-react";
import { Link } from "wouter";

export function EPScoreSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section ref={sectionRef} id="ep-score" className="py-20 md:py-28 relative overflow-hidden">
      {/* Parallax background */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>
      
      <div className="container px-4 md:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Badge variant="secondary" className="mb-4">The EP Score</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              One metric to measure human performance
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              The EP Score is a single, unified metric that links performance, wellbeing, and compliance 
              across every level of your organisation—from individual contributors to the board.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Activity className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Real-time Intelligence</h4>
                  <p className="text-sm text-muted-foreground">
                    Continuously updated based on performance signals, wellbeing indicators, and compliance status.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Heart className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Predictive Analytics</h4>
                  <p className="text-sm text-muted-foreground">
                    AI-powered forecasting identifies trends and risks before they impact outcomes.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-chart-3/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Shield className="h-4 w-4 text-chart-3" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Actionable Guidance</h4>
                  <p className="text-sm text-muted-foreground">
                    Every score comes with recommended actions tailored to your organisation's context.
                  </p>
                </div>
              </div>
            </div>
            
            <Link href="/demo">
              <Button className="gap-2" data-testid="button-see-ep-score">
                See EP Score in Action
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
          
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Card className="p-6 md:p-8 shadow-soft">
              <h3 className="text-lg font-semibold mb-6 text-center">EP Score Across Your Organisation</h3>
              
              {/* Organisation Hierarchy */}
              <div className="space-y-4">
                {/* Organisation Level */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Organisation</p>
                        <p className="text-xs text-muted-foreground">Aggregate health</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold gradient-text">87</div>
                      <p className="text-xs text-green-500">+3.2% MoM</p>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "87%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                    />
                  </div>
                </div>
                
                {/* Team Level */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-4 w-4 text-chart-1" />
                      <span className="text-sm font-medium">Engineering</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold">82</span>
                      <span className="text-xs text-yellow-500">-1.5%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden mt-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "82%" }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        viewport={{ once: true }}
                        className="h-full bg-chart-1 rounded-full"
                      />
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-xl border">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-4 w-4 text-chart-2" />
                      <span className="text-sm font-medium">Sales</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold">91</span>
                      <span className="text-xs text-green-500">+4.2%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden mt-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "91%" }}
                        transition={{ duration: 0.8, delay: 0.7 }}
                        viewport={{ once: true }}
                        className="h-full bg-chart-2 rounded-full"
                      />
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-xl border">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-4 w-4 text-chart-3" />
                      <span className="text-sm font-medium">Product</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold">88</span>
                      <span className="text-xs text-green-500">+2.1%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden mt-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "88%" }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        viewport={{ once: true }}
                        className="h-full bg-chart-3 rounded-full"
                      />
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-xl border">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-4 w-4 text-chart-4" />
                      <span className="text-sm font-medium">Operations</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold">85</span>
                      <span className="text-xs text-green-500">+1.8%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden mt-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "85%" }}
                        transition={{ duration: 0.8, delay: 0.9 }}
                        viewport={{ once: true }}
                        className="h-full bg-chart-4 rounded-full"
                      />
                    </div>
                  </div>
                </div>
                
                {/* Individual Level Hint */}
                <div className="p-4 rounded-xl bg-muted/50 border text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Individual scores available for managers</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Privacy-preserving insights for team leaders
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
