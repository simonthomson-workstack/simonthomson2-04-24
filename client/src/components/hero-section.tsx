import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroTeam from "@/assets/images/hero-team.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating Clouds Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/20">
        {/* Cloud 1 - Large primary cloud */}
        <motion.div
          animate={{
            x: [0, 120, 60, -80, 0],
            y: [0, -60, 40, -40, 0],
            scale: [1, 1.15, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[5%] left-[5%] w-[700px] h-[700px] rounded-full bg-gradient-to-br from-primary/40 via-primary/25 to-primary/10 blur-[100px]"
        />
        
        {/* Cloud 2 - Large accent cloud */}
        <motion.div
          animate={{
            x: [0, -100, 50, 80, 0],
            y: [0, 50, -80, 30, 0],
            scale: [1, 0.85, 1.2, 0.95, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
          className="absolute top-[20%] right-[-5%] w-[800px] h-[800px] rounded-full bg-gradient-to-bl from-accent/45 via-accent/30 to-accent/10 blur-[120px]"
        />
        
        {/* Cloud 3 - Center floating purple */}
        <motion.div
          animate={{
            x: [0, 80, -60, 100, 0],
            y: [0, -50, 70, -30, 0],
            scale: [1, 1.25, 0.85, 1.15, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[10%] left-[15%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-purple-600/35 via-violet-500/25 to-purple-400/15 blur-[100px]"
        />
        
        {/* Cloud 4 - Top accent blob */}
        <motion.div
          animate={{
            x: [0, -70, 90, -50, 0],
            y: [0, 80, -50, 40, 0],
            scale: [1, 0.9, 1.15, 1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-[-10%] right-[20%] w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-indigo-500/35 via-blue-500/25 to-cyan-400/15 blur-[80px]"
        />
        
        {/* Cloud 5 - Bottom right glow */}
        <motion.div
          animate={{
            x: [0, 60, -80, 40, 0],
            y: [0, -60, 50, -70, 0],
            scale: [1, 1.1, 0.9, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          }}
          className="absolute bottom-[-5%] right-[5%] w-[650px] h-[650px] rounded-full bg-gradient-to-tl from-cyan-500/30 via-teal-500/20 to-blue-500/15 blur-[90px]"
        />
        
        {/* Cloud 6 - Additional depth layer */}
        <motion.div
          animate={{
            x: [0, -90, 70, -40, 0],
            y: [0, 40, -60, 50, 0],
            scale: [1, 1.2, 0.85, 1.1, 1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute top-[40%] left-[30%] w-[550px] h-[550px] rounded-full bg-gradient-to-r from-primary/30 via-accent/25 to-purple-500/20 blur-[110px]"
        />
        
        {/* Soft vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-background/20" />
      </div>

      {/* Content */}
      <div className="container relative px-4 md:px-6 z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-8 leading-[1.2]"
              data-testid="hero-heading"
            >
              <span className="gradient-text">Trust</span> through transparency.{" "}
              <span className="gradient-text">Performance</span> through insight.
            </motion.h1>
            
            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              data-testid="hero-tagline"
            >
              Trust builds psychological safety. Safety builds engagement and wellbeing. 
              Engagement drives productivity. Together, they create sustainable performance with fewer risks.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Link href="/demo">
                <Button size="default" className="gap-2" data-testid="button-hero-demo">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/solutions">
                <Button variant="outline" size="default" data-testid="button-hero-learn">
                  Learn More
                </Button>
              </Link>
            </motion.div>
            
            {/* AI Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-sm text-muted-foreground/80 mt-6 max-w-xl mx-auto lg:mx-0"
              data-testid="hero-ai-tagline"
            >
              Don't be reactive with Psychological Safety. AI-native intelligence that synthesizes performance, sentiment, and team dynamics — delivering predictive insights and personalised interventions at scale.
            </motion.p>
          </motion.div>
          
          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            {/* Glass frame container */}
            <div className="relative">
              {/* Decorative glow behind image */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/20 to-purple-500/20 rounded-3xl blur-2xl" />
              
              {/* Main image with glass frame */}
              <div className="relative rounded-2xl overflow-hidden bg-white/10 dark:bg-slate-800/20 backdrop-blur-sm p-2 border border-white/20 dark:border-white/10">
                <img 
                  src={heroTeam} 
                  alt="Diverse professional team collaborating" 
                  className="w-full h-auto rounded-xl object-cover aspect-[4/3]"
                  data-testid="hero-image"
                />
                
                {/* Glass overlay on image */}
                <div className="absolute inset-2 rounded-xl bg-gradient-to-t from-primary/10 via-transparent to-transparent pointer-events-none" />
              </div>
              
              {/* Floating stat badge - hidden on mobile */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="hidden md:block absolute -bottom-4 -left-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-xl p-4 border border-white/30 dark:border-white/10 shadow-lg"
              >
                <div className="text-2xl font-bold text-primary" data-testid="text-hero-roi">19×</div>
                <div className="text-xs text-muted-foreground">ROI per engaged employee</div>
              </motion.div>
              
              {/* Floating trust indicator - hidden on mobile */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="hidden md:block absolute -top-4 -right-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-xl p-3 border border-white/30 dark:border-white/10 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-medium" data-testid="text-hero-trust">Trust Score Active</span>
                </div>
              </motion.div>
            </div>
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
          animate={{ y: [0, 10, 0] }}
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
