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
    color: "from-emerald-400 to-emerald-600",
    bgColor: "bg-emerald-500/20",
    borderColor: "border-emerald-500/30",
    shadowColor: "shadow-emerald-500/20",
    position: { top: true },
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    subtitle: "Human sustainability",
    icon: Heart,
    color: "from-violet-400 to-violet-600",
    bgColor: "bg-violet-500/20",
    borderColor: "border-violet-500/30",
    shadowColor: "shadow-violet-500/20",
    position: { bottomLeft: true },
  },
  {
    id: "compliance",
    label: "Compliance",
    subtitle: "Organisational trust",
    icon: Shield,
    color: "from-amber-400 to-amber-600",
    bgColor: "bg-amber-500/20",
    borderColor: "border-amber-500/30",
    shadowColor: "shadow-amber-500/20",
    position: { bottomRight: true },
  },
];

export function ThreePillarsSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6" data-testid="text-pillars-heading">
            Three pillars.{" "}
            <span className="bg-gradient-to-r from-primary via-violet-400 to-primary bg-clip-text text-transparent">
              One unified platform.
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto" data-testid="text-pillars-description">
            Everperform brings together the three essential dimensions of workforce intelligence into a single, cohesive system.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto" style={{ perspective: "1200px" }}>
          <div className="relative h-[500px] md:h-[600px]">
            <motion.div
              className="absolute inset-0"
              style={{ 
                transformStyle: "preserve-3d",
                transform: "rotateX(15deg)"
              }}
              animate={{
                rotateY: [0, 360],
              }}
              transition={{
                duration: 60,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {pillars.map((pillar, index) => {
                const angle = (index * 120) - 90;
                const radius = 180;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const z = Math.sin((angle * Math.PI) / 180) * radius;
                
                return (
                  <motion.div
                    key={pillar.id}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px)`,
                      transformStyle: "preserve-3d",
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                  >
                    <motion.div
                      className={`relative w-40 h-40 md:w-48 md:h-48 rounded-full ${pillar.bgColor} ${pillar.borderColor} border-2 backdrop-blur-xl flex flex-col items-center justify-center shadow-2xl ${pillar.shadowColor} hover:brightness-110 transition-[filter]`}
                      animate={{
                        rotateY: [0, -360],
                      }}
                      transition={{
                        duration: 60,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      data-testid={`card-pillar-${pillar.id}`}
                    >
                      <div className={`p-3 rounded-full bg-gradient-to-br ${pillar.color} mb-3`}>
                        <pillar.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-white" data-testid={`text-pillar-${pillar.id}`}>{pillar.label}</h3>
                      <p className="text-xs md:text-sm text-white/60 text-center px-4">{pillar.subtitle}</p>
                      
                      <motion.div
                        className={`absolute inset-0 rounded-full bg-gradient-to-br ${pillar.color} opacity-0`}
                        animate={{
                          opacity: [0, 0.15, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 1,
                        }}
                      />
                    </motion.div>

                    <motion.div
                      className="absolute left-1/2 top-1/2 w-24 h-0.5 origin-left"
                      style={{
                        transform: `translate(0, -50%) rotate(${180 + angle}deg)`,
                        background: `linear-gradient(90deg, transparent, ${pillar.id === 'performance' ? 'rgb(16 185 129 / 0.5)' : pillar.id === 'wellbeing' ? 'rgb(139 92 246 / 0.5)' : 'rgb(245 158 11 / 0.5)'})`,
                      }}
                      animate={{
                        opacity: [0.3, 0.8, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.5,
                      }}
                    />
                  </motion.div>
                );
              })}

              <motion.div
                className="absolute left-1/2 top-1/2 w-24 h-24 md:w-32 md:h-32"
                style={{
                  transform: "translate(-50%, -50%)",
                  transformStyle: "preserve-3d",
                }}
                animate={{
                  rotateY: [0, -360],
                }}
                transition={{
                  duration: 60,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <motion.div
                  className="w-full h-full rounded-full bg-gradient-to-br from-primary/30 via-violet-500/20 to-primary/30 border-2 border-primary/40 backdrop-blur-xl flex items-center justify-center shadow-2xl shadow-primary/30"
                  animate={{
                    boxShadow: [
                      "0 0 40px 10px rgba(139, 92, 246, 0.3)",
                      "0 0 60px 20px rgba(139, 92, 246, 0.5)",
                      "0 0 40px 10px rgba(139, 92, 246, 0.3)",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                >
                  <EverperformIcon size={48} />
                </motion.div>
              </motion.div>
            </motion.div>

            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[500px] md:h-[500px] rounded-full border border-white/5" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full border border-white/5" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] md:w-[260px] md:h-[260px] rounded-full border border-white/5" />
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 md:mt-20 grid md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto"
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              className={`p-6 rounded-xl ${pillar.bgColor} ${pillar.borderColor} border backdrop-blur-xl`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-testid={`card-pillar-info-${pillar.id}`}
            >
              <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${pillar.color} mb-4`}>
                <pillar.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2" data-testid={`text-pillar-info-${pillar.id}`}>{pillar.label}</h3>
              <p className="text-sm text-white/60">{pillar.subtitle}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-[100px]" />
      </div>
    </section>
  );
}
