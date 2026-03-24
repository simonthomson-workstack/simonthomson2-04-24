"use client";

import { motion } from "framer-motion";

const logos = [
  { name: "Future Advisory", initial: "FA" },
  { name: "TechCorp Australia", initial: "TC" },
  { name: "Quantum Industries", initial: "QI" },
  { name: "Northern Health", initial: "NH" },
  { name: "Pacific Finance", initial: "PF" },
  { name: "Horizon Group", initial: "HG" },
  { name: "Metro Systems", initial: "MS" },
  { name: "Coastal Energy", initial: "CE" },
  { name: "Alpine Ventures", initial: "AV" },
  { name: "Global Dynamics", initial: "GD" },
];

export function TrustLogos() {
  return (
    <section className="py-12 md:py-16 relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-background" />
      
      <div className="container relative px-4 md:px-6 mb-8">
        <p className="text-center text-sm text-muted-foreground font-medium">
          Trusted by over 500 forward-thinking organisations
        </p>
      </div>
      
      {/* Logo Marquee */}
      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />
        
        {/* Scrolling container */}
        <motion.div
          className="flex gap-12 md:gap-16"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {/* Double the logos for seamless loop */}
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex items-center gap-3 flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity"
            >
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center text-sm font-bold text-muted-foreground border border-border/50">
                {logo.initial}
              </div>
              <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                {logo.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
