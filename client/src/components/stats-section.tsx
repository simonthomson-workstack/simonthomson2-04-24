import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TrendingDown, AlertTriangle, Users, DollarSign } from "lucide-react";

const stats = [
  {
    value: "$17B",
    label: "Lost annually to absenteeism & presenteeism",
    description: "Australian economy productivity drain",
    icon: DollarSign,
    color: "text-destructive",
  },
  {
    value: "1 in 5",
    label: "Directors unaware of psychosocial liability",
    description: "Under new WHS regulations",
    icon: AlertTriangle,
    color: "text-yellow-500",
  },
  {
    value: "74%",
    label: "Firms manage people risk reactively",
    description: "Missing early warning signals",
    icon: TrendingDown,
    color: "text-orange-500",
  },
  {
    value: "19×",
    label: "ROI per engaged employee",
    description: "With Everperform intelligence",
    icon: Users,
    color: "text-green-500",
  },
];

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const contentY = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, -30]);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-card relative overflow-hidden">
      {/* Parallax background elements */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>
      
      <motion.div className="container px-4 md:px-6 relative" style={{ y: contentY }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Performance–Wellbeing Gap
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Businesses don't need more dashboards—they need intelligence that understands people.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative p-6 rounded-xl border bg-background hover-elevate group"
              data-testid={`stat-card-${index}`}
            >
              <div className={`h-12 w-12 rounded-lg bg-muted flex items-center justify-center mb-4 ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm font-medium mb-1">{stat.label}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-xs text-muted-foreground mt-8"
        >
          Sources: PwC, Safe Work Australia, AICD, Gartner, 2023–24 (Australian data)
        </motion.p>
      </motion.div>
    </section>
  );
}
