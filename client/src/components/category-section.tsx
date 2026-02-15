import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Activity, Heart, Shield } from "lucide-react";

const pillars = [
  {
    icon: Activity,
    title: "Performance",
    subtitle: "Measurable Outcomes",
    description: "Track productivity, goals, and team effectiveness with AI-powered analytics.",
    color: "text-chart-1",
    bgColor: "bg-chart-1",
    score: 92,
  },
  {
    icon: Heart,
    title: "Wellbeing",
    subtitle: "Human Sustainability",
    description: "Monitor engagement, prevent burnout, and support employee health proactively.",
    color: "text-chart-2",
    bgColor: "bg-chart-2",
    score: 84,
  },
  {
    icon: Shield,
    title: "Compliance",
    subtitle: "Organisational Trust",
    description: "Ensure WHS compliance, manage psychosocial risk, and protect your organisation.",
    color: "text-chart-3",
    bgColor: "bg-chart-3",
    score: 89,
  },
];

export function CategorySection() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      
      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="default" className="mb-4 text-sm px-4 py-1.5">The EP Score</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Three pillars. One unified score.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Performance, wellbeing, and compliance working together to give you a complete picture of workforce health.
          </p>
        </motion.div>
        
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-4 items-center">
            
            <div className="space-y-4 order-2 lg:order-1">
              {pillars.slice(0, 2).map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  <div className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border/50 shadow-soft transition-all duration-300 hover:border-primary/20 hover:shadow-md glass-card">
                    <div className={`h-12 w-12 rounded-xl ${pillar.bgColor}/10 flex items-center justify-center shrink-0 glass-badge`}>
                      <pillar.icon className={`h-6 w-6 ${pillar.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-semibold">{pillar.title}</h3>
                        <span className={`text-lg font-bold ${pillar.color}`}>{pillar.score}</span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">{pillar.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center order-1 lg:order-2"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl scale-150" />
                
                <div className="relative h-44 w-44 md:h-56 md:w-56 rounded-full p-[3px] bg-gradient-to-br from-primary via-accent to-chart-2">
                  <div className="h-full w-full rounded-full bg-card flex flex-col items-center justify-center">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider mb-1">EP Score</span>
                    <motion.span
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      viewport={{ once: true }}
                      className="text-5xl md:text-6xl font-bold gradient-text"
                    >
                      87
                    </motion.span>
                    <span className="text-xs text-muted-foreground mt-1">Excellent</span>
                  </div>
                </div>

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-chart-1 shadow-lg" />
                </motion.div>
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                >
                  <div className="absolute top-1/2 -right-2 -translate-y-1/2 h-4 w-4 rounded-full bg-chart-2 shadow-lg" />
                </motion.div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                >
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-chart-3 shadow-lg" />
                </motion.div>
              </div>
            </motion.div>

            <div className="space-y-4 order-3">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="group relative"
              >
                {(() => {
                  const compliance = pillars[2];
                  const ComplianceIcon = compliance.icon;
                  return (
                    <div className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border/50 shadow-soft transition-all duration-300 hover:border-primary/20 hover:shadow-md glass-card">
                      <div className={`h-12 w-12 rounded-xl ${compliance.bgColor}/10 flex items-center justify-center shrink-0 glass-badge`}>
                        <ComplianceIcon className={`h-6 w-6 ${compliance.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-semibold">{compliance.title}</h3>
                          <span className={`text-lg font-bold ${compliance.color}`}>{compliance.score}</span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">{compliance.description}</p>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="p-5 rounded-2xl bg-primary/5 border border-primary/10"
              >
                <p className="text-sm text-center">
                  <span className="font-medium text-primary">Combined insight</span>
                  <span className="text-muted-foreground block mt-1">
                    Each pillar influences the others. Together they reveal the full picture.
                  </span>
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
