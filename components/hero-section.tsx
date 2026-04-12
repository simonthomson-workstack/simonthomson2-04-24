"use client";

import posthog from "posthog-js";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { DashboardHeroGraphic } from "@/components/dashboard-hero-graphic";
const macbookFrame = "/assets/Macbook_Pro_Max_14_with_transparent_background_1773610459899.png";

function useContainerScale(nativeWidth: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const sync = () => {
      const s = container.offsetWidth / nativeWidth;
      inner.style.transform = `scale(${s})`;
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(container);
    return () => observer.disconnect();
  }, [nativeWidth]);

  return { containerRef, innerRef };
}

function useRepeatingWords() {
  const [visible, setVisible] = useState(true);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCycle((c) => c + 1);
        setVisible(true);
      }, 800);
    }, 20000);
    return () => clearInterval(timer);
  }, []);

  return { visible, cycle };
}

export function HeroSection() {
  const { visible, cycle } = useRepeatingWords();
  const sectionRef = useRef<HTMLElement>(null);
  const { containerRef: screenRef, innerRef: screenInnerRef } = useContainerScale(1080);
  const { containerRef: mobileScreenRef, innerRef: mobileScreenInnerRef } = useContainerScale(500);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const laptopScale = useTransform(scrollYProgress, [0, 0.6], [0.85, 1.15]);

  return (
    <section ref={sectionRef} className="relative min-h-[100vh] flex flex-col overflow-x-clip overflow-y-visible" style={{ background: "#F4F5FA" }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 70% 60% at 5% 10%, rgba(108,71,255,0.14) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 95% 80%, rgba(0,184,173,0.12) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 60% 0%, rgba(229,62,90,0.08) 0%, transparent 50%), radial-gradient(ellipse 50% 50% at 50% 50%, rgba(108,71,255,0.05) 0%, transparent 70%)"
      }} />
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]" style={{
        backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.25) 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }} />
      <div className="relative z-10 flex-1 flex flex-col justify-center pt-20 md:pt-24 pb-12">
        <div className="relative container px-4 md:px-6">

          <div className="relative z-10 max-w-[680px] xl:max-w-[760px] px-2 py-2 md:px-8 md:py-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8 -mt-[10px] md:-mt-[50px]"
            >
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[12px] font-medium tracking-[0.1em] uppercase" style={{
                fontFamily: "'DM Mono', monospace",
                color: "#ffffff",
                background: "#0d9488",
              }}>
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                The Wellbeing-Led Performance Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[32px] md:text-[56px] lg:text-[64px] xl:text-[72px] font-black tracking-[-0.04em] leading-[1.06] mt-4 mb-4 pt-6 pb-6 md:mt-[28px] md:mb-[28px] md:pt-[40px] md:pb-[40px]"
              style={{ color: "#0f0d1a" }}
              data-testid="hero-heading"
            >
              Every signal is there.<br />
              You just need the <span className="text-glimmer-dark">instrument to read it.</span>
            </motion.h1>

            <div className="flex items-baseline gap-3 md:gap-6 mb-8 min-h-[40px] md:min-h-[64px]">
              <AnimatePresence mode="wait">
                {visible && (
                  <motion.div
                    key={`words-${cycle}`}
                    className="flex items-baseline gap-4 md:gap-6"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={{
                      hidden: {},
                      visible: { transition: { staggerChildren: 0.5 } },
                      exit: { transition: { staggerChildren: 0.08 } },
                    }}
                  >
                    {["Signal.", "Action.", "Trust."].map((word) => (
                      <motion.span
                        key={word}
                        variants={{
                          hidden: { opacity: 0, y: 20, scale: 0.9 },
                          visible: { opacity: 1, y: 0, scale: 1 },
                          exit: { opacity: 0, y: -12, scale: 0.95 },
                        }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[26px] md:text-[46px] xl:text-[54px] font-extrabold tracking-[-0.03em] leading-none"
                        style={{ color: "#6C47FF" }}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-[15px] md:text-[19px] max-w-[540px] mb-6 md:mb-9 leading-relaxed"
              style={{ color: "#5A607A" }}
              data-testid="hero-tagline"
            >
              Everperform connects the signals across performance, wellbeing, and compliance — giving leaders the clarity to act before problems surface.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-[40px]"
            >
              <Link href="/demo" onClick={() => posthog.capture('cta_clicked', { cta_name: 'create_demo', location: 'hero' })}>
                <div
                  className="inline-flex items-center gap-3 px-6 py-4 rounded-xl shadow-xl cursor-pointer transition-transform hover:-translate-y-0.5"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(108,71,255,0.15)",
                    boxShadow: "0 8px 32px rgba(108,71,255,0.12), 0 2px 8px rgba(0,0,0,0.06)",
                  }}
                  data-testid="button-hero-create-demo"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "#6C47FF" }}>
                    <ArrowRight className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-gray-900 leading-tight">See your own data</p>
                    <p className="text-[12px] text-gray-500">Create a personalised demo</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block absolute z-0
              bottom-[-10px] md:left-[700px] xl:left-[780px]"
            style={{ scale: laptopScale, width: "clamp(650px, 91vw, 1560px)", transformOrigin: "bottom left" }}
            data-testid="demo-preview"
          >
            <div className="relative w-full pl-[0px] pr-[0px] mr-[-78px] mt-[37px] mb-0 ml-[-160px]">
              <img
                src={macbookFrame}
                alt="MacBook Pro"
                className="relative z-0 w-full h-auto pointer-events-none select-none"
                draggable={false}
              />
              <div
                ref={screenRef}
                className="absolute z-10 overflow-hidden"
                style={{
                  top: "4.87%",
                  left: "15.58%",
                  width: "68.84%",
                  height: "80.44%",
                  borderRadius: "2% / 3.1%",
                  background: "#ffffff",
                }}
              >
                <div ref={screenInnerRef} style={{
                  width: 1080,
                  height: 756,
                  transformOrigin: "top left",
                }}>
                  <DashboardHeroGraphic />
                </div>
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    borderRadius: "inherit",
                    border: "2px solid rgba(128,128,128,0.10)",
                  }}
                />
              </div>
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-violet-500/10 rounded-full blur-[50px]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mt-10 w-full"
            data-testid="demo-preview-mobile"
          >
            <div className="relative w-full max-w-[500px] mx-auto">
              <img
                src={macbookFrame}
                alt="MacBook Pro"
                className="relative z-0 w-full h-auto pointer-events-none select-none"
                draggable={false}
              />
              <div
                ref={mobileScreenRef}
                className="absolute z-10 overflow-hidden"
                style={{
                  top: "4.87%",
                  left: "15.58%",
                  width: "68.84%",
                  height: "80.44%",
                  borderRadius: "2% / 3.1%",
                  background: "#ffffff",
                }}
              >
                <div ref={mobileScreenInnerRef} style={{
                  width: 500,
                  height: 600,
                  transformOrigin: "top left",
                }}>
                  <DashboardHeroGraphic mobile />
                </div>
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    borderRadius: "inherit",
                    border: "2px solid rgba(128,128,128,0.10)",
                  }}
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
