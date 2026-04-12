"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function OriginStorySection() {
  return (
    <section
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)" }}
      data-testid="section-origin-story"
    >
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
        backgroundSize: "32px 32px"
      }} />

      <div className="container px-4 md:px-6 relative">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase mb-8 border border-white/10"
              style={{ color: "#94a3b8", background: "rgba(255,255,255,0.05)" }}
              data-testid="badge-origin-story"
            >
              Why We Built This
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-10 leading-tight text-white"
            data-testid="text-origin-heading"
          >
            The story of the signal{" "}
            <span className="text-slate-400">nobody was reading.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 mb-12"
          >
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed" data-testid="text-origin-p1">
              In every workplace, there are signals — subtle shifts in energy, engagement, and behaviour 
              that tell you something is changing. For decades, we built systems to protect people from 
              physical harm: hard hats, safety rails, incident reports. We got good at reading those signals 
              because the consequences were visible.
            </p>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed" data-testid="text-origin-p2">
              But psychological safety doesn't leave a mark you can see. The signals are quieter — a 
              disengaged team member, a rising absence pattern, a manager stretched too thin. The data 
              existed, scattered across systems nobody connected. The signals were there. We just didn't 
              have the instrument to read them.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative pl-8 md:pl-10 py-6 border-l-2 border-teal-500/50"
            data-testid="quote-origin"
          >
            <Quote className="absolute -left-3.5 top-6 h-7 w-7 text-teal-500/60 bg-slate-900 rounded-sm" />
            <blockquote className="text-xl md:text-2xl font-semibold text-white leading-snug mb-4 italic">
              "This is not a people problem. It is a measurement problem."
            </blockquote>
            <cite className="text-sm text-slate-400 not-italic font-medium">
              — Wade Keenan, Founder & CEO
            </cite>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10"
          >
            <a
              href="#"
              className="text-sm text-teal-400 hover:text-teal-300 transition-colors font-medium"
              data-testid="link-manifesto"
            >
              Read the full Manifesto →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
