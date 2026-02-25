import posthog from "posthog-js";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { DashboardHeroGraphic } from "@/components/dashboard-hero-graphic";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dashRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const dashScale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1]);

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

      <div className="container relative px-4 md:px-6 z-10 flex-1 flex flex-col items-center pt-32 md:pt-40 pb-16">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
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
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-center max-w-2xl mb-5"
          style={{ fontSize: "clamp(28px, 4.5vw, 48px)", fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1D2E" }}
          data-testid="hero-heading"
        >
          There is no clarity<br />
          without <span style={{ color: "#6C47FF" }}>transparency.</span>
        </motion.h1>

        {/* Sequential words: Signal. Action. Trust. */}
        <div className="flex items-center gap-3 md:gap-4 mb-5">
          {[
            { word: "Signal.", delay: 0.6, color: "#00B8AD" },
            { word: "Action.", delay: 0.9, color: "#E8950A" },
            { word: "Trust.", delay: 1.2, color: "#6C47FF" },
          ].map((item) => (
            <motion.span
              key={item.word}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: item.delay, ease: "easeOut" }}
              style={{
                fontSize: "clamp(24px, 4vw, 44px)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: item.color,
              }}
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
          className="text-center max-w-xl mb-10 leading-relaxed"
          style={{ fontSize: 16, color: "#5A607A", lineHeight: 1.6 }}
          data-testid="hero-tagline"
        >
          Everperform turns anonymous noise into transparent, accountable action — surfacing what matters before it becomes a problem.
        </motion.p>

        {/* Dashboard */}
        <motion.div
          ref={dashRef}
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ scale: dashScale, width: "100%" }}
          className="origin-top"
          data-testid="demo-preview"
        >
          <DashboardHeroGraphic />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex justify-center mt-8"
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
    </section>
  );
}
