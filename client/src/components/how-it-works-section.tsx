import { motion } from "framer-motion";
import { Database, Brain, LineChart, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: Database,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    number: "01",
    title: "Connect your data",
    description:
      "Seamlessly integrate with your HRIS, surveys, and productivity tools to gather workforce data securely.",
  },
  {
    icon: Brain,
    iconBg: "bg-violet-500/20",
    iconColor: "text-violet-400",
    number: "02",
    title: "AI finds the patterns",
    description:
      "Our AI engine processes performance, wellbeing, and compliance signals to identify trends and risks.",
  },
  {
    icon: LineChart,
    iconBg: "bg-amber-500/20",
    iconColor: "text-amber-400",
    number: "03",
    title: "Drive better outcomes",
    description:
      "Get actionable insights that improve continuously as the system learns from your organisation.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 md:py-28 bg-primary/5 dark:bg-primary/10 relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/50" />
      <div className="container relative px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Built to work together
            <br />
            <span className="text-muted-foreground">as one.</span>
          </h2>
        </div>
        {/* Main content - Steps in a horizontal flow */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 md:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                {/* Connecting arrow between cards on desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10">
                    <ArrowRight className="w-5 h-5 text-muted-foreground/50" />
                  </div>
                )}

                <Card
                  className="p-6 h-full"
                  data-testid={`card-step-${index + 1}`}
                >
                  {/* Step number */}
                  <span className="text-xs font-mono text-muted-foreground/60 mb-4 block">
                    {step.number}
                  </span>

                  {/* Large icon */}
                  <div
                    className={`w-16 h-16 rounded-2xl ${step.iconBg} flex items-center justify-center mb-5`}
                  >
                    <step.icon className={`w-8 h-8 ${step.iconColor}`} />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Bottom convergence indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col items-center mt-12"
          >
            {/* Convergence lines */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-primary/50" />
              <div className="w-3 h-3 rounded-full bg-primary/30 border border-primary/50" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-primary/50" />
            </div>

            {/* EP Score result */}
            <div
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20"
              data-testid="indicator-ep-score"
            >
              <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">EP</span>
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                Your unified EP Score
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
