import posthog from "posthog-js";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { DashboardHeroGraphic } from "@/components/dashboard-hero-graphic";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const dashScale = useTransform(scrollYProgress, [0, 0.5], [0.88, 1]);

  return (
    <section ref={containerRef} className="relative min-h-[100vh] flex flex-col overflow-hidden" style={{ background: "#F4F5FA" }}>
      {/* Background mesh */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 10% 15%, rgba(108,71,255,0.07) 0%, transparent 65%), radial-gradient(ellipse 40% 40% at 90% 75%, rgba(0,184,173,0.06) 0%, transparent 65%), radial-gradient(ellipse 30% 30% at 65% 5%, rgba(229,62,90,0.04) 0%, transparent 55%)"
      }} />
      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]" style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px"
      }} />

      <div className="container relative px-4 md:px-6 z-10 flex-1 flex flex-col justify-center pt-28 md:pt-36 pb-12">
        <div className="grid lg:grid-cols-[1fr,auto] gap-10 lg:gap-14 items-start">

          {/* Left: Text */}
          <div className="flex flex-col">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-medium tracking-[0.1em] uppercase border" style={{
                fontFamily: "'DM Mono', monospace",
                color: "#00B8AD",
                borderColor: "rgba(0,184,173,0.3)",
              }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#00B8AD] animate-pulse" />
                Organisation Intelligence Platform
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl xl:text-[56px] font-extrabold tracking-[-0.03em] leading-[1.08] mb-6"
              style={{ color: "#1A1D2E" }}
              data-testid="hero-heading"
            >
              There is no clarity<br />
              without <span className="text-glimmer-purple">transparency.</span>
            </motion.h1>

            {/* Sequential words */}
            <div className="flex items-center gap-3 md:gap-5 mb-6">
              {[
                { word: "Signal.", delay: 0.8, color: "#00B8AD" },
                { word: "Action.", delay: 1.15, color: "#E8950A" },
                { word: "Trust.", delay: 1.5, color: "#6C47FF" },
              ].map((item) => (
                <motion.span
                  key={item.word}
                  initial={{ opacity: 0, y: 24, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.55, delay: item.delay, ease: [0.16, 1, 0.3, 1] }}
                  className="text-3xl md:text-4xl xl:text-[44px] font-extrabold tracking-[-0.03em] leading-none"
                  style={{ color: item.color }}
                >
                  {item.word}
                </motion.span>
              ))}
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
              style={{ color: "#5A607A" }}
              data-testid="hero-tagline"
            >
              Everperform turns anonymous noise into transparent, accountable action — surfacing what matters before it becomes a problem.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <Link href="/demo" onClick={() => posthog.capture('cta_clicked', { cta_name: 'create_demo', location: 'hero' })}>
                <Button
                  variant="default"
                  size="lg"
                  className="gap-2 rounded-full px-8 text-base"
                  data-testid="button-hero-create-demo"
                >
                  Create your demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Right: Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ scale: dashScale }}
            className="relative w-full lg:w-[580px] xl:w-[660px] lg:mt-[68px] origin-top self-start"
            data-testid="demo-preview"
          >
            <DashboardHeroGraphic />
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-violet-500/15 rounded-full blur-[60px]" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
