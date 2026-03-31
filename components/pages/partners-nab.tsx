"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Shield,
  Brain,
  Activity,
  Target,
  Users,
  TrendingUp,
  CheckCircle,
  Calendar,
  Lock,
  BarChart3,
  Sparkles,
  Clock,
  Search,
  AlertTriangle,
  FileText,
  Eye,
  MessageSquare,
  Database,
  Layers,
  ShieldCheck,
  FileCheck,
  Globe,
  Zap,
} from "lucide-react";
import { DashboardHeroGraphic } from "@/components/dashboard-hero-graphic";

const nabLogo = "/assets/NAB_Logo_-_Red_White_on_Trans_1774932281309.png";
const everperformLogo = "/assets/Everperform_Logo_White_&_Trans_1774342713551.png";
const macbookFrame = "/assets/Macbook_Pro_Max_14_with_transparent_background_1773610459899.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const valueStats = [
  { value: "$502K", label: "Cost per avoided mental health claim", source: "DHS 2023" },
  { value: "32 wks", label: "Average paid time off per MH claim", source: "Safe Work Australia" },
  { value: "17%", label: "Return rate after mental health claim", source: "Safe Work Australia" },
  { value: "83%", label: "Don't return to same role after MH claim", source: "Industry Research" },
];

const engagementTimeline = [
  {
    week: "Week 1–2",
    phase: "ASSESS",
    title: "Hazard Assessment Deployment",
    desc: "Deploy targeted psychosocial pulse surveys to selected NAB divisions. 17 hazard dimensions analysed with individual-level risk identification.",
    icon: Search,
    color: "from-red-500 to-rose-400",
    accent: "text-red-400",
  },
  {
    week: "Week 2–3",
    phase: "ASSESS",
    title: "Analysis & Reporting",
    desc: "Deliver division-level and team-level risk heat maps, priority hazard rankings, and regulator-ready evidence packs.",
    icon: BarChart3,
    color: "from-amber-500 to-orange-400",
    accent: "text-amber-400",
  },
  {
    week: "Month 1–2",
    phase: "CONTROL",
    title: "Platform Activation",
    desc: "Implement Everperform as NAB's system of record for psychosocial safety. Configure early warning signals, manager enablement, and compliance workflows.",
    icon: Shield,
    color: "from-violet-500 to-purple-400",
    accent: "text-violet-400",
  },
  {
    week: "Ongoing",
    phase: "CONTROL",
    title: "Continuous Monitoring",
    desc: "Always-on intelligence replacing episodic surveys. Hazards identified and addressed before they escalate to injuries, claims, or regulatory action.",
    icon: Eye,
    color: "from-blue-500 to-cyan-400",
    accent: "text-blue-400",
  },
  {
    week: "Week 2–4",
    phase: "ANALYSE",
    title: "Data Ingestion & Modelling",
    desc: "Ingest NAB's existing people data — survey history, leave patterns, workforce signals — to build forward-looking risk intelligence.",
    icon: Database,
    color: "from-emerald-500 to-green-400",
    accent: "text-emerald-400",
  },
  {
    week: "Month 2+",
    phase: "ANALYSE",
    title: "Predictive Risk Intelligence",
    desc: "Cohort-level risk profiles, predictive indicators for claims and attrition, and evidence-based business case for enterprise-wide deployment.",
    icon: TrendingUp,
    color: "from-teal-500 to-cyan-400",
    accent: "text-teal-400",
  },
];

const certifications = [
  { icon: ShieldCheck, title: "ISO 27001", desc: "Information security & data protection" },
  { icon: Shield, title: "SOC 2 Type II", desc: "Security & availability controls" },
  { icon: FileCheck, title: "ISO 9001", desc: "Quality & operational standards" },
  { icon: Globe, title: "GDPR Compliant", desc: "Global data privacy standards" },
  { icon: Lock, title: "Australian Hosted", desc: "Sovereign data residency" },
  { icon: ShieldCheck, title: "APRA Aligned", desc: "Financial services governance" },
];

function MiniMacbookDashboard() {
  const screenRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = screenRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;
    const sync = () => {
      const s = container.offsetWidth / 1080;
      inner.style.transform = `scale(${s})`;
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative w-full max-w-[500px] mx-auto">
      <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.2)_0%,rgba(139,92,246,0.08)_40%,transparent_75%)] z-[-1] rounded-3xl" />
      <img
        src={macbookFrame}
        alt="Everperform Dashboard"
        className="relative z-0 w-full h-auto pointer-events-none select-none drop-shadow-2xl"
        draggable={false}
      />
      <div
        ref={screenRef}
        className="absolute z-10 overflow-hidden"
        style={{
          top: "4.87%",
          left: "15.58%",
          width: "68.84%",
          height: "80.44%",
          borderRadius: "2% / 3.1%",
          background: "#ffffff",
        }}
      >
        <div ref={innerRef} style={{ width: 1080, height: 756, transformOrigin: "top left" }}>
          <DashboardHeroGraphic />
        </div>
      </div>
    </div>
  );
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function PartnersNab() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white overflow-x-hidden">
      <nav className="sticky top-0 z-50 bg-[#0a0e17]/80 backdrop-blur-xl border-b border-white/[0.06]" data-testid="nav-nab">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-5">
            <img src={nabLogo} alt="NAB" className="h-8 md:h-10 w-auto" data-testid="img-nab-logo-nav" />
            <div className="w-px h-8 bg-white/15" />
            <img src={everperformLogo} alt="Everperform" className="h-5 md:h-6 w-auto" data-testid="img-ep-logo-nav" />
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection("assess")} className="text-sm font-semibold text-white/50 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/[0.06]" data-testid="nav-assess">Assess</button>
            <button onClick={() => scrollToSection("control")} className="text-sm font-semibold text-white/50 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/[0.06]" data-testid="nav-control">Control</button>
            <button onClick={() => scrollToSection("analyse")} className="text-sm font-semibold text-white/50 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/[0.06]" data-testid="nav-analyse">Analyse</button>
            <button onClick={() => scrollToSection("platform")} className="text-sm font-semibold text-white/50 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/[0.06]" data-testid="nav-platform">Platform</button>
            <Button
              size="sm"
              className="gap-1.5 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 border-0"
              onClick={() => scrollToSection("contact")}
              data-testid="button-nav-contact"
            >
              Get Started <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden" data-testid="section-nab-hero">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.12)_0%,transparent_70%)]" />
          <div className="absolute bottom-0 right-1/4 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.08)_0%,transparent_70%)]" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 pt-20 pb-16 md:pt-28 md:pb-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-8">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/30" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/40" data-testid="text-hero-eyebrow">
                Confidential Proposal
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/30" />
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center justify-center gap-8 md:gap-12 mb-10">
              <img src={nabLogo} alt="NAB" className="h-14 md:h-20 w-auto" data-testid="img-nab-logo-hero" />
              <div className="text-white/20 text-2xl font-thin">×</div>
              <img src={everperformLogo} alt="Everperform" className="h-7 md:h-9 w-auto" data-testid="img-ep-logo-hero" />
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6" data-testid="text-hero-headline">
              Psychosocial Safety{" "}
              <span className="bg-gradient-to-r from-red-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                at NAB
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-base md:text-lg text-white/50 leading-relaxed max-w-2xl mx-auto mb-4" data-testid="text-hero-sub">
              Targeted psychosocial hazard diagnostics, continuous monitoring, and data-driven risk intelligence — replacing reactive, episodic surveys with always-on workforce protection.
            </motion.p>

            <motion.p variants={fadeUp} className="text-sm text-white/30 mb-10">
              Proposed Engagement for National Australia Bank  |  March 2026
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="gap-2 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 border-0 text-white px-8"
                onClick={() => scrollToSection("assess")}
                data-testid="button-explore-proposal"
              >
                Explore the Proposal <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 backdrop-blur-md bg-white/[0.05] text-white border-white/[0.15] hover:bg-white/[0.1]"
                onClick={() => scrollToSection("contact")}
                data-testid="button-get-started"
              >
                Get Started
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-white/[0.02]" data-testid="section-nab-stats">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {valueStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
                data-testid={`stat-${i}`}
              >
                <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-red-400 to-violet-400 bg-clip-text text-transparent">{stat.value}</p>
                <p className="text-xs text-white/60 mt-1 leading-tight">{stat.label}</p>
                <p className="text-[9px] text-white/40 mt-0.5">{stat.source}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-20" data-testid="section-context">
        <div className="relative max-w-[1000px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-red-400 mb-3">The Challenge</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl md:text-4xl font-bold mb-6" data-testid="text-context-heading">
              Why This Matters <span className="text-white/30">Now</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed max-w-3xl mx-auto mb-10">
              NAB operates at significant scale with complex workforce dynamics across retail, business banking, corporate and institutional divisions. Evolving psychosocial safety legislation, rising workers' compensation claims, and increasing regulatory scrutiny of director and PCBU obligations demand a proactive, evidence-based approach.
            </motion.p>

            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { icon: AlertTriangle, title: "Regulatory Pressure", desc: "Evolving psychosocial safety legislation with increasing scrutiny of director and PCBU obligations", color: "text-red-400", border: "border-red-500/20" },
                { icon: TrendingUp, title: "Rising Claims", desc: "Workers' compensation claims for mental health are increasing in frequency, duration, and cost", color: "text-amber-400", border: "border-amber-500/20" },
                { icon: Shield, title: "Duty of Care", desc: "Proactive, evidence-based approaches are now expected — not reactive surveys or one-off interventions", color: "text-violet-400", border: "border-violet-500/20" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    className={`bg-white/[0.04] border ${item.border} rounded-2xl p-8 text-left`}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-white/[0.06] flex items-center justify-center mb-4`}>
                      <Icon className={`h-6 w-6 ${item.color}`} />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="assess" className="relative py-20 md:py-28" data-testid="section-assess">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(220,38,38,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-1.5 mb-6">
                <Search className="h-3.5 w-3.5 text-red-400" />
                <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-red-400">Assess</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-2" data-testid="text-assess-heading">
                Psychosocial Safety
              </motion.h2>
              <motion.h3 variants={fadeUp} className="text-xl md:text-2xl font-bold text-white/30 mb-6">
                Hazard Assessment & Threat Analysis
              </motion.h3>
              <motion.p variants={fadeUp} className="text-sm text-white/40 mb-6 inline-flex items-center gap-2 bg-white/[0.04] rounded-lg px-3 py-1.5">
                <Clock className="h-3.5 w-3.5 text-red-400" />
                <span>Time to value: <strong className="text-white/70">1–2 weeks</strong></span>
              </motion.p>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-8">
                Deploy fast, effective, targeted pulse surveys to selected NAB divisions or teams to diagnose psychosocial safety risks. Fully transparent, regulator-aligned, and designed for rapid deployment.
              </motion.p>

              <motion.div variants={stagger} className="space-y-4">
                {[
                  { icon: Target, label: "Targeted Pulse Surveys — deployed to selected cohorts within days, not months", color: "text-red-400" },
                  { icon: Layers, label: "17 Hazard Dimension Analysis — comprehensive reporting on where risks sit and which individuals are at risk", color: "text-red-400" },
                  { icon: FileText, label: "Actionable Mitigation Plans — recommended steps to support at-risk individuals and address systemic hazards", color: "text-red-400" },
                ].map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div key={feature.label} variants={fadeUp} className="flex items-start gap-3">
                      <Icon className={`h-5 w-5 ${feature.color} shrink-0 mt-0.5`} />
                      <span className="text-sm text-white/60">{feature.label}</span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-8">
                <p className="text-xs font-bold tracking-[0.15em] uppercase text-red-400 mb-4">What NAB Will See</p>
                <div className="space-y-4">
                  {[
                    { icon: BarChart3, title: "Division & team-level risk heat maps", desc: "Across all 17 hazard dimensions" },
                    { icon: Users, title: "Individual-level risk identification", desc: "Specific hazard flags and recommended interventions" },
                    { icon: FileText, title: "Regulator-ready evidence packs", desc: "Aligned with WorkSafe guidelines" },
                    { icon: Target, title: "Priority hazard rankings", desc: "By cohort, enabling targeted resource allocation" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex gap-3 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                        <Icon className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-white mb-0.5">{item.title}</p>
                          <p className="text-xs text-white/40">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="text-xs text-white/30 mt-4 italic">We support all communications and provide a comprehensive report, action plan and recommendations.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="control" className="relative py-20 md:py-28" data-testid="section-control">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(99,91,255,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-8">
                <p className="text-xs font-bold tracking-[0.15em] uppercase text-violet-400 mb-4">What This Means For NAB</p>
                <div className="space-y-4">
                  {[
                    { icon: Shield, title: "Hazards addressed before escalation", desc: "Identified and resolved before they become injuries, claims, or regulatory action" },
                    { icon: FileCheck, title: "Single auditable system of record", desc: "Demonstrates proactive duty of care" },
                    { icon: Lock, title: "Reduced PCBU exposure", desc: "Directors and officers protected with documented evidence of proactive risk management" },
                    { icon: MessageSquare, title: "Manager enablement", desc: "Real-time guidance — no more waiting for annual survey cycles" },
                    { icon: CheckCircle, title: "Full traceability", desc: "Every conversation, action and escalation is fully traceable and defensible" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex gap-3 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                        <Icon className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-white mb-0.5">{item.title}</p>
                          <p className="text-xs text-white/40">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="order-1 lg:order-2"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 mb-6">
                <Shield className="h-3.5 w-3.5 text-violet-400" />
                <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-violet-400">Control</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-2" data-testid="text-control-heading">
                Ongoing Controls
              </motion.h2>
              <motion.h3 variants={fadeUp} className="text-xl md:text-2xl font-bold text-white/30 mb-6">
                & Proactive Management
              </motion.h3>
              <motion.p variants={fadeUp} className="text-sm text-white/40 mb-6 inline-flex items-center gap-2 bg-white/[0.04] rounded-lg px-3 py-1.5">
                <Zap className="h-3.5 w-3.5 text-violet-400" />
                <span>From rear-view to <strong className="text-white/70">future-ready</strong></span>
              </motion.p>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-8">
                Implement Everperform's continuous listening platform as NAB's system of record for psychosocial safety. Move from episodic measurement to always-on intelligence.
              </motion.p>

              <motion.div variants={stagger} className="space-y-4">
                {[
                  { icon: Eye, label: "Early Warning Signals — surface existing and emerging hazards before they become injuries or claims", color: "text-violet-400" },
                  { icon: FileText, label: "Full Compliance System of Record — fully aligned with WorkSafe guidelines, auditable and traceable", color: "text-violet-400" },
                  { icon: Shield, label: "Director & PCBU Risk Protection — documented evidence of proactive risk management", color: "text-violet-400" },
                  { icon: MessageSquare, label: "Manager Enablement — guide managers to have the right conversations at the right time", color: "text-violet-400" },
                ].map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div key={feature.label} variants={fadeUp} className="flex items-start gap-3">
                      <Icon className={`h-5 w-5 ${feature.color} shrink-0 mt-0.5`} />
                      <span className="text-sm text-white/60">{feature.label}</span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="analyse" className="relative py-20 md:py-28" data-testid="section-analyse">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(16,185,129,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 mb-6">
                <Database className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-emerald-400">Analyse</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-2" data-testid="text-analyse-heading">
                People Data Ingestion
              </motion.h2>
              <motion.h3 variants={fadeUp} className="text-xl md:text-2xl font-bold text-white/30 mb-6">
                & Risk Intelligence
              </motion.h3>
              <motion.p variants={fadeUp} className="text-sm text-white/40 mb-6 inline-flex items-center gap-2 bg-white/[0.04] rounded-lg px-3 py-1.5">
                <Clock className="h-3.5 w-3.5 text-emerald-400" />
                <span>Time to value: <strong className="text-white/70">2–4 weeks</strong></span>
              </motion.p>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-8">
                Ingest and analyse NAB's existing people data to surface risks hiding in plain sight. By connecting survey history, leave data and other workforce signals, Everperform builds a forward-looking risk picture.
              </motion.p>

              <motion.div variants={stagger} className="space-y-4">
                {[
                  { icon: BarChart3, label: "Historical Survey Analysis — reinterpret past engagement and pulse data through a psychosocial safety lens", color: "text-emerald-400" },
                  { icon: Activity, label: "Leave Pattern Intelligence — identify cohorts showing elevated stress, burnout or disengagement signals", color: "text-emerald-400" },
                  { icon: Layers, label: "Integrated Risk Modelling — combine multiple data sources to build a forward-looking risk picture", color: "text-emerald-400" },
                ].map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div key={feature.label} variants={fadeUp} className="flex items-start gap-3">
                      <Icon className={`h-5 w-5 ${feature.color} shrink-0 mt-0.5`} />
                      <span className="text-sm text-white/60">{feature.label}</span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-8">
                <p className="text-xs font-bold tracking-[0.15em] uppercase text-emerald-400 mb-4">What NAB Will See</p>
                <div className="space-y-4">
                  {[
                    { icon: Users, title: "Cohort-level risk profiles", desc: "Built from data NAB already holds" },
                    { icon: TrendingUp, title: "Predictive indicators", desc: "Where claims and attrition are most likely to occur" },
                    { icon: Eye, title: "Continuous monitoring preview", desc: "A clear picture of what Everperform would reveal at scale" },
                    { icon: FileText, title: "Evidence-based business case", desc: "For enterprise-wide deployment across all NAB divisions" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex gap-3 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                        <Icon className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-white mb-0.5">{item.title}</p>
                          <p className="text-xs text-white/40">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="text-xs text-white/30 mt-4 italic">Data is handled under strict confidentiality and security protocols.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28" data-testid="section-journey">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(6,182,212,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-cyan-400 mb-3">Engagement Roadmap</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-journey-heading">
              Your Engagement Journey
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              From initial assessment through continuous monitoring, with existing data analysis running in parallel. A structured pathway to proactive psychosocial safety management.
            </motion.p>
          </motion.div>

          <div className="relative">
            <div className="hidden lg:block absolute top-[40px] left-[8%] right-[8%] h-[2px] bg-white/[0.06]" />
            <motion.div
              className="hidden lg:block absolute top-[40px] left-[8%] right-[8%] h-[2px] origin-left"
              style={{ background: "linear-gradient(to right, #ef4444, #f59e0b, #8b5cf6, #3b82f6, #10b981, #14b8a6)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
              {engagementTimeline.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="flex flex-col items-center text-center"
                    data-testid={`timeline-step-${i}`}
                  >
                    <motion.div
                      className={`w-[56px] h-[56px] rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 shadow-lg`}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </motion.div>
                    <span className={`text-[10px] font-bold tracking-[0.1em] uppercase ${step.accent} mb-1`}>{step.phase}</span>
                    <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-white/30 mb-2">{step.week}</span>
                    <h4 className="text-sm font-semibold text-white mb-2 min-h-[2.5em] flex items-center">{step.title}</h4>
                    <p className="text-[11px] text-white/40 leading-relaxed">{step.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="platform" className="relative py-20 md:py-28" data-testid="section-platform">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-0 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.08)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-violet-400 mb-3">The Everperform Platform</motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-platform-heading">
                Your System of Record
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-8">
                A single, auditable platform that replaces episodic surveys with continuous listening. Real-time intelligence for leadership, actionable guidance for managers, and proactive protection for every employee.
              </motion.p>
              <motion.div variants={stagger} className="space-y-4">
                {[
                  { icon: Brain, label: "AI-driven psychosocial risk detection across 17 hazard dimensions", color: "text-violet-400" },
                  { icon: BarChart3, label: "Executive dashboards with division-level heat maps and trend analysis", color: "text-cyan-400" },
                  { icon: MessageSquare, label: "Guided manager conversations — prompted at the right time with context", color: "text-amber-400" },
                  { icon: Shield, label: "Audit-ready compliance evidence for regulators and the board", color: "text-emerald-400" },
                  { icon: Sparkles, label: "Automated risk register and issue escalation workflows", color: "text-rose-400" },
                  { icon: Activity, label: "Named, individual-level insights with early warning signals", color: "text-blue-400" },
                ].map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div key={feature.label} variants={fadeUp} className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${feature.color} shrink-0`} />
                      <span className="text-sm text-white/60">{feature.label}</span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <MiniMacbookDashboard />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28" data-testid="section-reporting">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8"
          >
            <h3 className="text-lg font-bold text-white mb-6">Strategic Reporting for NAB</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: BarChart3, title: "Executive Risk Reports", desc: "Division-level psychosocial risk trends, hazard priority rankings, and compliance status for NAB leadership and the board.", color: "text-violet-400" },
                { icon: Sparkles, title: "Early Warning Alerts", desc: "Proactive notification when teams or individuals show escalating risk signals — enabling intervention before claims or incidents.", color: "text-red-400" },
                { icon: TrendingUp, title: "ROI & Impact Dashboard", desc: "Track the reduction in claims, attrition, and absenteeism. Quantify the return on proactive psychosocial risk management.", color: "text-emerald-400" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-3">
                    <Icon className={`h-5 w-5 ${item.color} shrink-0 mt-0.5`} />
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">{item.title}</p>
                      <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 md:py-28" data-testid="section-privacy">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-emerald-400 mb-3">Trust & Security</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-privacy-heading">
              Australian Sovereign Data
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              All data is securely hosted in Australia. Strict access controls, full audit trails, and compliance with financial services regulatory expectations.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {certifications.map((cert, i) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-5 text-center hover:bg-white/[0.06] transition-all"
                  data-testid={`cert-${cert.title.replace(/\s+/g, '-')}`}
                >
                  <Icon className="h-6 w-6 text-emerald-400 mx-auto mb-3" />
                  <p className="text-sm font-semibold text-white mb-1">{cert.title}</p>
                  <p className="text-[10px] text-white/40 leading-tight">{cert.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="relative py-20 md:py-28" data-testid="section-contact">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.08)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-red-400 mb-3">Next Steps</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-contact-heading">
              Ready to See Your Workforce Through a New Lens?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-10">
              Contact Matt Von der Muhll to get started. We can have the first assessment deployed within weeks — and start surfacing what your data already knows.
            </motion.p>

            <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 text-center">
                <Calendar className="h-6 w-6 text-red-400 mx-auto mb-3" />
                <p className="text-sm font-semibold text-white mb-1">Initial Meeting</p>
                <p className="text-xs text-white/40">Melbourne or virtual — at your convenience</p>
              </div>
              <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 text-center">
                <Clock className="h-6 w-6 text-violet-400 mx-auto mb-3" />
                <p className="text-sm font-semibold text-white mb-1">Fast Deployment</p>
                <p className="text-xs text-white/40">Assessment live within 1–2 weeks</p>
              </div>
              <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 text-center">
                <Shield className="h-6 w-6 text-emerald-400 mx-auto mb-3" />
                <p className="text-sm font-semibold text-white mb-1">Enterprise Ready</p>
                <p className="text-xs text-white/40">Built for scale across all NAB divisions</p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-gradient-to-r from-red-600/20 via-violet-500/10 to-red-600/20 border border-white/[0.1] rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-left">
                  <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-red-400 mb-3">Primary Contact</p>
                  <p className="text-sm text-white font-semibold">Matt Von der Muhll</p>
                  <p className="text-xs text-white/40">Co-CEO, Commercial & Operations</p>
                  <p className="text-xs text-white/40">matt.vondermuhll@everperform.com</p>
                  <p className="text-xs text-white/40">+61 409 133 561</p>
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-violet-400 mb-3">Everperform</p>
                  <p className="text-sm text-white font-semibold">Simon Thomson</p>
                  <p className="text-xs text-white/40">Head of Commercial</p>
                  <p className="text-xs text-white/40">simon.thomson@everperform.com</p>
                  <p className="text-xs text-white/40">+61 409 355 508</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex items-center justify-center gap-8 relative z-10">
              <img src={nabLogo} alt="NAB" className="h-10 w-auto opacity-40" />
              <img src={everperformLogo} alt="Everperform" className="h-5 w-auto opacity-40" />
            </motion.div>

            <motion.p variants={fadeUp} className="text-[10px] text-white/20 mt-8">
              This document is confidential and intended solely for authorised NAB representatives. © 2026 Everperform Pty Ltd. All rights reserved.
            </motion.p>
            <motion.p variants={fadeUp} className="text-[10px] text-white/20 mt-1">
              <a href="https://everperform.com" className="hover:text-white/40 transition-colors">everperform.com</a>
            </motion.p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
