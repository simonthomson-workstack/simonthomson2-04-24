"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function NearMissSection() {
  return (
    <section
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "#080c14" }}
      data-testid="section-near-miss"
    >
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(108,71,255,0.06) 0%, transparent 70%)"
      }} />

      <div className="container px-4 md:px-6 relative">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl lg:text-5xl xl:text-[56px] font-bold mb-8 leading-tight text-white"
            data-testid="text-near-miss-heading"
          >
            For every resignation, there were a hundred signals{" "}
            <span className="text-slate-500">nobody read.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg md:text-xl text-slate-400 leading-relaxed mb-12 max-w-2xl mx-auto"
            data-testid="text-near-miss-body"
          >
            In elite sport, analytics transformed performance by reading signals invisible to the 
            naked eye. In workplace safety, the same principle applies — every serious incident 
            is preceded by hundreds of near-misses that went unrecorded.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex flex-col items-center mb-12"
            data-testid="stat-near-miss"
          >
            <div className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-2">
              <AnimatedCounter target={1000} />
            </div>
            <p className="text-sm md:text-base text-slate-500 font-medium tracking-wide uppercase">
              near-misses for every injury
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent mx-auto mb-8" />
            <p
              className="text-lg md:text-xl font-semibold text-teal-400"
              data-testid="text-near-miss-transition"
            >
              Everperform was built to change that.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
