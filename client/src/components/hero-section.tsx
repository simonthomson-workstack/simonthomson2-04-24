import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Activity,
  Heart,
  Shield,
  TrendingUp,
  Users,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
      {/* Liquid Glass Background with Ambient Orbs */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-background to-accent/3" />
        
        {/* Large ambient orbs */}
        <motion.div
          animate={{ 
            opacity: [0.25, 0.45, 0.25],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full bg-gradient-to-bl from-primary/25 via-primary/10 to-transparent blur-[100px]"
        />
        <motion.div
          animate={{ 
            opacity: [0.2, 0.35, 0.2],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-accent/20 via-accent/5 to-transparent blur-[80px]"
        />
        
        {/* Smaller floating orbs for depth */}
        <motion.div
          animate={{ 
            y: [-20, 20, -20],
            x: [-10, 15, -10],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[20%] left-[15%] w-[200px] h-[200px] rounded-full bg-gradient-to-r from-primary/15 to-accent/10 blur-[60px]"
        />
        <motion.div
          animate={{ 
            y: [15, -25, 15],
            x: [10, -10, 10],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[30%] right-[20%] w-[250px] h-[250px] rounded-full bg-gradient-to-l from-accent/15 to-primary/10 blur-[70px]"
        />
      </div>

      <div className="container relative px-4 md:px-6 z-10 py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Badge variant="secondary" className="mb-6 glass-badge">
                AI-Powered Workforce Intelligence
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]"
              data-testid="hero-heading"
            >
              One score.
              <br />
              <span className="gradient-text">Complete visibility.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed"
              data-testid="hero-tagline"
            >
              Unite performance, wellbeing, and compliance into a single metric.
              Make faster decisions with AI that predicts risks before they
              happen.
            </motion.p>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-chart-2" />
                <span>ISO 27001 Certified</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-chart-2" />
                <span>SOC 2 Type II</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-chart-2" />
                <span>GDPR Compliant</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/demo">
                <Button
                  size="lg"
                  className="gap-2 w-full sm:w-auto"
                  data-testid="button-hero-demo"
                >
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-10 pt-8 border-t border-border/50"
            >
              <p className="text-sm text-muted-foreground mb-3">
                Trusted by forward-thinking teams
              </p>
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    50,000+ employees monitored
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    34% risk reduction
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
          {/* Right Column - EP Score Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            {/* Main EP Score Card - Liquid Glass */}
            <div className="relative glass-card-elevated rounded-2xl p-8 md:p-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Organisation Health
                  </p>
                  <h3 className="text-xl font-semibold">EP Score Overview</h3>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-chart-2/10 text-chart-2 border-chart-2/20"
                >
                  Live
                </Badge>
              </div>

              {/* Central Score */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex justify-center mb-10"
              >
                <div className="relative">
                  <div className="h-40 w-40 md:h-48 md:w-48 rounded-full bg-gradient-to-br from-primary via-primary/80 to-accent flex items-center justify-center shadow-lg">
                    <div className="h-32 w-32 md:h-40 md:w-40 rounded-full bg-card flex flex-col items-center justify-center">
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">
                        EP Score
                      </span>
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="text-5xl md:text-6xl font-bold gradient-text"
                      >
                        87
                      </motion.span>
                      <span className="text-xs text-chart-2 font-medium flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" /> +5 this month
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Three Pillars - Glass panels */}
              <div className="grid grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                  className="text-center p-4 rounded-xl glass-panel"
                >
                  <div className="h-10 w-10 rounded-lg bg-chart-1/15 flex items-center justify-center mx-auto mb-2">
                    <Activity className="h-5 w-5 text-chart-1" />
                  </div>
                  <p className="text-2xl font-bold text-chart-1">92</p>
                  <p className="text-xs text-muted-foreground">Performance</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  className="text-center p-4 rounded-xl glass-panel"
                >
                  <div className="h-10 w-10 rounded-lg bg-chart-2/15 flex items-center justify-center mx-auto mb-2">
                    <Heart className="h-5 w-5 text-chart-2" />
                  </div>
                  <p className="text-2xl font-bold text-chart-2">84</p>
                  <p className="text-xs text-muted-foreground">Wellbeing</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.9 }}
                  className="text-center p-4 rounded-xl glass-panel"
                >
                  <div className="h-10 w-10 rounded-lg bg-chart-3/15 flex items-center justify-center mx-auto mb-2">
                    <Shield className="h-5 w-5 text-chart-3" />
                  </div>
                  <p className="text-2xl font-bold text-chart-3">89</p>
                  <p className="text-xs text-muted-foreground">Compliance</p>
                </motion.div>
              </div>

              {/* AI Insight - Glass panel */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="mt-6 p-4 rounded-xl glass-panel border-l-2 border-l-primary/50"
              >
                <p className="text-sm">
                  <span className="font-medium text-primary">AI Insight:</span>{" "}
                  <span className="text-muted-foreground">
                    Engineering team shows early burnout signals. Recommended:
                    Review workload distribution.
                  </span>
                </p>
              </motion.div>
            </div>

            {/* Floating decorative elements - orbiting around card */}
            <motion.div
              animate={{
                x: [0, 30, 50, 30, 0, -30, -50, -30, 0],
                y: [-20, -10, 20, 50, 60, 50, 20, -10, -20],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 right-1/4 h-16 w-16 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 blur-xl"
            />
            <motion.div
              animate={{
                x: [0, -40, -60, -40, 0, 40, 60, 40, 0],
                y: [30, 50, 30, -20, -40, -20, 30, 50, 30],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
              className="absolute bottom-1/4 -left-8 h-20 w-20 rounded-full bg-gradient-to-tr from-accent/30 to-primary/20 blur-xl"
            />
            <motion.div
              animate={{
                x: [20, 40, 20, -20, -40, -20, 20],
                y: [0, -30, -50, -30, 0, 30, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute top-1/3 -right-6 h-14 w-14 rounded-full bg-gradient-to-bl from-chart-2/25 to-primary/15 blur-xl"
            />
            <motion.div
              animate={{
                x: [-10, 20, 40, 20, -10, -40, -60, -40, -10],
                y: [40, 60, 40, 10, -10, 10, 40, 60, 40],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 3,
              }}
              className="absolute -bottom-4 right-1/3 h-12 w-12 rounded-full bg-gradient-to-tl from-chart-3/25 to-accent/15 blur-xl"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
