import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Building2, Users, User, ChevronUp } from "lucide-react";

export function EPScoreSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section ref={sectionRef} id="ep-score" className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>
      
      <div className="container px-4 md:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Badge variant="secondary" className="mb-4" data-testid="badge-ep-score">The EP Score</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              One metric to measure human performance
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              The EP Score is a single, unified metric that links performance, wellbeing, and compliance 
              across every level of your organisation—from individual contributors to the board.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="pl-4 border-l-2 border-primary/40">
                <h4 className="font-medium mb-1">Real-time Intelligence</h4>
                <p className="text-sm text-muted-foreground">
                  Continuously updated based on performance signals, wellbeing indicators, and compliance status.
                </p>
              </div>
              
              <div className="pl-4 border-l-2 border-accent/40">
                <h4 className="font-medium mb-1">Predictive Analytics</h4>
                <p className="text-sm text-muted-foreground">
                  AI-powered forecasting identifies trends and risks before they impact outcomes.
                </p>
              </div>
              
              <div className="pl-4 border-l-2 border-chart-3/40">
                <h4 className="font-medium mb-1">Actionable Guidance</h4>
                <p className="text-sm text-muted-foreground">
                  Every score comes with recommended actions tailored to your organisation's context.
                </p>
              </div>
            </div>
            
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Card className="p-6 md:p-8 shadow-soft glass-card" data-testid="card-ep-score-hierarchy">
              <h3 className="text-lg font-semibold mb-6 text-center">Scores Roll Up Across Your Organisation</h3>
              
              <div className="flex flex-col items-center gap-0">

                {/* Level 1: Organisation — appears last in animation */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.4 }}
                  viewport={{ once: true }}
                  className="w-full"
                >
                  <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center glass-badge">
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Organisation</p>
                          <p className="text-xs text-muted-foreground">Aggregate EP Score</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.5 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 1.6, type: "spring", stiffness: 200 }}
                          viewport={{ once: true }}
                          className="text-3xl font-bold gradient-text"
                        >
                          87
                        </motion.div>
                        <p className="text-xs text-primary">+3.2% MoM</p>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "87%" }}
                        transition={{ duration: 0.8, delay: 1.6 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Connector: Teams → Organisation */}
                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  transition={{ duration: 0.3, delay: 1.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center py-1"
                  style={{ transformOrigin: "bottom" }}
                >
                  <ChevronUp className="h-4 w-4 text-primary/50" />
                  <div className="w-px h-4 bg-gradient-to-t from-muted-foreground/20 to-primary/40" />
                </motion.div>

                {/* Level 2: Teams — appear second */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="w-full"
                >
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: "Engineering", score: 82, change: "-1.5%", changeColor: "text-chart-5", color: "bg-chart-1", textColor: "text-chart-1", barDelay: 0.7 },
                      { name: "Sales", score: 91, change: "+4.2%", changeColor: "text-primary", color: "bg-chart-2", textColor: "text-chart-2", barDelay: 0.8 },
                      { name: "Product", score: 88, change: "+2.1%", changeColor: "text-primary", color: "bg-chart-3", textColor: "text-chart-3", barDelay: 0.9 },
                      { name: "Operations", score: 85, change: "+1.8%", changeColor: "text-primary", color: "bg-chart-4", textColor: "text-chart-4", barDelay: 1.0 },
                    ].map((team) => (
                      <div key={team.name} className="p-3 rounded-xl border glass-card" data-testid={`card-team-${team.name.toLowerCase()}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <Users className={`h-4 w-4 ${team.textColor}`} />
                          <span className="text-sm font-medium">{team.name}</span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold">{team.score}</span>
                          <span className={`text-xs ${team.changeColor}`}>{team.change}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-muted overflow-hidden mt-2">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${team.score}%` }}
                            transition={{ duration: 0.8, delay: team.barDelay }}
                            viewport={{ once: true }}
                            className={`h-full ${team.color} rounded-full`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Connector: Individuals → Teams */}
                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center py-1"
                  style={{ transformOrigin: "bottom" }}
                >
                  <ChevronUp className="h-4 w-4 text-muted-foreground/50" />
                  <div className="w-px h-4 bg-gradient-to-t from-muted-foreground/10 to-muted-foreground/30" />
                </motion.div>

                {/* Level 3: Individuals — appear first */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="w-full"
                >
                  <div className="p-4 rounded-xl bg-gradient-to-br from-primary/5 via-transparent to-accent/5 border glass-card">
                    <div className="flex items-center justify-center gap-6 mb-2">
                      {[74, 92, 88, 81, 95].map((score, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.5 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.15 + i * 0.08 }}
                          viewport={{ once: true }}
                          className="flex flex-col items-center gap-1"
                        >
                          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                            <User className="h-3.5 w-3.5 text-muted-foreground" />
                          </div>
                          <span className="text-xs font-medium text-muted-foreground">{score}</span>
                        </motion.div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground text-center mt-1">
                      Individual scores roll up into team averages
                    </p>
                  </div>
                </motion.div>

              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
