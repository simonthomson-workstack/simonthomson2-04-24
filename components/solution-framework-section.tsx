"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Building2, Users, User, ChevronUp, Activity, Brain, ShieldCheck, TrendingUp, Gauge, Lightbulb } from "lucide-react";

const pillars = [
  {
    primary: "Adaptability",
    secondary: "Wellbeing",
    icon: Activity,
    desc: "Energy, workload balance, psychological safety, and life demands — surfacing risks before they become problems.",
    color: "#1DB4A2",
  },
  {
    primary: "Utilisation",
    secondary: "Performance",
    icon: TrendingUp,
    desc: "Productivity signals, output quality, and engagement patterns — tracked continuously, not just at review time.",
    color: "#6C47FF",
  },
  {
    primary: "Productivity",
    secondary: "Compliance",
    icon: ShieldCheck,
    desc: "Psychosocial hazard monitoring, WHS obligations, and regulatory readiness — always on, always current.",
    color: "#E8734A",
  },
];

const differentiators = [
  {
    icon: Gauge,
    title: "Real-time",
    desc: "The EP Score updates continuously as new signals flow in — not once a quarter when it's too late to act.",
    color: "#6C47FF",
  },
  {
    icon: Brain,
    title: "Predictive",
    desc: "AI identifies declining trends and emerging risks weeks before they show up in traditional metrics.",
    color: "#1DB4A2",
  },
  {
    icon: Lightbulb,
    title: "Actionable",
    desc: "Every score comes with specific, contextual recommendations — not just a number on a dashboard.",
    color: "#E8734A",
  },
];

export function SolutionFrameworkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 relative overflow-hidden" data-testid="section-solution-framework">
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase mb-6 border border-primary/20 text-primary bg-primary/5"
            data-testid="badge-formula"
          >
            The Formula
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 max-w-3xl mx-auto leading-tight">
            Three pillars.{" "}
            <span className="text-muted-foreground">One unified platform.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everperform brings together the three essential dimensions of workforce intelligence 
            into a single, cohesive system — the EP Score.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-14"
          data-testid="diagram-venn-pillars"
        >
          <div className="relative w-full max-w-[420px] aspect-square">
            <svg viewBox="0 0 500 470" className="w-full h-full">
              <defs>
                <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="circleGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <motion.circle
                cx={250} cy={150} r={135}
                fill="hsl(var(--primary))"
                initial={{ fillOpacity: 0, scale: 0.5 }}
                whileInView={{ fillOpacity: 0.7, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                style={{ transformOrigin: "250px 150px" }}
                data-testid="circle-pillar-performance"
              />
              <motion.text x={250} y={142} textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "22px", pointerEvents: "none" }}>
                Adaptability
              </motion.text>
              <motion.text x={250} y={166} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.8)" style={{ fontSize: "13px", pointerEvents: "none" }}>
                Wellbeing
              </motion.text>

              <motion.circle
                cx={150} cy={310} r={135}
                fill="hsl(var(--primary))"
                initial={{ fillOpacity: 0, scale: 0.5 }}
                whileInView={{ fillOpacity: 0.7, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{ transformOrigin: "150px 310px" }}
                data-testid="circle-pillar-wellbeing"
              />
              <motion.text x={150} y={302} textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "22px", pointerEvents: "none" }}>
                Utilisation
              </motion.text>
              <motion.text x={150} y={326} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.8)" style={{ fontSize: "13px", pointerEvents: "none" }}>
                Performance
              </motion.text>

              <motion.circle
                cx={350} cy={310} r={135}
                fill="hsl(var(--primary))"
                initial={{ fillOpacity: 0, scale: 0.5 }}
                whileInView={{ fillOpacity: 0.7, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                style={{ transformOrigin: "350px 310px" }}
                data-testid="circle-pillar-compliance"
              />
              <motion.text x={350} y={302} textAnchor="middle" dominantBaseline="middle" fill="white" fontWeight="bold" style={{ fontSize: "22px", pointerEvents: "none" }}>
                Productivity
              </motion.text>
              <motion.text x={350} y={326} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.8)" style={{ fontSize: "13px", pointerEvents: "none" }}>
                Compliance
              </motion.text>

              <motion.circle
                cx={250} cy={257} r={22}
                fill="none"
                stroke="white"
                strokeWidth={8}
                filter="url(#softGlow)"
                animate={{ scale: [1, 1.1, 1], opacity: [1, 0.8, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "250px 257px" }}
                data-testid="circle-center-ring"
              />
            </svg>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.primary}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl p-6 border border-gray-100 bg-white/80 dark:bg-card"
                style={{ borderTop: `3px solid ${pillar.color}` }}
                data-testid={`pillar-${pillar.primary.toLowerCase()}`}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: `${pillar.color}10` }}>
                  <Icon className="h-5 w-5" style={{ color: pillar.color }} />
                </div>
                <h3 className="text-[18px] font-bold mb-1">{pillar.primary}</h3>
                <p className="text-[13px] text-muted-foreground mb-2 font-medium">{pillar.secondary}</p>
                <p className="text-[14px] text-muted-foreground leading-relaxed">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative order-1"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              How the EP Score works
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Individual scores roll up into team averages. Team averages roll up into your
              organisation score. At every level, you see performance, wellbeing, and compliance
              together — and the trends that matter.
            </p>
            <Card className="p-6 md:p-8 shadow-soft" data-testid="card-ep-score-hierarchy">
              <div className="flex flex-col items-center gap-0">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.4 }}
                  viewport={{ once: true }}
                  className="w-full"
                >
                  <div className="p-5 rounded-xl border border-primary/20" style={{ background: "linear-gradient(135deg, rgba(108,71,255,0.06), rgba(29,180,162,0.06))" }}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(108,71,255,0.12)" }}>
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-[15px]">Organisation</p>
                          <p className="text-xs text-muted-foreground">Aggregate EP Score</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.5 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 1.6, type: "spring", stiffness: 200 }}
                          viewport={{ once: true }}
                          className="text-3xl font-black gradient-text"
                        >
                          87
                        </motion.div>
                        <p className="text-xs font-medium text-primary">+3.2% MoM</p>
                      </div>
                    </div>
                    <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "87%" }}
                        transition={{ duration: 0.8, delay: 1.6 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      />
                    </div>
                    <div className="flex justify-between mt-2">
                      <div className="flex gap-3">
                        {[
                          { label: "Performance", val: "89", color: "#6C47FF" },
                          { label: "Wellbeing", val: "84", color: "#1DB4A2" },
                          { label: "Compliance", val: "91", color: "#E8734A" },
                        ].map((p) => (
                          <div key={p.label} className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                            <span className="text-[11px] text-muted-foreground">{p.label} <strong className="text-foreground">{p.val}</strong></span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  transition={{ duration: 0.3, delay: 1.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center py-1"
                  style={{ transformOrigin: "bottom" }}
                >
                  <ChevronUp className="h-4 w-4 text-primary/50" />
                  <div className="w-px h-4 bg-gradient-to-t from-muted-foreground/20 to-primary/40" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="w-full"
                >
                  <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 ml-1">Teams</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: "Engineering", score: 82, change: "-1.5%", declining: true, color: "#5B8DEF", barDelay: 0.7 },
                      { name: "Sales", score: 91, change: "+4.2%", declining: false, color: "#10B981", barDelay: 0.8 },
                      { name: "Product", score: 88, change: "+2.1%", declining: false, color: "#8B5CF6", barDelay: 0.9 },
                      { name: "Operations", score: 85, change: "+1.8%", declining: false, color: "#E8734A", barDelay: 1.0 },
                    ].map((team) => (
                      <div key={team.name} className="p-3.5 rounded-xl border bg-card" data-testid={`card-team-${team.name.toLowerCase()}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="h-4 w-4" style={{ color: team.color }} />
                          <span className="text-sm font-semibold">{team.name}</span>
                        </div>
                        <div className="flex items-baseline gap-2 mb-2">
                          <span className="text-2xl font-bold">{team.score}</span>
                          <span className={`text-xs font-medium ${team.declining ? "text-destructive" : "text-primary"}`}>{team.change}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${team.score}%` }}
                            transition={{ duration: 0.8, delay: team.barDelay }}
                            viewport={{ once: true }}
                            className="h-full rounded-full"
                            style={{ background: team.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center py-1"
                  style={{ transformOrigin: "bottom" }}
                >
                  <ChevronUp className="h-4 w-4 text-muted-foreground/50" />
                  <div className="w-px h-4 bg-gradient-to-t from-muted-foreground/10 to-muted-foreground/30" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="w-full"
                >
                  <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 ml-1">Individuals</p>
                  <div className="p-4 rounded-xl bg-muted/50 border">
                    <div className="flex items-center justify-center gap-4 md:gap-6 mb-2">
                      {[
                        { score: 74, risk: true },
                        { score: 92, risk: false },
                        { score: 88, risk: false },
                        { score: 81, risk: false },
                        { score: 95, risk: false },
                      ].map((person, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.5 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.15 + i * 0.08 }}
                          viewport={{ once: true }}
                          className="flex flex-col items-center gap-1.5"
                        >
                          <div className={`h-9 w-9 rounded-full flex items-center justify-center ${person.risk ? "bg-destructive/10 ring-2 ring-destructive/30" : "bg-muted"}`}>
                            <User className={`h-4 w-4 ${person.risk ? "text-destructive" : "text-muted-foreground"}`} />
                          </div>
                          <span className={`text-xs font-semibold ${person.risk ? "text-destructive" : "text-muted-foreground"}`}>{person.score}</span>
                        </motion.div>
                      ))}
                    </div>
                    <p className="text-[11px] text-muted-foreground text-center mt-1">
                      Individual scores roll up into team averages · <span className="text-destructive font-medium">At-risk individuals are flagged</span>
                    </p>
                  </div>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-2"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-6">
              What makes the EP Score different
            </h3>
            <div className="space-y-5">
              {differentiators.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex gap-4"
                    data-testid={`differentiator-${feature.title.toLowerCase()}`}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${feature.color}10` }}>
                      <Icon className="h-5 w-5" style={{ color: feature.color }} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 text-[15px]">{feature.title}</h4>
                      <p className="text-[14px] text-muted-foreground leading-relaxed">{feature.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
