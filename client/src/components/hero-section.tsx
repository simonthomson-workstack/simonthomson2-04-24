import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@assets/download_1770234080059.jpeg";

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
  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden">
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
        <div className="max-w-5xl mx-auto text-center">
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
            className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 text-white leading-[1.05]"
            data-testid="hero-heading"
          >
            The EP Score.
            <br />
            <span className="bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent">
              Complete visibility.
            </span>
            <br />
            <span className="text-white/60">
              One platform.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed"
            data-testid="hero-tagline"
          >
            Everperform unites performance, wellbeing, and compliance into a single AI-driven platform—giving you the complete picture of your workforce.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Link href="/demo">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2"
                data-testid="button-hero-demo"
              >
                View Demo
              </Button>
            </Link>
            <Link href="/demo">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-white/30 text-white backdrop-blur-sm"
                data-testid="button-hero-trial"
              >
                Start Free Trial
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>

          {/* Video/Product Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative max-w-4xl mx-auto"
          >
            {/* Glass container for product preview */}
            <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
              {/* Gradient overlay for preview */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10" />
              
              {/* Product preview placeholder - dark theme dashboard mockup */}
              <div className="aspect-video bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 md:p-10">
                {/* Dashboard header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="text-xs text-white/40 font-mono">everperform.app/dashboard</div>
                </div>
                
                {/* Dashboard content grid */}
                <div className="grid grid-cols-12 gap-4">
                  {/* Sidebar */}
                  <div className="col-span-2 space-y-3 hidden md:block">
                    <div className="h-8 bg-white/5 rounded-lg" />
                    <div className="h-6 bg-white/5 rounded-lg w-3/4" />
                    <div className="h-6 bg-primary/20 rounded-lg" />
                    <div className="h-6 bg-white/5 rounded-lg w-2/3" />
                    <div className="h-6 bg-white/5 rounded-lg w-4/5" />
                  </div>
                  
                  {/* Main content */}
                  <div className="col-span-12 md:col-span-10 space-y-4">
                    {/* EP Score card */}
                    <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl p-6 border border-white/10">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="text-sm text-white/60 mb-1">Organization EP Score</div>
                          <div className="text-4xl md:text-5xl font-bold text-white">87</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-green-400 mb-1">+3.2 this month</div>
                          <div className="text-xs text-white/50">Top 15% of industry</div>
                        </div>
                      </div>
                      {/* Progress bars */}
                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <div>
                          <div className="text-xs text-white/50 mb-2">Performance</div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: "85%" }}
                              transition={{ duration: 1.5, delay: 1 }}
                              className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full" 
                            />
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-white/50 mb-2">Wellbeing</div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: "78%" }}
                              transition={{ duration: 1.5, delay: 1.2 }}
                              className="h-full bg-gradient-to-r from-primary to-violet-500 rounded-full" 
                            />
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-white/50 mb-2">Compliance</div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: "92%" }}
                              transition={{ duration: 1.5, delay: 1.4 }}
                              className="h-full bg-gradient-to-r from-accent to-amber-500 rounded-full" 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Stats row */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                        <div className="text-xs text-white/50 mb-1">Active Employees</div>
                        <div className="text-2xl font-semibold text-white">2,847</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                        <div className="text-xs text-white/50 mb-1">Engagement Rate</div>
                        <div className="text-2xl font-semibold text-green-400">94.2%</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                        <div className="text-xs text-white/50 mb-1">Risk Alerts</div>
                        <div className="text-2xl font-semibold text-amber-400">3</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Play button overlay */}
              <button 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110 group"
                data-testid="button-play-demo"
              >
                <Play className="h-8 w-8 text-white ml-1 group-hover:scale-110 transition-transform" />
              </button>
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
            <p className="text-center text-sm text-white/60 font-medium mb-8">
              Trusted by over 500 forward-thinking organisations
            </p>
            
            {/* Logo Marquee */}
            <div className="relative">
              {/* Gradient fade edges */}
              <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-950/80 to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-950/80 to-transparent z-10 pointer-events-none" />
              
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
