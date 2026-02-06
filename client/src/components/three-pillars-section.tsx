import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { Activity, Heart, Shield, TrendingUp, Users, BarChart3, ShieldCheck, FileCheck, Scale, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const pillarsData = [
  {
    id: "performance",
    label: "Performance",
    subtitle: "Measurable outcomes",
    icon: Activity,
    cx: 200,
    cy: 120,
    description: "Track and elevate workforce performance with real-time analytics, goal alignment, and outcome-based assessments that drive meaningful results across your organisation.",
    features: [
      { icon: TrendingUp, text: "Real-time performance tracking" },
      { icon: BarChart3, text: "Goal alignment & OKR management" },
      { icon: Users, text: "360-degree feedback loops" },
    ],
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    subtitle: "Human sustainability",
    icon: Heart,
    cx: 120,
    cy: 260,
    description: "Prioritise your people's mental and physical health with proactive wellbeing insights, burnout detection, and engagement tools that foster a thriving workplace culture.",
    features: [
      { icon: Heart, text: "Burnout & stress detection" },
      { icon: Users, text: "Engagement pulse surveys" },
      { icon: Activity, text: "Work-life balance analytics" },
    ],
  },
  {
    id: "compliance",
    label: "Compliance",
    subtitle: "Organisational trust",
    icon: Shield,
    cx: 280,
    cy: 260,
    description: "Maintain regulatory alignment and organisational integrity with automated compliance monitoring, policy enforcement, and audit-ready reporting that builds stakeholder trust.",
    features: [
      { icon: ShieldCheck, text: "Automated compliance monitoring" },
      { icon: FileCheck, text: "Audit-ready reporting" },
      { icon: Scale, text: "Policy enforcement & tracking" },
    ],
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

function PillarModal({ pillar, onClose }: { pillar: typeof pillarsData[0]; onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    modalRef.current?.focus();
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-heading-${pillar.id}`}
      data-testid={`modal-overlay-${pillar.id}`}
    >
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />

      <motion.div
        ref={modalRef}
        tabIndex={-1}
        className="relative z-10 w-full max-w-md rounded-xl border border-border bg-card/95 backdrop-blur-md p-6 md:p-8 outline-none"
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 16 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        data-testid={`modal-content-${pillar.id}`}
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex p-2.5 rounded-lg bg-primary/10">
              <pillar.icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 id={`modal-heading-${pillar.id}`} className="text-xl font-bold" data-testid={`modal-title-${pillar.id}`}>
                {pillar.label}
              </h3>
              <p className="text-sm text-muted-foreground">{pillar.subtitle}</p>
            </div>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClose}
            aria-label="Close"
            data-testid={`button-modal-close-${pillar.id}`}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground mb-6" data-testid={`modal-description-${pillar.id}`}>
          {pillar.description}
        </p>

        <div className="space-y-3">
          {pillar.features.map((feature, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 + i * 0.08 }}
              data-testid={`modal-feature-${pillar.id}-${i}`}
            >
              <feature.icon className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm">{feature.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ThreePillarsSection() {
  const [hoveredPillar, setHoveredPillar] = useState<string | null>(null);
  const [activePillar, setActivePillar] = useState<string | null>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleHoverStart = useCallback((id: string) => {
    setHoveredPillar(id);
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setActivePillar(id);
    }, 600);
  }, []);

  const handleHoverEnd = useCallback(() => {
    setHoveredPillar(null);
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const handleClick = useCallback((id: string) => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setActivePillar(prev => prev === id ? null : id);
  }, []);

  const handleModalClose = useCallback(() => {
    setActivePillar(null);
  }, []);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const activePillarData = pillarsData.find(p => p.id === activePillar) || null;

  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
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

        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 max-w-5xl mx-auto">
          {/* Left side: Pillar cards stacked vertically */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-4 w-full md:w-[280px] shrink-0"
          >
            {pillarsData.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                role="button"
                tabIndex={0}
                className={`p-5 rounded-xl border cursor-pointer hover-elevate active-elevate-2 toggle-elevate ${
                  activePillar === pillar.id 
                    ? 'toggle-elevated bg-muted border-primary/50' 
                    : 'bg-muted/50 border-border'
                }`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => handleHoverStart(pillar.id)}
                onMouseLeave={handleHoverEnd}
                onClick={() => handleClick(pillar.id)}
                aria-pressed={activePillar === pillar.id}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleClick(pillar.id);
                  }
                }}
                data-testid={`card-pillar-info-${pillar.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className="inline-flex p-2 rounded-lg bg-primary/10 shrink-0">
                    <pillar.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold" data-testid={`text-pillar-info-${pillar.id}`}>
                      {pillar.label}
                    </h3>
                    <p className="text-sm text-muted-foreground" data-testid={`text-pillar-info-subtitle-${pillar.id}`}>
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.p 
              className="text-xs text-muted-foreground mt-1 text-center md:text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Hover or click on each pillar to explore
            </motion.p>
          </motion.div>

          {/* Right side: Venn Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex-1 w-full"
          >
            <div className="relative aspect-square max-w-[420px] mx-auto" data-testid="diagram-venn-pillars">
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
                    onHover={(id) => id ? handleHoverStart(id) : handleHoverEnd()}
                    onClick={handleClick}
                  />
                ))}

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
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {activePillarData && (
          <PillarModal
            pillar={activePillarData}
            onClose={handleModalClose}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
