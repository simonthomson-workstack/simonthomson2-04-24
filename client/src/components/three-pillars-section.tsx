import { motion } from "framer-motion";
import { useState } from "react";
import { Activity, Heart, Shield } from "lucide-react";

const pillarsData = [
  {
    id: "performance",
    label: "Performance",
    subtitle: "Measurable outcomes",
    icon: Activity,
    cx: 200,
    cy: 120,
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    subtitle: "Human sustainability",
    icon: Heart,
    cx: 120,
    cy: 260,
  },
  {
    id: "compliance",
    label: "Compliance",
    subtitle: "Organisational trust",
    icon: Shield,
    cx: 280,
    cy: 260,
  },
];

interface PillarCircleProps {
  pillar: typeof pillarsData[0];
  isHovered: boolean;
  isActive: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}

function PillarCircle({ pillar, isHovered, isActive, onHover, onClick }: PillarCircleProps) {
  const scale = isHovered || isActive ? 1.05 : 1;
  const opacity = isHovered || isActive ? 0.85 : 0.7;
  
  return (
    <motion.g
      role="button"
      tabIndex={0}
      style={{ cursor: 'pointer', outline: 'none' }}
      onMouseEnter={() => onHover(pillar.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(pillar.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(pillar.id);
        }
      }}
      onFocus={() => onHover(pillar.id)}
      onBlur={() => onHover(null)}
      aria-label={`${pillar.label}: ${pillar.subtitle}`}
      data-testid={`group-pillar-${pillar.id}`}
    >
      <motion.circle
        cx={pillar.cx}
        cy={pillar.cy}
        r="110"
        fill="#818cf8"
        initial={{ fillOpacity: 0.7, scale: 1 }}
        animate={{ 
          fillOpacity: opacity,
          scale: scale,
          filter: isHovered || isActive ? 'url(#circleGlow)' : 'none'
        }}
        style={{ transformOrigin: `${pillar.cx}px ${pillar.cy}px` }}
        transition={{ duration: 0.3 }}
        data-testid={`circle-pillar-${pillar.id}`}
      />
      
      <motion.text
        x={pillar.cx}
        y={pillar.cy - 6}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="white"
        fontWeight="bold"
        style={{ fontSize: '18px', pointerEvents: 'none' }}
        animate={{ 
          scale: isHovered || isActive ? 1.05 : 1,
        }}
        transition={{ duration: 0.3 }}
        data-testid={`text-pillar-${pillar.id}`}
      >
        {pillar.label}
      </motion.text>
      
      <motion.text
        x={pillar.cx}
        y={pillar.cy + 14}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="rgba(255, 255, 255, 0.8)"
        style={{ fontSize: '11px', pointerEvents: 'none' }}
        data-testid={`text-pillar-subtitle-${pillar.id}`}
      >
        {pillar.subtitle}
      </motion.text>
    </motion.g>
  );
}

export function ThreePillarsSection() {
  const [hoveredPillar, setHoveredPillar] = useState<string | null>(null);
  const [activePillar, setActivePillar] = useState<string | null>(null);

  const handleClick = (id: string) => {
    setActivePillar(activePillar === id ? null : id);
  };

  return (
    <section className="relative py-12 md:py-16 overflow-hidden bg-background">
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-10"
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

        {/* Interactive Venn Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="relative aspect-square max-w-[500px] mx-auto" data-testid="diagram-venn-pillars">
            <svg 
              viewBox="0 0 400 400" 
              className="w-full h-full"
            >
              <defs>
                <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2" result="blur"/>
                  <feMerge>
                    <feMergeNode in="blur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
                <filter id="circleGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="8" result="blur"/>
                  <feMerge>
                    <feMergeNode in="blur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {pillarsData.map((pillar) => (
                <PillarCircle
                  key={pillar.id}
                  pillar={pillar}
                  isHovered={hoveredPillar === pillar.id}
                  isActive={activePillar === pillar.id}
                  onHover={setHoveredPillar}
                  onClick={handleClick}
                />
              ))}

              {/* Center white ring with pulse animation */}
              <motion.circle
                cx="200"
                cy="200"
                r="18"
                fill="none"
                stroke="white"
                strokeWidth="8"
                filter="url(#softGlow)"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [1, 0.8, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: '200px 200px' }}
                data-testid="circle-center-ring"
              />
            </svg>
          </div>
          
          {/* Hover instruction */}
          <motion.p 
            className="text-center text-sm text-muted-foreground mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Hover or click on each pillar to explore
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 md:mt-12 grid md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto"
        >
          {pillarsData.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              role="button"
              tabIndex={0}
              className={`p-6 rounded-xl border text-center cursor-pointer hover-elevate active-elevate-2 toggle-elevate ${
                activePillar === pillar.id 
                  ? 'toggle-elevated bg-muted border-primary/50' 
                  : 'bg-muted/50 border-border'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredPillar(pillar.id)}
              onMouseLeave={() => setHoveredPillar(null)}
              onClick={() => handleClick(pillar.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleClick(pillar.id);
                }
              }}
              data-testid={`card-pillar-info-${pillar.id}`}
            >
              <div className="inline-flex p-2 rounded-lg mb-4 bg-primary/10">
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
