"use client";

import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  direction?: "up" | "down";
  fadeIn?: boolean;
  scaleEffect?: boolean;
}

export function ParallaxSection({
  children,
  className = "",
  speed = 0.5,
  direction = "up",
  fadeIn = true,
  scaleEffect = false,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yRange = direction === "up" ? [100 * speed, -100 * speed] : [-100 * speed, 100 * speed];
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.95]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={{
          y,
          opacity: fadeIn ? opacity : 1,
          scale: scaleEffect ? scale : 1,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  zIndex?: number;
}

export function ParallaxLayer({
  children,
  className = "",
  speed = 0.3,
  zIndex = 0,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);

  return (
    <div ref={ref} className={`absolute inset-0 ${className}`} style={{ zIndex }}>
      <motion.div style={{ y }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  rotateAmount?: number;
  floatIntensity?: number;
}

export function FloatingElement({
  children,
  className = "",
  speed = 0.2,
  rotateAmount = 0,
  floatIntensity = 10,
}: FloatingElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [floatIntensity * speed * 100, -floatIntensity * speed * 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, rotateAmount]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  return (
    <div ref={ref} className={`${className}`}>
      <motion.div
        style={{
          y,
          rotate,
          opacity,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxBackgroundProps {
  className?: string;
}

export function ParallaxBackground({ className = "" }: ParallaxBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const blob3Y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const blob1Scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1]);
  const blob2Scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 1]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <motion.div
        className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        style={{ y: blob1Y, scale: blob1Scale }}
      />
      <motion.div
        className="absolute top-1/3 -right-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl"
        style={{ y: blob2Y, scale: blob2Scale }}
      />
      <motion.div
        className="absolute bottom-20 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
        style={{ y: blob3Y }}
      />
    </div>
  );
}

export function DepthContainer({ 
  children, 
  className = "" 
}: { 
  children: ReactNode; 
  className?: string;
}) {
  return (
    <div className={`relative ${className}`} style={{ perspective: "1000px" }}>
      {children}
    </div>
  );
}
