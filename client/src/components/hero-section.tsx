import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroBg from "@assets/download_1770234080059.jpeg";
import heroVideo from "@assets/Screen_Recording_2026-02-04_at_9.59.57_pm_1770253258203.mov";

const trustLogos = [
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

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const videoScale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1]);
  
  return (
    <section ref={containerRef} className="relative min-h-[100vh] flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        {/* Background image */}
        <img 
          src={heroBg} 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-slate-950/40" />
        
        {/* Subtle gradient enhancement */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/60" />
        
        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />
      </div>
      <div className="container relative px-4 md:px-6 z-10 py-16 md:py-24">
        <div className="max-w-5xl mx-auto text-left">
          {/* Eyebrow text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-white/10 text-white/90 backdrop-blur-sm border border-white/10">
              The AI-Powered Workforce Intelligence Platform
            </span>
          </motion.div>

          {/* Main headline - Bold and large */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 text-white leading-[1.05] text-left"
            data-testid="hero-heading"
          >
            <span className="bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent">
              Trust
            </span>{" "}
            through transparency.
            <br />
            <span className="bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent">
              Performance
            </span>{" "}
            <span className="text-white/60">
              through insight.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl leading-relaxed"
            data-testid="hero-tagline"
          >
            Trust builds psychological safety. Safety builds engagement and wellbeing. Engagement drives productivity. Together, they create sustainable performance with fewer risks.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-start mb-16"
          >
            <Link href="/demo">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-white/30 text-white backdrop-blur-sm"
                data-testid="button-hero-schedule"
              >
                <span className="line-through opacity-70">Schedule a demo</span>
              </Button>
            </Link>
            <Link href="/demo">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2"
                data-testid="button-hero-create-demo"
              >
                Create your demo
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>

          {/* Video/Product Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ scale: videoScale }}
            className="relative max-w-4xl mx-auto origin-top"
          >
            {/* Glass container for video */}
            <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
              {/* Video */}
              <video
                src={heroVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full aspect-video object-cover"
              />
            </div>
            
            {/* Floating glow under the preview */}
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-40 bg-primary/30 rounded-full blur-[80px]" />
          </motion.div>

          {/* Trust Logos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16"
          >
            <p className="text-sm text-white/60 font-medium mb-8 text-left">
              Trusted by over 500 forward-thinking organisations
            </p>
            
            {/* Logo Marquee */}
            <div className="relative overflow-hidden">
              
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
                {[...trustLogos, ...trustLogos].map((logo, index) => (
                  <div
                    key={`${logo.name}-${index}`}
                    className="flex items-center gap-3 flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity"
                  >
                    <div className="h-10 w-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center text-sm font-bold text-white/70 border border-white/10">
                      {logo.initial}
                    </div>
                    <span className="text-sm font-medium text-white/70 whitespace-nowrap">
                      {logo.name}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
