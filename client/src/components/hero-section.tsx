import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Sparkles, TrendingUp, Shield, Heart } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-accent/10 to-transparent rounded-full blur-3xl" />
      
      <div className="container relative px-4 md:px-6 py-20 md:py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <Badge variant="secondary" className="mb-6 gap-2" data-testid="badge-hero">
              <Sparkles className="h-3 w-3" />
              AI-Powered Intelligence Platform
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              We create the best signals to improve{" "}
              <span className="gradient-text">organisational trust</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Everperform unites performance, wellbeing, and compliance data into one AI-driven platform. 
              Transform complex human data into adaptive, actionable intelligence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/demo">
                <Button size="lg" className="w-full sm:w-auto gap-2" data-testid="button-hero-demo">
                  Get a Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2" data-testid="button-hero-video">
                <Play className="h-4 w-4" />
                Watch Video
              </Button>
            </div>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-10 pt-10 border-t">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
                <span>ISO 27001</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
                <span>GDPR Ready</span>
              </div>
            </div>
          </motion.div>
          
          {/* Right Content - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Main Dashboard Preview */}
            <div className="relative bg-card rounded-xl border shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
              
              {/* Mock Dashboard Header */}
              <div className="relative border-b px-6 py-4 flex items-center justify-between bg-card/80 backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-destructive" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">Everperform Dashboard</span>
              </div>
              
              {/* Mock Dashboard Content */}
              <div className="relative p-6 space-y-6">
                {/* EP Score Card */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">EP Score</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold gradient-text">87</span>
                      <span className="text-sm text-green-500 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        +5.2%
                      </span>
                    </div>
                  </div>
                  <div className="h-16 w-16 rounded-full border-4 border-primary flex items-center justify-center animate-pulse-glow">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                </div>
                
                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-card border">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-chart-1" />
                      <span className="text-xs text-muted-foreground">Performance</span>
                    </div>
                    <p className="text-2xl font-bold">92%</p>
                  </div>
                  <div className="p-4 rounded-lg bg-card border">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="h-4 w-4 text-chart-2" />
                      <span className="text-xs text-muted-foreground">Wellbeing</span>
                    </div>
                    <p className="text-2xl font-bold">84%</p>
                  </div>
                  <div className="p-4 rounded-lg bg-card border">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="h-4 w-4 text-chart-3" />
                      <span className="text-xs text-muted-foreground">Compliance</span>
                    </div>
                    <p className="text-2xl font-bold">98%</p>
                  </div>
                </div>
                
                {/* AI Insight */}
                <div className="p-4 rounded-lg border border-primary/30 bg-primary/5">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-1">AI Insight</p>
                      <p className="text-sm text-muted-foreground">
                        Engineering team showing early burnout signals. Recommended action: Schedule team check-in.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-card border rounded-lg p-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Productivity</p>
                  <p className="text-sm font-semibold">+23% this month</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-card border rounded-lg p-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <Shield className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Risk Level</p>
                  <p className="text-sm font-semibold text-green-500">Low</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
