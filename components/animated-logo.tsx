"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useLoading } from "@/hooks/use-loading";
const logoIcon = "/assets/image_1770743595788.png";

interface AnimatedLogoProps {
  size?: number;
  showText?: boolean;
}

export function AnimatedLogo({ size = 32, showText = true }: AnimatedLogoProps) {
  const { isLoading, justCompleted } = useLoading();

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <motion.img
          src={logoIcon}
          alt="Everperform"
          style={{ height: size, width: size }}
          animate={isLoading ? { rotate: 360 } : { rotate: 0 }}
          transition={isLoading ? {
            rotate: {
              duration: 1.2,
              repeat: Infinity,
              ease: "linear"
            }
          } : {
            rotate: {
              duration: 0.3,
              ease: "easeOut"
            }
          }}
          className={isLoading ? "brightness-110" : ""}
        />

        <AnimatePresence>
          {justCompleted && (
            <motion.div
              className="absolute inset-0 pointer-events-none rounded-full"
              initial={{ opacity: 0, scale: 1 }}
              animate={{ opacity: [0, 0.5, 0], scale: [1, 1.8, 2.2] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ background: "radial-gradient(circle, rgba(108,99,255,0.6) 0%, rgba(56,49,250,0) 70%)" }}
            />
          )}
        </AnimatePresence>
      </div>

      {showText && (
        <span className="text-xs font-normal tracking-[0.2em] text-foreground uppercase">
          Everperform
        </span>
      )}
    </div>
  );
}
