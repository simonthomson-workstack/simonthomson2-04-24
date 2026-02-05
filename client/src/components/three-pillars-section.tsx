import { motion } from "framer-motion";
import { Activity, Heart, Shield } from "lucide-react";

function EverperformIcon({ size = 48 }: { size?: number }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="pillarsLogoGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <circle 
        cx="16" 
        cy="16" 
        r="12" 
        stroke="url(#pillarsLogoGradient)" 
        strokeWidth="7" 
        fill="none"
      />
    </svg>
  );
}

const pillars = [
  {
    id: "performance",
    label: "Performance",
    subtitle: "Measurable outcomes",
    icon: Activity,
    color: "#818cf8",
    iconColor: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    position: { x: 0, y: -80 },
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    subtitle: "Human sustainability",
    icon: Heart,
    color: "#a78bfa",
    iconColor: "text-violet-500",
    bgColor: "bg-violet-500/10",
    position: { x: -90, y: 70 },
  },
  {
    id: "compliance",
    label: "Compliance",
    subtitle: "Organisational trust",
    icon: Shield,
    color: "#c4b5fd",
    iconColor: "text-purple-400",
    bgColor: "bg-purple-400/10",
    position: { x: 90, y: 70 },
  },
];

export function ThreePillarsSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-background">
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-pillars-heading">
            Three pillars.{" "}
            <span className="text-muted-foreground">
              One unified platform.
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-pillars-description">
            Everperform brings together the three essential dimensions of workforce intelligence into a single, cohesive system.
          </p>
        </motion.div>

        <div className="relative max-w-xl mx-auto">
          <div className="relative h-[420px] md:h-[500px]">
            <svg 
              viewBox="-200 -200 400 400" 
              className="w-full h-full"
              style={{ overflow: 'visible' }}
            >
              <defs>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {pillars.map((pillar, index) => (
                <motion.g key={pillar.id}>
                  <motion.circle
                    cx={pillar.position.x}
                    cy={pillar.position.y}
                    r="100"
                    fill={pillar.color}
                    fillOpacity="0.25"
                    stroke={pillar.color}
                    strokeWidth="2"
                    strokeOpacity="0.4"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.8, 
                      delay: index * 0.15,
                      ease: "easeOut"
                    }}
                    data-testid={`circle-pillar-${pillar.id}`}
                  />

                  <motion.circle
                    cx={pillar.position.x}
                    cy={pillar.position.y}
                    r="100"
                    fill="none"
                    stroke={pillar.color}
                    strokeWidth="1"
                    strokeOpacity="0.3"
                    animate={{
                      r: [100, 105, 100],
                      strokeOpacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5,
                      ease: "easeInOut",
                    }}
                  />
                </motion.g>
              ))}

              <motion.circle
                cx="0"
                cy="0"
                r="30"
                fill="hsl(var(--primary))"
                fillOpacity="0.2"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                filter="url(#glow)"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              />
              
              <motion.circle
                cx="0"
                cy="0"
                r="30"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="1"
                animate={{
                  r: [30, 35, 30],
                  strokeOpacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </svg>

            {pillars.map((pillar, index) => {
              const labelX = pillar.position.x * 1.1;
              const labelY = pillar.position.y * 1.1;
              
              return (
                <motion.div
                  key={`label-${pillar.id}`}
                  className="absolute flex flex-col items-center text-center"
                  style={{
                    left: `calc(50% + ${labelX}px)`,
                    top: `calc(50% + ${labelY}px)`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  data-testid={`card-pillar-${pillar.id}`}
                >
                  <div className={`p-2 rounded-full ${pillar.bgColor} border border-current/20 mb-2`}>
                    <pillar.icon className={`w-5 h-5 md:w-6 md:h-6 ${pillar.iconColor}`} />
                  </div>
                  <h3 className="text-base md:text-lg font-bold" data-testid={`text-pillar-${pillar.id}`}>
                    {pillar.label}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground" data-testid={`text-pillar-subtitle-${pillar.id}`}>{pillar.subtitle}</p>
                </motion.div>
              );
            })}

            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              data-testid="container-pillars-center-logo"
            >
              <motion.div
                className="p-3 rounded-full bg-primary/20 border-2 border-primary/40"
                animate={{
                  boxShadow: [
                    "0 0 20px 5px rgba(139, 92, 246, 0.2)",
                    "0 0 30px 10px rgba(139, 92, 246, 0.3)",
                    "0 0 20px 5px rgba(139, 92, 246, 0.2)",
                  ],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <EverperformIcon size={32} />
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 md:mt-16 grid md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto"
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              className="p-6 rounded-xl bg-muted/50 border border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-testid={`card-pillar-info-${pillar.id}`}
            >
              <div className={`inline-flex p-2 rounded-lg ${pillar.bgColor} mb-4`}>
                <pillar.icon className={`w-5 h-5 ${pillar.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold mb-2" data-testid={`text-pillar-info-${pillar.id}`}>
                {pillar.label}
              </h3>
              <p className="text-sm text-muted-foreground" data-testid={`text-pillar-info-subtitle-${pillar.id}`}>{pillar.subtitle}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
