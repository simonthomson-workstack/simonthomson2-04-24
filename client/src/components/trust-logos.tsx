import { motion } from "framer-motion";

const logos = [
  { name: "Future Advisory", initial: "FA" },
  { name: "TechCorp Australia", initial: "TC" },
  { name: "Quantum Industries", initial: "QI" },
  { name: "Northern Health", initial: "NH" },
  { name: "Pacific Finance", initial: "PF" },
  { name: "Horizon Group", initial: "HG" },
];

export function TrustLogos() {
  return (
    <section className="py-12 md:py-16 border-y bg-muted/30">
      <div className="container px-4 md:px-6">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Trusted by forward-thinking organisations across Australia
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-muted-foreground/60 hover:text-muted-foreground transition-colors"
            >
              <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center text-sm font-bold">
                {logo.initial}
              </div>
              <span className="text-sm font-medium hidden sm:block">{logo.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
