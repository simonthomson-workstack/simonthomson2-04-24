import { motion } from "framer-motion";
import { Activity, Heart, Shield } from "lucide-react";

const pillarsData = [
  {
    id: "performance",
    label: "Performance",
    subtitle: "Measurable outcomes",
    icon: Activity,
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    subtitle: "Human sustainability",
    icon: Heart,
  },
  {
    id: "compliance",
    label: "Compliance",
    subtitle: "Organisational trust",
    icon: Shield,
  },
];

export function ThreePillarsSection() {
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

        {/* Static Venn Diagram */}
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
              {/* Circle definitions with blend mode for overlapping effect */}
              <defs>
                <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2" result="blur"/>
                  <feMerge>
                    <feMergeNode in="blur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Performance circle - top center */}
              <circle
                cx="200"
                cy="140"
                r="110"
                fill="#818cf8"
                fillOpacity="0.7"
                data-testid="circle-pillar-performance"
              />
              
              {/* Wellbeing circle - bottom left */}
              <circle
                cx="140"
                cy="250"
                r="110"
                fill="#818cf8"
                fillOpacity="0.7"
                data-testid="circle-pillar-wellbeing"
              />
              
              {/* Compliance circle - bottom right */}
              <circle
                cx="260"
                cy="250"
                r="110"
                fill="#818cf8"
                fillOpacity="0.7"
                data-testid="circle-pillar-compliance"
              />

              {/* Center white ring */}
              <circle
                cx="200"
                cy="210"
                r="18"
                fill="none"
                stroke="white"
                strokeWidth="8"
                filter="url(#softGlow)"
                data-testid="circle-center-ring"
              />

              {/* Performance label */}
              <text
                x="200"
                y="115"
                textAnchor="middle"
                fill="white"
                fontWeight="bold"
                style={{ fontSize: '22px' }}
                data-testid="text-pillar-performance"
              >
                Performance
              </text>
              <text
                x="200"
                y="140"
                textAnchor="middle"
                fill="rgba(255, 255, 255, 0.8)"
                style={{ fontSize: '14px' }}
                data-testid="text-pillar-subtitle-performance"
              >
                Measurable outcomes
              </text>

              {/* Wellbeing label */}
              <text
                x="115"
                y="260"
                textAnchor="middle"
                fill="white"
                fontWeight="bold"
                style={{ fontSize: '22px' }}
                data-testid="text-pillar-wellbeing"
              >
                Wellbeing
              </text>
              <text
                x="115"
                y="285"
                textAnchor="middle"
                fill="rgba(255, 255, 255, 0.8)"
                style={{ fontSize: '14px' }}
                data-testid="text-pillar-subtitle-wellbeing"
              >
                Human sustainability
              </text>

              {/* Compliance label */}
              <text
                x="285"
                y="260"
                textAnchor="middle"
                fill="white"
                fontWeight="bold"
                style={{ fontSize: '22px' }}
                data-testid="text-pillar-compliance"
              >
                Compliance
              </text>
              <text
                x="285"
                y="285"
                textAnchor="middle"
                fill="rgba(255, 255, 255, 0.8)"
                style={{ fontSize: '14px' }}
                data-testid="text-pillar-subtitle-compliance"
              >
                Organisational trust
              </text>
            </svg>
          </div>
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
