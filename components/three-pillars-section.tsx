"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  Activity,
  Heart,
  Shield,
  TrendingUp,
  Users,
  BarChart3,
  ShieldCheck,
  FileCheck,
  Scale,
  Brain,
  Gauge,
  MessageSquare,
} from "lucide-react";

const pillarsData = [
  {
    id: "performance",
    label: "Performance",
    subtitle: "Measurable Outcomes",
    icon: Activity,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    cx: 250,
    cy: 150,
    title: "Performance Intelligence",
    description:
      "Transform performance management from periodic reviews to continuous intelligence. Our AI-driven system monitors team dynamics, identifies high performers, and provides actionable insights to drive productivity.",
    metric: { value: "+23%", label: "Average productivity gain" },
    features: [
      { icon: BarChart3, text: "Real-time performance dashboards" },
      { icon: TrendingUp, text: "AI-powered goal tracking" },
      { icon: Gauge, text: "Manager effectiveness metrics" },
      { icon: MessageSquare, text: "Continuous feedback loops" },
      { icon: Brain, text: "Predictive productivity forecasting" },
      { icon: Users, text: "Performance review" },
    ],
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    subtitle: "Human Sustainability",
    icon: Heart,
    iconColor: "text-destructive",
    iconBg: "bg-destructive/10",
    cx: 150,
    cy: 310,
    title: "Wellbeing Analytics",
    description:
      "Move from reactive wellness programs to proactive wellbeing intelligence. Detect early warning signs, track engagement trends, and create psychologically safe workplaces.",
    metric: { value: "41%", label: "Burnout prevention rate" },
    features: [
      { icon: Activity, text: "Continuous wellbeing monitoring" },
      { icon: Heart, text: "Early burnout detection" },
      { icon: Users, text: "Team engagement tracking" },
      { icon: Shield, text: "Psychological safety metrics" },
      { icon: Scale, text: "Work-life balance insights" },
    ],
  },
  {
    id: "compliance",
    label: "Compliance",
    subtitle: "Organisational Trust",
    icon: Shield,
    iconColor: "text-accent dark:text-accent",
    iconBg: "bg-accent/10",
    cx: 350,
    cy: 310,
    title: "Compliance Assurance",
    description:
      "Stay ahead of WHS regulations with automated compliance monitoring. Generate board-ready reports, maintain audit trails, and ensure your organisation meets all regulatory requirements.",
    metric: { value: "98%", label: "Compliance rate achieved" },
    features: [
      { icon: ShieldCheck, text: "Psychosocial hazard detection" },
      { icon: FileCheck, text: "Risk register management" },
      { icon: BarChart3, text: "Board-ready governance reports" },
      { icon: FileCheck, text: "Audit trail & evidence logging" },
      { icon: Activity, text: "Regulatory change alerts" },
      { icon: Scale, text: "Automated compliance scoring" },
    ],
  },
];

interface PillarCircleProps {
  pillar: (typeof pillarsData)[0];
  isHovered: boolean;
  isActive: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}

function PillarCircle({
  pillar,
  isHovered,
  isActive,
  onHover,
  onClick,
}: PillarCircleProps) {
  const scale = isHovered || isActive ? 1.05 : 1;
  const opacity = isHovered || isActive ? 0.85 : 0.7;

  return (
    <motion.g
      role="button"
      tabIndex={0}
      style={{ cursor: "pointer", outline: "none" }}
      onMouseEnter={() => onHover(pillar.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(pillar.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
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
        r="135"
        fill="hsl(var(--primary))"
        initial={{ fillOpacity: 0.7, scale: 1 }}
        animate={{
          fillOpacity: opacity,
          scale: scale,
          filter: isHovered || isActive ? "url(#circleGlow)" : "none",
        }}
        style={{ transformOrigin: `${pillar.cx}px ${pillar.cy}px` }}
        transition={{ duration: 0.3 }}
        data-testid={`circle-pillar-${pillar.id}`}
      />

      <motion.text
        x={pillar.cx}
        y={pillar.cy - 8}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="white"
        fontWeight="bold"
        style={{ fontSize: "22px", pointerEvents: "none" }}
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
        y={pillar.cy + 16}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="rgba(255, 255, 255, 0.8)"
        style={{ fontSize: "13px", pointerEvents: "none" }}
        data-testid={`text-pillar-subtitle-${pillar.id}`}
      >
        {pillar.subtitle}
      </motion.text>
    </motion.g>
  );
}

function PillarDetailPanel({
  pillar,
  onMouseEnter,
  onMouseLeave,
}: {
  pillar: (typeof pillarsData)[0];
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <motion.div
      className="rounded-xl border border-border bg-card/95 backdrop-blur-md p-5 md:p-6"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="tooltip"
      aria-label={`Details about ${pillar.title}`}
      data-testid={`panel-detail-${pillar.id}`}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className={`inline-flex p-2 rounded-lg ${pillar.iconBg}`}>
          <pillar.icon className={`w-5 h-5 ${pillar.iconColor}`} />
        </div>
        <div>
          <h3
            className="text-lg font-bold"
            data-testid={`panel-title-${pillar.id}`}
          >
            {pillar.title}
          </h3>
          <p className="text-xs text-muted-foreground">{pillar.subtitle}</p>
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-3 ml-11">
        <span className={`text-xl font-bold ${pillar.iconColor}`}>
          {pillar.metric.value}
        </span>
        <span className="text-xs text-muted-foreground">
          {pillar.metric.label}
        </span>
      </div>

      <p
        className="text-sm leading-relaxed text-muted-foreground mb-4"
        data-testid={`panel-description-${pillar.id}`}
      >
        {pillar.description}
      </p>

      <div className="grid grid-cols-2 gap-2">
        {pillar.features.map((feature, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-2 p-2 rounded-lg bg-muted/50"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: 0.05 + i * 0.04 }}
            data-testid={`panel-feature-${pillar.id}-${i}`}
          >
            <feature.icon
              className={`w-3.5 h-3.5 ${pillar.iconColor} shrink-0`}
            />
            <span className="text-xs">{feature.text}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function ThreePillarsSection() {
  const [hoveredPillar, setHoveredPillar] = useState<string | null>(null);
  const [activePillar, setActivePillar] = useState<string | null>(null);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearLeaveTimer = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const handleHoverStart = useCallback(
    (id: string) => {
      clearLeaveTimer();
      setHoveredPillar(id);
      setActivePillar(id);
    },
    [clearLeaveTimer],
  );

  const handleHoverEnd = useCallback(() => {
    clearLeaveTimer();
    leaveTimerRef.current = setTimeout(() => {
      setHoveredPillar(null);
      setActivePillar(null);
    }, 150);
  }, [clearLeaveTimer]);

  const handlePanelMouseEnter = useCallback(() => {
    clearLeaveTimer();
  }, [clearLeaveTimer]);

  const handlePanelMouseLeave = useCallback(() => {
    handleHoverEnd();
  }, [handleHoverEnd]);

  useEffect(() => {
    return () => clearLeaveTimer();
  }, [clearLeaveTimer]);

  const activePillarData =
    pillarsData.find((p) => p.id === activePillar) || null;

  return (
    <section className="relative py-8 md:py-10 overflow-hidden">
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5 md:mb-6"
        >
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3"
            data-testid="text-pillars-heading"
          >
            Three pillars.{" "}
            <span className="text-muted-foreground">One unified platform.</span>
          </h2>
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            data-testid="text-pillars-description"
          >
            Everperform brings together the three essential dimensions of
            workforce intelligence into a single, cohesive system.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 max-w-5xl mx-auto">
          {/* Left side: Pillar cards stacked vertically */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-3 w-full md:w-[380px] shrink-0"
          >
            {pillarsData.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                tabIndex={0}
                className={`p-5 rounded-xl border cursor-pointer hover-elevate toggle-elevate ${
                  activePillar === pillar.id
                    ? "toggle-elevated bg-muted border-primary/50"
                    : "bg-muted/50 border-border"
                }`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => handleHoverStart(pillar.id)}
                onMouseLeave={handleHoverEnd}
                onFocus={() => handleHoverStart(pillar.id)}
                onBlur={handleHoverEnd}
                data-testid={`card-pillar-info-${pillar.id}`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`inline-flex p-2.5 rounded-lg ${pillar.iconBg} shrink-0`}
                  >
                    <pillar.icon className={`w-6 h-6 ${pillar.iconColor}`} />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-bold"
                      data-testid={`text-pillar-info-${pillar.id}`}
                    >
                      {pillar.label}
                    </h3>
                    <p
                      className="text-sm text-muted-foreground"
                      data-testid={`text-pillar-info-subtitle-${pillar.id}`}
                    >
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
              Hover over each pillar to explore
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
            <div
              className="relative aspect-square max-w-[480px] mx-auto"
              data-testid="diagram-venn-pillars"
            >
              <svg viewBox="0 0 500 470" className="w-full h-full">
                <defs>
                  <filter
                    id="softGlow"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter
                    id="circleGlow"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {pillarsData.map((pillar) => (
                  <PillarCircle
                    key={pillar.id}
                    pillar={pillar}
                    isHovered={hoveredPillar === pillar.id}
                    isActive={activePillar === pillar.id}
                    onHover={(id) =>
                      id ? handleHoverStart(id) : handleHoverEnd()
                    }
                    onClick={(id) => handleHoverStart(id)}
                  />
                ))}

                <motion.circle
                  cx="250"
                  cy="257"
                  r="22"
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
                  style={{ transformOrigin: "250px 257px" }}
                  data-testid="circle-center-ring"
                />
              </svg>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {activePillarData && (
            <motion.div className="mt-4 max-w-5xl mx-auto" layout>
              <PillarDetailPanel
                pillar={activePillarData}
                onMouseEnter={handlePanelMouseEnter}
                onMouseLeave={handlePanelMouseLeave}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
