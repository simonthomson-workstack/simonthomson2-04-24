import { motion } from "framer-motion";

const logos = [
  { name: "Future Advisory", initial: "FA" },
  { name: "TechCorp Australia", initial: "TC" },
  { name: "Quantum Industries", initial: "QI" },
  { name: "Northern Health", initial: "NH" },
  { name: "Pacific Finance", initial: "PF" },
  { name: "Horizon Group", initial: "HG" },
  { name: "Metro Systems", initial: "MS" },
  { name: "Coastal Energy", initial: "CE" },
];

export function TrustLogos() {
  return (
    <section className="py-6 border-y bg-muted/20 overflow-hidden">
      <div className="container px-4 md:px-6">
        <p className="text-center text-xs text-muted-foreground mb-4">
          Trusted by forward-thinking organisations
        </p>
      </div>
      
      {/* Infinite Carousel */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        
        {/* Scrolling container */}
        <motion.div
          className="flex gap-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {/* Double the logos for seamless loop */}
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex items-center gap-2 text-muted-foreground/60 flex-shrink-0"
            >
              <div className="h-8 w-8 rounded-md bg-muted/80 flex items-center justify-center text-xs font-bold">
                {logo.initial}
              </div>
              <span className="text-xs font-medium whitespace-nowrap">{logo.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
