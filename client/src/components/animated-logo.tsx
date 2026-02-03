import { motion, AnimatePresence } from "framer-motion";
import { useLoading } from "@/hooks/use-loading";

interface AnimatedLogoProps {
  size?: number;
  showText?: boolean;
}

export function AnimatedLogo({ size = 32, showText = true }: AnimatedLogoProps) {
  const { isLoading, justCompleted } = useLoading();

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <motion.svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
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
        >
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
            <linearGradient id="logoGradientAnimated" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#C4B5FD" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle 
            cx="16" 
            cy="16" 
            r="12" 
            stroke={isLoading ? "url(#logoGradientAnimated)" : "url(#logoGradient)"} 
            strokeWidth="7" 
            fill="none"
            filter={isLoading ? "url(#glow)" : undefined}
          />
        </motion.svg>
        
        <AnimatePresence>
          {justCompleted && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0, scale: 1 }}
              animate={{ opacity: [0, 1, 0], scale: [1, 1.8, 2.2] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <svg 
                width={size} 
                height={size} 
                viewBox="0 0 32 32" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <defs>
                  <radialGradient id="flareGradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="16" cy="16" r="14" fill="url(#flareGradient)" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {showText && (
        <span className="text-xs font-normal tracking-[0.2em] text-violet-600 dark:text-violet-400 uppercase">
          Everperform
        </span>
      )}
    </div>
  );
}
