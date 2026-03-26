"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  AlertTriangle,
  FileCheck,
  MessageSquare,
  Shield,
  Users,
  CheckCircle2,
  Award,
  BadgeCheck,
  ShieldCheck,
  Scale,
} from "lucide-react";
import type { IndustryContent } from "@/data/industry-content";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function AnimatedCounter({ value, className }: { value: string; className?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      className={className}
    >
      {value}
    </motion.span>
  );
}

function DataVisualisationBg({ color }: { color: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute w-full h-full opacity-[0.04]" viewBox="0 0 800 600">
        {Array.from({ length: 40 }).map((_, i) => (
          <circle
            key={i}
            cx={100 + (i % 8) * 90 + Math.sin(i * 0.7) * 30}
            cy={80 + Math.floor(i / 8) * 110 + Math.cos(i * 0.5) * 40}
            r={3 + Math.sin(i) * 2}
            fill={color}
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`l-${i}`}
            x1={100 + (i % 4) * 200}
            y1={100 + Math.floor(i / 4) * 180}
            x2={200 + (i % 4) * 200 + Math.sin(i) * 50}
            y2={180 + Math.floor(i / 4) * 180 + Math.cos(i) * 30}
            stroke={color}
            strokeWidth="0.5"
            strokeDasharray="4 4"
          />
        ))}
      </svg>
      <motion.div
        animate={{ x: [0, 30, 0, -30, 0], y: [0, -20, 0, 20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full blur-[120px]"
        style={{ background: `${color}15` }}
      />
      <motion.div
        animate={{ x: [0, -40, 0, 40, 0], y: [0, 30, 0, -30, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full blur-[100px]"
        style={{ background: `${color}10` }}
      />
    </div>
  );
}

export default function IndustryPageTemplate({ content }: { content: IndustryContent }) {
  const [activePillar, setActivePillar] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const HeroIcon = content.heroIcon;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 pt-16">
        <section
          ref={heroRef}
          className="relative overflow-hidden py-24 md:py-32"
          style={{ background: content.heroGradientCss || `linear-gradient(to bottom right, ${content.accentColor}, ${content.accentColorLight || content.accentColor}, ${content.accentColor})` }}
        >
          <DataVisualisationBg color={content.accentColor} />
          <motion.div style={{ opacity: heroOpacity, y: heroY }} className="container relative px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-center lg:text-left"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
                >
                  <HeroIcon className="h-4 w-4 text-white/70" />
                  <span className="text-sm font-medium text-white/70 tracking-wide uppercase">{content.name} Industry</span>
                </motion.div>

                <h1
                  className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.08] tracking-tight"
                  data-testid="text-hero-headline"
                >
                  {content.slug === "health"
                    ? content.heroHeadline.split(/(your)/i).map((part, i) =>
                        part.toLowerCase() === "your" ? (
                          <span key={i} className="text-shimmer-white">{part}</span>
                        ) : (
                          <span key={i}>{part}</span>
                        )
                      )
                    : content.heroHeadline}
                </h1>

                <p className="text-lg md:text-xl text-gray-300 mb-3 leading-relaxed max-w-2xl lg:max-w-none">
                  {content.heroSubheadline}
                </p>

                <p
                  className="text-base md:text-lg font-medium italic mb-10 text-transparent bg-clip-text bg-gradient-to-r"
                  style={{
                    backgroundImage: `linear-gradient(to right, ${content.accentColorLight}, ${content.accentColor === "#1B2A4A" ? "#8144EC" : content.accentColor})`,
                  }}
                >
                  {content.heroTagline}
                </p>

                <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4">
                  <Button asChild size="lg" className="rounded-full px-8 text-base font-semibold gap-2" data-testid="button-hero-demo">
                    <Link href="/demo">
                      <Calendar className="h-4 w-4" /> Book a Demo
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 text-base font-semibold border-white/20 text-white hover:bg-white/10 gap-2"
                    data-testid="button-hero-product"
                  >
                    <Link href="/product">
                      See How It Works <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>

              {content.heroImage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="hidden lg:flex items-center justify-center"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl max-h-[420px]" style={{ aspectRatio: content.heroImageAspect || "4/3" }}>
                    <img
                      src={content.heroImage}
                      alt={`${content.name} industry`}
                      className="w-full h-full object-cover"
                      data-testid="img-hero-industry"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </section>

        <section className="py-20 md:py-28 bg-background">
          <div className="container px-4 md:px-6 max-w-5xl">
            <motion.div {...fadeInUp} className="text-center mb-14">
              <Badge variant="secondary" className="mb-4 text-xs tracking-wider" data-testid="badge-problem">
                THE CHALLENGE
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6" data-testid="text-problem-title">
                {content.problemTitle}
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                {content.problemNarrative}
              </p>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {content.problemStats.map((stat, i) => (
                <motion.div key={stat.label} variants={staggerItem}>
                  <Card className="p-6 text-center h-full hover:shadow-lg transition-shadow border-t-2" style={{ borderTopColor: content.accentColorLight }} data-testid={`card-stat-${i}`}>
                    <AnimatedCounter value={stat.value} className="text-3xl md:text-4xl font-black gradient-text block mb-2" />
                    <p className="text-sm font-semibold mb-1">{stat.label}</p>
                    {stat.source && <p className="text-xs text-muted-foreground">{stat.source}</p>}
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container px-4 md:px-6 max-w-5xl">
            <motion.div {...fadeInUp} className="text-center mb-14">
              <Badge variant="secondary" className="mb-4 text-xs tracking-wider" data-testid="badge-pillars">
                HOW EVERPERFORM HELPS
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Three pillars. One unified platform.
              </h2>
              <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
                Compliance, wellbeing, and performance — integrated into a single intelligence layer built for {content.name.toLowerCase()} leaders.
              </p>
            </motion.div>

            <div className="flex flex-col lg:flex-row gap-8 items-stretch">
              <div className="flex lg:flex-col gap-3 lg:w-[240px] shrink-0 justify-between">
                {content.pillars.map((pillar, i) => {
                  const PillarIcon = pillar.icon;
                  return (
                    <button
                      key={pillar.title}
                      onClick={() => setActivePillar(i)}
                      className={`flex items-center gap-3 px-5 py-4 rounded-xl text-left transition-all w-full flex-1 ${
                        activePillar === i
                          ? "bg-card shadow-lg border border-border"
                          : "bg-transparent hover:bg-card/50"
                      }`}
                      data-testid={`button-pillar-${i}`}
                    >
                      <PillarIcon
                        className="h-5 w-5 shrink-0"
                        style={{ color: activePillar === i ? content.accentColorLight : undefined }}
                      />
                      <div>
                        <p className={`text-sm font-bold ${activePillar === i ? "" : "text-muted-foreground"}`}>
                          {pillar.title}
                        </p>
                        <p className="text-xs text-muted-foreground hidden lg:block">{pillar.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={activePillar}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className="flex-1 min-w-0 flex"
              >
                <Card className="p-8 md:p-10 flex-1" data-testid={`card-pillar-detail-${activePillar}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: `${content.accentColorLight}15` }}
                    >
                      {(() => {
                        const Icon = content.pillars[activePillar].icon;
                        return <Icon className="h-5 w-5" style={{ color: content.accentColorLight }} />;
                      })()}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{content.pillars[activePillar].title}</h3>
                      <p className="text-sm text-muted-foreground">{content.pillars[activePillar].subtitle}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-base leading-relaxed mb-6">
                    {content.pillars[activePillar].description}
                  </p>
                  <div className="flex flex-col gap-3">
                    {content.pillars[activePillar].capabilities.map((cap) => (
                      <div key={cap} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" style={{ color: content.accentColorLight }} />
                        <span className="text-sm leading-relaxed">{cap}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-background">
          <div className="container px-4 md:px-6 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div {...fadeInUp}>
                <Badge variant="secondary" className="mb-4 text-xs tracking-wider" data-testid="badge-manager">
                  MANAGER ENABLEMENT
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                  {content.managerTitle}
                </h2>
                <p className="text-lg text-muted-foreground italic mb-6">
                  {content.managerSubtitle}
                </p>
                <p className="text-muted-foreground text-base leading-relaxed mb-8">
                  {content.managerNarrative}
                </p>
              </motion.div>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col gap-4"
              >
                {content.managerPoints.map((point, i) => (
                  <motion.div key={i} variants={staggerItem}>
                    <Card className="p-5 flex items-start gap-4 hover:shadow-md transition-shadow" data-testid={`card-manager-${i}`}>
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: `${content.accentColorLight}15` }}
                      >
                        <MessageSquare className="h-4 w-4" style={{ color: content.accentColorLight }} />
                      </div>
                      <p className="text-sm leading-relaxed">{point}</p>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section className={`py-20 md:py-28 bg-gradient-to-br ${content.accentGradient}`}>
          <div className="container px-4 md:px-6 max-w-5xl">
            <motion.div {...fadeInUp} className="text-center mb-14">
              <Badge variant="secondary" className="mb-4 text-xs tracking-wider bg-white/10 text-white border-white/20" data-testid="badge-compliance">
                SYSTEM OF RECORD
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
                {content.complianceTitle}
              </h2>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                {content.complianceNarrative}
              </p>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto"
            >
              {content.compliancePoints.map((point, i) => (
                <motion.div key={i} variants={staggerItem} className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-white/70 shrink-0 mt-0.5" />
                  <p className="text-gray-200 text-sm leading-relaxed">{point}</p>
                </motion.div>
              ))}
            </motion.div>

            {content.hazards.length > 0 && (
              <motion.div {...fadeInUp} className="mt-14 text-center">
                <p className="text-xs font-semibold tracking-wider uppercase text-white/50 mb-4">Key psychosocial hazards in {content.name.toLowerCase()}</p>
                <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
                  {content.hazards.map((hazard) => (
                    <span key={hazard} className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-white/80 border border-white/10">
                      {hazard}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </section>

        <section className="py-20 md:py-28 bg-background">
          <div className="container px-4 md:px-6 max-w-5xl">
            <motion.div {...fadeInUp} className="text-center mb-14">
              <Badge variant="secondary" className="mb-4 text-xs tracking-wider" data-testid="badge-roi">
                ROI & COST OF INACTION
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                {content.roiTitle}
              </h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-10 items-stretch">
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col"
              >
                <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" /> Cost of Inaction
                </h3>
                <div className="flex flex-col gap-4 flex-1">
                  {content.costOfInaction.map((cost, i) => (
                    <motion.div key={cost.label} variants={staggerItem} className="flex-1 flex">
                      <Card className="p-5 border-l-4 border-l-destructive/50 hover:shadow-md transition-shadow w-full flex flex-col justify-center" data-testid={`card-cost-${i}`}>
                        <div className="flex items-baseline justify-between mb-1">
                          <span className="text-xs font-bold tracking-wider uppercase text-muted-foreground">{cost.label}</span>
                          <span className="text-xl font-black gradient-text">{cost.value}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{cost.detail}</p>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col"
              >
                <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5" style={{ color: content.accentColorLight }} /> Everperform ROI
                </h3>
                <div className="flex flex-col gap-4 flex-1">
                  {content.roiPoints.map((point, i) => (
                    <motion.div key={i} variants={staggerItem} className="flex-1 flex">
                      <Card className="p-5 border-l-4 hover:shadow-md transition-shadow w-full flex flex-col justify-center" style={{ borderLeftColor: `${content.accentColorLight}80` }} data-testid={`card-roi-${i}`}>
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" style={{ color: content.accentColorLight }} />
                          <p className="text-sm leading-relaxed">{point}</p>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-muted/30 relative overflow-hidden">
          <div className="container px-4 md:px-6 max-w-5xl relative">
            <motion.div {...fadeInUp} className="text-center mb-14">
              <Badge variant="secondary" className="mb-4 text-xs tracking-wider" data-testid="badge-proof">
                CREDIBILITY & COMPLIANCE
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Built on evidence. Aligned with regulation.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-14"
            >
              <div
                className="relative rounded-2xl p-8 md:p-10 overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${content.accentColor}12, ${content.accentColorLight}08)` }}
              >
                <div
                  className="absolute inset-0 opacity-[0.03]"
                  style={{
                    backgroundImage: `radial-gradient(circle at 25% 25%, ${content.accentColorLight} 1px, transparent 1px), radial-gradient(circle at 75% 75%, ${content.accentColor} 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                  }}
                />
                <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                  {[
                    { icon: ShieldCheck, label: "ISO 45003 Aligned", desc: "Psychosocial safety" },
                    { icon: Scale, label: "WHS Compliant", desc: "All AU jurisdictions" },
                    { icon: Award, label: "Evidence-Based", desc: "Peer-reviewed research" },
                    { icon: BadgeCheck, label: "Data Sovereign", desc: "Australian hosted" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="flex flex-col items-center text-center gap-3"
                    >
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center shadow-sm"
                        style={{ background: `linear-gradient(135deg, ${content.accentColorLight}20, ${content.accentColor}15)` }}
                      >
                        <item.icon className="h-6 w-6" style={{ color: content.accentColorLight }} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-10 items-start">
              {content.socialProofQuote && (
                <motion.div {...fadeInUp} className="flex flex-col gap-6">
                  <Card className="p-8 bg-gradient-to-br from-card via-card to-primary/5 border-primary/20" data-testid="card-quote">
                    <div className="text-4xl text-primary/30 mb-3 font-serif">"</div>
                    <p className="text-base md:text-lg italic leading-relaxed mb-4 mt-[-35px]">
                      {content.socialProofQuote}
                    </p>
                    {content.socialProofAttribution && (
                      <p className="text-sm font-semibold text-muted-foreground">— {content.socialProofAttribution}</p>
                    )}
                  </Card>
                  {content.credibilityImage && (
                    <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[16/9]">
                      <img
                        src={content.credibilityImage}
                        alt={`${content.name} industry professionals`}
                        className="w-full h-full object-cover"
                        data-testid="img-credibility"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    </div>
                  )}
                </motion.div>
              )}

              <motion.div {...fadeInUp}>
                <Card className="p-8" data-testid="card-regulatory">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <FileCheck className="h-5 w-5" style={{ color: content.accentColorLight }} /> Regulatory Alignment
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    100% of Australian jurisdictions now mandate psychosocial safety compliance. Everperform is aligned with the standards and bodies that matter to {content.name.toLowerCase()} leaders.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {content.regulatoryBodies.map((body) => (
                      <Badge key={body} variant="outline" className="text-xs">
                        {body}
                      </Badge>
                    ))}
                  </div>
                </Card>

                <Card className="p-8 mt-5" data-testid="card-personas">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5" style={{ color: content.accentColorLight }} /> Built for {content.name} leaders
                  </h3>
                  <div className="flex flex-col gap-3">
                    {content.buyerPersonas.map((persona) => (
                      <div key={persona.title} className="flex items-start gap-3">
                        <ChevronRight className="h-4 w-4 shrink-0 mt-0.5" style={{ color: content.accentColorLight }} />
                        <div>
                          <span className="text-sm font-semibold">{persona.title}</span>
                          <span className="text-xs text-muted-foreground ml-2">— {persona.focus}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        <section className={`py-20 md:py-28 bg-gradient-to-br ${content.accentGradient} relative overflow-hidden`}>
          <DataVisualisationBg color={content.accentColorLight} />
          <div className="container relative px-4 md:px-6 max-w-3xl">
            <motion.div {...fadeInUp} className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                {content.ctaHeadline}
              </h2>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
                {content.ctaSubheadline}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="lg" className="rounded-full px-8 text-base font-semibold gap-2" data-testid="button-cta-demo">
                  <Link href="/demo">
                    <Calendar className="h-4 w-4" /> Book a Demo
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 text-base font-semibold border-white/20 text-white hover:bg-white/10 gap-2"
                  data-testid="button-cta-solutions"
                >
                  <Link href="/solutions">
                    Explore Solutions <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
                {["legal", "engineering", "health", "construction", "accounting"]
                  .filter((slug) => slug !== content.slug)
                  .map((slug) => (
                    <Link key={slug} href={`/industry/${slug}`}>
                      <span className="text-xs text-white/50 hover:text-white/80 transition-colors cursor-pointer capitalize">
                        {slug === "health" ? "Healthcare" : slug}
                      </span>
                    </Link>
                  ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
