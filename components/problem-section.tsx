"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
const childImage = "/assets/Do_you_see_me_-_child_image_1776029072430.png";

function AnimatedNumber({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 1500;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}{displayValue}{suffix}
    </span>
  );
}

const problems = [
  "Engagement surveys that arrive too late to act on",
  "Managers flying blind without real-time people data",
  "Wellbeing, performance, and compliance measured in silos",
  "Burnout signals buried in disconnected systems",
  "Psychosocial risks invisible until they become incidents",
  "Turnover treated as inevitable instead of preventable",
  "Board reports that reflect the past, not the present",
];

const stats = [
  { value: 17, prefix: "$", suffix: "B", label: "Lost annually to absenteeism" },
  { value: 59, prefix: "$", suffix: "B", label: "Lost annually to presenteeism" },
  { value: 10.8, prefix: "", suffix: "%", label: "National turnover rate" },
  { value: 70, prefix: "", suffix: "%", label: "Quit their manager, not their job" },
];

export function ProblemSection() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden" data-testid="section-problem">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-destructive/[0.02] to-transparent" />

      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase mb-6 border border-destructive/20 text-destructive bg-destructive/5">
            The Problem
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            The hidden cost of{" "}
            <span className="text-destructive">disconnected data</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-4">
              <img
                src={childImage}
                alt="Do you see me - Every signal starts with a person"
                className="w-full h-auto object-cover"
                data-testid="img-do-you-see-me"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <p className="text-sm text-muted-foreground italic text-center" data-testid="text-image-caption">
              Every signal starts with a person. Do you see them?
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-2 lg:order-2"
          >
            <ul className="space-y-4 mb-10">
              {problems.map((problem, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                  data-testid={`problem-item-${i}`}
                >
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-destructive/60 shrink-0" />
                  <span className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    {problem}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="p-5 rounded-2xl text-center border border-border/50 bg-card/50"
                data-testid={`problem-stat-${index}`}
              >
                <div className="text-3xl md:text-4xl font-bold mb-1 text-destructive">
                  {Number.isInteger(stat.value) ? (
                    <AnimatedNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  ) : (
                    <span>{stat.prefix}{stat.value}{stat.suffix}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">
            Sources: PwC Australia 2024, Safe Work Australia, Gallup, McKinsey Global Institute
          </p>
        </motion.div>
      </div>
    </section>
  );
}
