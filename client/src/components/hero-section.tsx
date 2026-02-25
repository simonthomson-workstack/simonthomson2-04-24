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
      {/* Background mesh — stronger gradients */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 70% 60% at 5% 10%, rgba(108,71,255,0.14) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 95% 80%, rgba(0,184,173,0.12) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 60% 0%, rgba(229,62,90,0.08) 0%, transparent 50%), radial-gradient(ellipse 50% 50% at 50% 50%, rgba(108,71,255,0.05) 0%, transparent 70%)"
      }} />
      {/* Stipple dot grid — more prominent */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]" style={{
        backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.25) 1px, transparent 1px)",
        backgroundSize: "24px 24px"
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

            {/* Heading — dominant */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[52px] md:text-[64px] xl:text-[76px] font-black tracking-[-0.04em] leading-[1.02] mb-7"
              style={{ color: "#0f0d1a" }}
              data-testid="hero-heading"
            >
              There is no clarity<br />
              without{" "}
              <span className="text-glimmer-dark">transparency.</span>
            </motion.h1>

            {/* Sequential words — phased reveal, 0.5s apart */}
            <div className="flex items-baseline gap-4 md:gap-6 mb-7">
              {[
                { word: "Signal.", delay: 0.9, color: "#00B8AD" },
                { word: "Action.", delay: 1.4, color: "#E8950A" },
                { word: "Trust.", delay: 1.9, color: "#6C47FF" },
              ].map((item) => (
                <motion.span
                  key={item.word}
                  initial={{ opacity: 0, y: 28, scale: 0.88 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.55, delay: item.delay, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[40px] md:text-[52px] xl:text-[58px] font-black tracking-[-0.03em] leading-none"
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
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl max-w-lg mb-0 leading-relaxed"
              style={{ color: "#5A607A" }}
              data-testid="hero-tagline"
            >
              Everperform turns anonymous noise into transparent, accountable action — surfacing what matters before it becomes a problem.
            </motion.p>
          </div>

          {/* Right: Dashboard with inset CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ scale: dashScale }}
            className="relative w-full lg:w-[520px] xl:w-[600px] lg:mt-[48px] origin-top self-start"
            data-testid="demo-preview"
          >
            <DashboardHeroGraphic />
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-violet-500/15 rounded-full blur-[60px]" />

            {/* Inset CTA — bottom-left overlay */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="absolute bottom-8 left-4 z-20"
            >
              <Link href="/demo" onClick={() => posthog.capture('cta_clicked', { cta_name: 'create_demo', location: 'hero' })}>
                <div
                  className="flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-xl cursor-pointer transition-transform hover:-translate-y-0.5"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(108,71,255,0.15)",
                    boxShadow: "0 8px 32px rgba(108,71,255,0.12), 0 2px 8px rgba(0,0,0,0.06)",
                  }}
                  data-testid="button-hero-create-demo"
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#6C47FF" }}>
                    <ArrowRight className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-gray-900 leading-tight">See your own data</p>
                    <p className="text-[11px] text-gray-500">Create a personalised demo</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
