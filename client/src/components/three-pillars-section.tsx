import { motion, useAnimationFrame, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";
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

const SPHERE_RADIUS = 140;
const ORBIT_RADIUS = 280;
const ORBIT_SPEED = 0.2;

const pillarsData = [
  {
    id: "performance",
    label: "Performance",
    subtitle: "Measurable outcomes",
    icon: Activity,
    startAngle: -90,
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    subtitle: "Human sustainability",
    icon: Heart,
    startAngle: 30,
  },
  {
    id: "compliance",
    label: "Compliance",
    subtitle: "Organisational trust",
    icon: Shield,
    startAngle: 150,
  },
];

function OrbitingSphere({ 
  pillar, 
  index 
}: { 
  pillar: typeof pillarsData[0]; 
  index: number;
}) {
  const angle = useMotionValue(pillar.startAngle * (Math.PI / 180));
  const timeRef = useRef(0);

  useAnimationFrame((t) => {
    const deltaTime = (t - timeRef.current) / 1000;
    timeRef.current = t;
    angle.set(angle.get() + ORBIT_SPEED * deltaTime);
  });

  const cx = useTransform(() => {
    return Math.cos(angle.get()) * ORBIT_RADIUS;
  });

  const cy = useTransform(() => {
    return Math.sin(angle.get()) * ORBIT_RADIUS;
  });

  const labelX = useTransform(() => {
    const labelDistance = ORBIT_RADIUS + SPHERE_RADIUS + 30;
    return Math.cos(angle.get()) * labelDistance;
  });

  const labelY = useTransform(() => {
    const labelDistance = ORBIT_RADIUS + SPHERE_RADIUS + 30;
    return Math.sin(angle.get()) * labelDistance;
  });

  return (
    <>
      <motion.circle
        cx={cx}
        cy={cy}
        r={SPHERE_RADIUS}
        fill="url(#sphereGradient)"
        fillOpacity={0.7}
        filter="url(#sphereGlow)"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
        data-testid={`sphere-pillar-${pillar.id}`}
      />
      
      <motion.circle
        cx={cx}
        cy={cy}
        r={SPHERE_RADIUS}
        fill="none"
        stroke="#60a5fa"
        strokeWidth="2"
        strokeOpacity={0.3}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
      />

      <motion.foreignObject
        x={-120}
        y={-35}
        width={240}
        height={70}
        style={{
          x: labelX,
          y: labelY,
          overflow: 'visible',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
      >
        <div 
          className="flex flex-col items-center text-center pointer-events-none"
          style={{ transform: 'translate(-50%, -50%)' }}
          data-testid={`label-pillar-${pillar.id}`}
        >
          <h3 className="text-base md:text-lg font-bold whitespace-nowrap" data-testid={`text-pillar-${pillar.id}`}>
            {pillar.label}
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground whitespace-nowrap" data-testid={`text-pillar-subtitle-${pillar.id}`}>
            {pillar.subtitle}
          </p>
        </div>
      </motion.foreignObject>
    </>
  );
}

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

        <div className="relative max-w-5xl mx-auto">
          <div className="relative h-[700px] md:h-[900px]">
            <svg 
              viewBox="-500 -500 1000 1000" 
              className="w-full h-full"
              style={{ overflow: 'visible' }}
            >
              <defs>
                <radialGradient id="sphereGradient" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#93c5fd" stopOpacity="1" />
                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#1e40af" stopOpacity="0.8" />
                </radialGradient>
                <filter id="sphereGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
                <filter id="centerGlow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="12" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {pillarsData.map((pillar, index) => (
                <OrbitingSphere key={pillar.id} pillar={pillar} index={index} />
              ))}

              <motion.circle
                cx="0"
                cy="0"
                r="60"
                fill="hsl(var(--primary))"
                fillOpacity="0.15"
                stroke="hsl(var(--primary))"
                strokeWidth="3"
                filter="url(#centerGlow)"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />
              
              <motion.circle
                cx="0"
                cy="0"
                r="60"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="1.5"
                animate={{
                  r: [60, 72, 60],
                  strokeOpacity: [0.6, 0.25, 0.6],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </svg>

            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              data-testid="container-pillars-center-logo"
            >
              <motion.div
                className="p-5 rounded-full bg-primary/20 border-2 border-primary/40"
                animate={{
                  boxShadow: [
                    "0 0 30px 10px rgba(139, 92, 246, 0.25)",
                    "0 0 50px 20px rgba(139, 92, 246, 0.4)",
                    "0 0 30px 10px rgba(139, 92, 246, 0.25)",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <EverperformIcon size={48} />
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 md:mt-10 grid md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto"
        >
          {pillarsData.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              className="p-6 rounded-xl bg-muted/50 border border-border text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-testid={`card-pillar-info-${pillar.id}`}
            >
              <div className="inline-flex p-2 rounded-lg bg-primary/10 mb-4">
                <pillar.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2" data-testid={`text-pillar-info-${pillar.id}`}>
                {pillar.label}
              </h3>
              <p className="text-sm text-muted-foreground" data-testid={`text-pillar-info-subtitle-${pillar.id}`}>
                {pillar.subtitle}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
