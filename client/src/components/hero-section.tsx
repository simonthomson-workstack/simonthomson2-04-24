import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating Clouds Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/30">
        {/* Cloud 1 - Large, slow moving */}
        <motion.div
          animate={{
            x: [0, 100, 50, -50, 0],
            y: [0, -50, 20, -30, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[10%] left-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-primary/15 to-primary/5 blur-3xl"
        />
        
        {/* Cloud 2 - Medium, different rhythm */}
        <motion.div
          animate={{
            x: [0, -80, 30, 60, 0],
            y: [0, 40, -60, 20, 0],
            scale: [1, 0.9, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-[30%] right-[5%] w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-accent/15 to-accent/5 blur-3xl"
        />
        
        {/* Cloud 3 - Smaller accent cloud */}
        <motion.div
          animate={{
            x: [0, 60, -40, 80, 0],
            y: [0, -30, 50, -20, 0],
            scale: [1, 1.2, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
          className="absolute bottom-[20%] left-[20%] w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-primary/10 to-accent/10 blur-3xl"
        />
        
        {/* Cloud 4 - Top right accent */}
        <motion.div
          animate={{
            x: [0, -50, 70, -30, 0],
            y: [0, 60, -40, 30, 0],
            scale: [1, 0.95, 1.1, 1, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 8,
          }}
          className="absolute top-[5%] right-[25%] w-[350px] h-[350px] rounded-full bg-gradient-to-bl from-purple-500/10 to-transparent blur-3xl"
        />
        
        {/* Cloud 5 - Bottom floating */}
        <motion.div
          animate={{
            x: [0, 40, -60, 20, 0],
            y: [0, -40, 30, -50, 0],
            scale: [1, 1.05, 0.95, 1.1, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute bottom-[5%] right-[15%] w-[450px] h-[450px] rounded-full bg-gradient-to-tl from-cyan-500/8 to-blue-500/8 blur-3xl"
        />
        
        {/* Subtle overlay gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-background/30" />
      </div>

      {/* Content */}
      <div className="container relative px-4 md:px-6 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-6 tracking-wide"
            data-testid="hero-tagline"
          >
            AI-Powered Performance, Wellbeing & Compliance Intelligence
          </motion.p>
          
          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 leading-[1.1]"
            data-testid="hero-heading"
          >
            We create the best signals to improve{" "}
            <span className="gradient-text">organisational trust</span>
          </motion.h1>
          
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
          >
            <Link href="/demo">
              <Button size="lg" className="text-lg px-8 py-6 gap-2" data-testid="button-hero-demo">
                Get Started
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/solutions">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6" data-testid="button-hero-learn">
                Learn More
              </Button>
            </Link>
          </motion.div>
        </motion.div>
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
