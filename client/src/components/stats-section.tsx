import { motion } from "framer-motion";
import { TrendingDown, AlertTriangle, Users, DollarSign } from "lucide-react";

import statsAbsenteeism from "@/assets/images/stats-absenteeism.jpg";
import statsDirectors from "@/assets/images/stats-directors.jpg";
import statsReactive from "@/assets/images/stats-reactive.jpg";
import statsEngaged from "@/assets/images/stats-engaged.jpg";

const stats = [
  {
    value: "$17B",
    label: "Lost annually to absenteeism & presenteeism",
    description: "Australian economy productivity drain",
    icon: DollarSign,
    color: "text-destructive",
    image: statsAbsenteeism,
    overlayColor: "from-red-950/90 via-red-950/80 to-red-950/70",
  },
  {
    value: "1 in 5",
    label: "Directors unaware of psychosocial liability",
    description: "Under new WHS regulations",
    icon: AlertTriangle,
    color: "text-yellow-400",
    image: statsDirectors,
    overlayColor: "from-amber-950/90 via-amber-950/80 to-amber-950/70",
  },
  {
    value: "74%",
    label: "Firms manage people risk reactively",
    description: "Missing early warning signals",
    icon: TrendingDown,
    color: "text-orange-400",
    image: statsReactive,
    overlayColor: "from-orange-950/90 via-orange-950/80 to-orange-950/70",
  },
  {
    value: "19×",
    label: "ROI per engaged employee",
    description: "With Everperform intelligence",
    icon: Users,
    color: "text-green-400",
    image: statsEngaged,
    overlayColor: "from-emerald-950/90 via-emerald-950/80 to-emerald-950/70",
  },
];

export function StatsSection() {
  return (
    <section className="py-20 md:py-28 bg-card/80 backdrop-blur-sm">
      <div className="container px-4 md:px-6">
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
              className="relative rounded-xl overflow-hidden group"
              data-testid={`stat-card-${index}`}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={stat.image} 
                  alt="" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${stat.overlayColor}`} />
                {/* Glass effect overlay */}
                <div className="absolute inset-0 backdrop-blur-[1px]" />
              </div>
              
              {/* Content */}
              <div className="relative p-6 min-h-[220px] flex flex-col justify-end text-white">
                <div className={`h-10 w-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center mb-3 ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg" data-testid={`text-stat-value-${index}`}>{stat.value}</div>
                <div className="text-sm font-medium mb-1 text-white/90" data-testid={`text-stat-label-${index}`}>{stat.label}</div>
                <p className="text-xs text-white/70" data-testid={`text-stat-desc-${index}`}>{stat.description}</p>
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
