"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)" }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 transition-default border border-white/10" style={{ background: "rgba(255,255,255,0.05)" }}>
            <Sparkles className="h-4 w-4 text-teal-400" />
            <span className="text-sm font-medium text-white/80">
              Ready to transform your workforce intelligence?
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white" data-testid="text-cta-heading">
            The signals are already there.{" "}
            <span className="text-slate-400">Let's start reading them.</span>
          </h2>

          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
            The most trusted technology to improve insights at work. Built for the 
            people managers who are ready to lead differently.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto gap-2"
              data-testid="button-cta-demo"
            >
              <Link href="/demo">
                <Calendar className="h-4 w-4" />
                Book a Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <p className="text-sm text-slate-500 mt-6">
            No credit card required. Free consultation with our team.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
