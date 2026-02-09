import posthog from 'posthog-js';
import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import { Link } from "wouter";

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10" />
      <motion.div
        animate={{
          x: [0, 50, 80, 50, 0, -50, -80, -50, 0],
          y: [0, -30, 0, 30, 50, 30, 0, -30, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -60, -100, -60, 0, 60, 100, 60, 0],
          y: [0, 40, 0, -40, -60, -40, 0, 40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
      />

      <motion.div className="container relative px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 transition-default">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">
              Ready to transform your workforce intelligence?
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Start building a culture of{" "}
            <span className="gradient-text">trust and performance</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join forward-thinking organisations using Everperform to unite
            performance, wellbeing, and compliance into one intelligent
            platform. Book a demo and see the EP Score in action.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/demo" onClick={() => posthog.capture('cta_clicked', { cta_name: 'book_demo', location: 'cta_section' })}>
              <Button
                size="lg"
                className="w-full sm:w-auto gap-2"
                data-testid="button-cta-demo"
              >
                <Calendar className="h-4 w-4" />
                Book a Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <p className="text-sm text-muted-foreground mt-6">
            No credit card required. Free consultation with our team.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
