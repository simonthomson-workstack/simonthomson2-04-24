import { motion, useInView } from "framer-motion";
import { TrendingDown, AlertTriangle, Users, DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useRef, useEffect, useState } from "react";

const stats = [
  {
    value: "$17B",
    numericValue: 17,
    prefix: "$",
    suffix: "B",
    label: "Lost annually to absenteeism & presenteeism",
    description: "Australian economy productivity drain",
    icon: DollarSign,
    gradient: "from-red-500 to-orange-500",
    bgGlow: "bg-red-500/20",
  },
  {
    value: "1 in 5",
    numericValue: 5,
    prefix: "1 in ",
    suffix: "",
    label: "Directors unaware of psychosocial liability",
    description: "Under new WHS regulations",
    icon: AlertTriangle,
    gradient: "from-yellow-500 to-amber-500",
    bgGlow: "bg-yellow-500/20",
  },
  {
    value: "74%",
    numericValue: 74,
    prefix: "",
    suffix: "%",
    label: "Firms manage people risk reactively",
    description: "Missing early warning signals",
    icon: TrendingDown,
    gradient: "from-orange-500 to-red-500",
    bgGlow: "bg-orange-500/20",
  },
  {
    value: "19x",
    numericValue: 19,
    prefix: "",
    suffix: "x",
    label: "ROI per engaged employee",
    description: "With Everperform intelligence",
    icon: Users,
    gradient: "from-green-500 to-emerald-500",
    bgGlow: "bg-green-500/20",
  },
];

function AnimatedNumber({ value, prefix, suffix, gradient }: { value: number; prefix: string; suffix: string; gradient: string }) {
  const ref = useRef<HTMLDivElement>(null);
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
    <div ref={ref} className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
      {prefix}{displayValue}{suffix}
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="py-16 md:py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4 border-primary/30">
            <AlertTriangle className="mr-2 h-3 w-3" />
            The Challenge
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Performance–Wellbeing Gap
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Businesses don't need more dashboards—they need intelligence that understands people.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
              data-testid={`stat-card-${index}`}
            >
              {/* Card with gradient top border */}
              <div className="relative p-6 rounded-xl bg-card border shadow-soft hover-elevate transition-default overflow-hidden">
                {/* Gradient accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient}`} />
                
                {/* Icon with glow */}
                <div className="relative mb-5">
                  <div className={`absolute inset-0 ${stat.bgGlow} blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className={`relative h-12 w-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                {/* Animated number */}
                <div className="mb-3">
                  <AnimatedNumber 
                    value={stat.numericValue} 
                    prefix={stat.prefix} 
                    suffix={stat.suffix}
                    gradient={stat.gradient}
                  />
                </div>
                
                {/* Labels */}
                <div className="text-sm font-medium mb-1 leading-tight">{stat.label}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </div>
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
      </div>
    </section>
  );
}
