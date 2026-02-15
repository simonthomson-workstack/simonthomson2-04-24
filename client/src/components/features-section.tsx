import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Brain,
  LineChart,
  Shield,
  Users,
  Zap,
  BarChart3,
  Bell,
  FileCheck,
  Target,
  Clock,
  Lock,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Intelligence Engine",
    description:
      "Our proprietary AI continuously learns from every interaction, improving predictions and recommendations.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: LineChart,
    title: "Predictive Analytics",
    description:
      "Forecast burnout, turnover, and performance trends weeks before they impact your organisation.",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    icon: Shield,
    title: "Compliance Automation",
    description:
      "Automated WHS compliance tracking with audit-ready evidence and board-level governance reports.",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: Users,
    title: "Manager Guidance",
    description:
      "Real-time recommendations help managers support their teams with data-driven insights.",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
  {
    icon: Zap,
    title: "Continuous Monitoring",
    description:
      "Move beyond annual surveys to always-on intelligence that captures the pulse of your workforce.",
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
  },
  {
    icon: BarChart3,
    title: "Executive Dashboards",
    description:
      "Board-ready visualisations that translate complex data into actionable strategic insights.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description:
      "Proactive notifications when teams or individuals show early warning signs of issues.",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
  {
    icon: FileCheck,
    title: "Evidence Logging",
    description:
      "Automatic documentation of actions, interventions, and outcomes for complete audit trails.",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: Target,
    title: "Goal Alignment",
    description:
      "Connect individual objectives to team and organisational outcomes with intelligent tracking.",
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
  },
  {
    icon: Clock,
    title: "Time Intelligence",
    description:
      "Understand work patterns, capacity, and sustainable performance over time.",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "SOC 2, ISO 27001, GDPR compliant with role-based access and full audit trails.",
    color: "text-muted-foreground",
    bgColor: "bg-muted",
  },
  {
    icon: Sparkles,
    title: "Adaptive Learning",
    description:
      "The platform gets smarter over time, adapting to your organisation's unique patterns.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

export function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev === 0 ? features.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === features.length - 1 ? 0 : prev + 1));
  };

  const getVisibleIndices = () => {
    const indices = [];
    for (let i = -2; i <= 2; i++) {
      let index = activeIndex + i;
      if (index < 0) index = features.length + index;
      if (index >= features.length) index = index - features.length;
      indices.push({ offset: i, index });
    }
    return indices;
  };

  const visibleCards = getVisibleIndices();

  return (
    <section className="py-6 md:py-10 overflow-hidden bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <Badge variant="secondary" className="mb-4 glass-badge">
            Features
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need for workforce intelligence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive suite of tools designed to help you understand,
            support, and optimise your workforce.
          </p>
        </motion.div>

        <div className="relative">
          <div className="flex items-center justify-center gap-4 md:gap-6">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="shrink-0 z-10"
              data-testid="button-features-prev"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <div className="relative flex items-center justify-center h-[320px] md:h-[380px] w-full max-w-5xl">
              <AnimatePresence mode="popLayout">
                {visibleCards.map(({ offset, index }) => {
                  const feature = features[index];
                  const isActive = offset === 0;
                  const isAdjacent = Math.abs(offset) === 1;
                  const isOuter = Math.abs(offset) === 2;

                  return (
                    <motion.div
                      key={`${feature.title}-${index}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{
                        opacity: isOuter ? 0.4 : isAdjacent ? 0.7 : 1,
                        scale: isActive ? 1 : isAdjacent ? 0.85 : 0.7,
                        x: `${offset * 110}%`,
                        zIndex: isActive ? 30 : isAdjacent ? 20 : 10,
                      }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{
                        duration: 0.5,
                        ease: [0.25, 0.1, 0.25, 1],
                        opacity: { duration: 0.3 },
                      }}
                      className="absolute cursor-pointer"
                      onClick={() => !isActive && setActiveIndex(index)}
                      style={{ width: isActive ? "320px" : "260px" }}
                    >
                      <Card
                        className={`p-6 md:p-8 glass-card transition-all duration-300 ${
                          isActive ? "ring-2 ring-primary/20 glass-card-elevated" : ""
                        }`}
                        data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <div
                          className={`h-14 w-14 md:h-16 md:w-16 rounded-xl ${feature.bgColor} glass-badge flex items-center justify-center mb-5`}
                        >
                          <feature.icon
                            className={`h-7 w-7 md:h-8 md:w-8 ${feature.color}`}
                          />
                        </div>
                        <h3
                          className={`font-semibold mb-3 ${isActive ? "text-xl" : "text-base"}`}
                        >
                          {feature.title}
                        </h3>
                        <p
                          className={`text-muted-foreground ${isActive ? "text-base" : "text-sm line-clamp-2"}`}
                        >
                          {feature.description}
                        </p>
                      </Card>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="shrink-0 z-10"
              data-testid="button-features-next"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {features.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                data-testid={`feature-dot-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
