"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Shield,
  Heart,
  Brain,
  Activity,
  Target,
  Users,
  TrendingUp,
  CheckCircle,
  Star,
  Calendar,
  Award,
  Lock,
  BarChart3,
  Smartphone,
  Watch,
  Stethoscope,
  Globe,
  ShieldCheck,
  FileCheck,
  Sparkles,
  Clock,
  Flame,
  Zap,
} from "lucide-react";

const watpacLogo = "/assets/watpac-logo.png";
const evedaLogo = "/assets/eveda-logo-blue-white.png";
const everperformLogo = "/assets/Everperform_Logo_White_&_Trans_1774342713551.png";
const hubxDeviceImg = "/assets/image_1774418512224.png";
const brainNetworkImg = "/assets/image_1774418560869.png";
const macbookFrame = "/assets/Macbook_Pro_Max_14_with_transparent_background_1773610459899.png";
import { DashboardHeroGraphic } from "@/components/dashboard-hero-graphic";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const pilotTimeline = [
  {
    week: "Week 1",
    title: "Onboarding & First HubX Scan",
    desc: "Automated account setup, participant briefing, and first comprehensive Eveda HubX diagnostic scan for all participants.",
    icon: Activity,
    color: "from-blue-500 to-cyan-400",
  },
  {
    week: "Month 1",
    title: "Everperform Platform Launch",
    desc: "Deploy wellbeing pulse surveys, engagement baseline, and connect wearable device integrations (Oura, Apple Watch, Garmin).",
    icon: Brain,
    color: "from-violet-500 to-purple-400",
  },
  {
    week: "Month 2-3",
    title: "Coaching & Allied Health",
    desc: "Activate fitness coaching, nutrition consultations, and GP access. First cohort networking event with high-profile guest speaker.",
    icon: Heart,
    color: "from-emerald-500 to-green-400",
  },
  {
    week: "Month 3",
    title: "Mid-Point Review",
    desc: "First strategic report to your leadership team. Aggregate trends, risk signals, and program engagement metrics.",
    icon: BarChart3,
    color: "from-amber-500 to-yellow-400",
  },
  {
    week: "Month 4-5",
    title: "Second HubX Scan & Retreat",
    desc: "Second comprehensive diagnostic scan to measure physical health changes. Half-yearly wellness retreat with performance coaching.",
    icon: TrendingUp,
    color: "from-rose-500 to-pink-400",
  },
  {
    week: "Month 6",
    title: "Final Report & Scale Planning",
    desc: "Comprehensive ROI report, participant outcomes, and strategic recommendation for broader rollout.",
    icon: Target,
    color: "from-indigo-500 to-blue-400",
  },
];

const valueStats = [
  { value: "$502K", label: "Saved per avoided mental health claim", source: "DHS 2023" },
  { value: "32 wks", label: "Average paid time off per MH claim", source: "Safe Work Australia" },
  { value: "17%", label: "Return rate after mental health claim", source: "Safe Work Australia" },
  { value: "83%", label: "Don't return to same role after MH claim", source: "Industry Research" },
  { value: "<$1K", label: "Per person annually — our combined solution", source: "Eveda + Everperform" },
];

const competitorComparison = [
  { feature: "Comprehensive health scan", us: true, them: "Limited / single focus" },
  { feature: "Results in under 15 minutes", us: true, them: "Days to weeks" },
  { feature: "Wellbeing & engagement tracking", us: true, them: "Not included" },
  { feature: "On-site portable testing", us: true, them: "Clinic-based only" },
  { feature: "Wearable device integration", us: true, them: "Limited" },
  { feature: "Elite sports-grade analytics", us: true, them: "Consumer only" },
  { feature: "Price per person annually", us: "<$1,000", them: "$3,000+" },
];

const certifications = [
  { icon: ShieldCheck, title: "ISO 13485", desc: "Medical device quality management" },
  { icon: Shield, title: "ISO 27001", desc: "Information security & data protection" },
  { icon: FileCheck, title: "ISO 9001", desc: "Quality & operational standards" },
  { icon: Globe, title: "ARTG Listed", desc: "TGA Class IIb medical device (Australia)" },
  { icon: Lock, title: "HIPAA Compliant", desc: "Health data privacy standards" },
  { icon: ShieldCheck, title: "BDA Registration", desc: "European market access" },
];

interface PricingItem {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  qty: number;
  frequency: string;
  included: boolean;
  optional: boolean;
  category: "core" | "addon" | "event";
}

const defaultPricingItems: PricingItem[] = [
  { id: "everperform", name: "Everperform Platform", description: "Wellbeing, psychosocial safety & engagement intelligence (6 month pilot subscription)", price: 120, unit: "per person", qty: 1, frequency: "6 month pilot", included: true, optional: false, category: "core" },
  { id: "everperform-performance", name: "Everperform Performance Module", description: "Where wellbeing and performance metrics unite for the high performance professional — goal tracking, calibration, and performance intelligence (6 month subscription)", price: 60, unit: "per person", qty: 1, frequency: "6 month pilot", included: false, optional: true, category: "core" },
  { id: "hubx-scan", name: "Eveda HubX Diagnostic Scan", description: "Full 300+ clinical parameter scan — we recommend 2 scans per year to measure improvement (ROI)", price: 499, unit: "per scan", qty: 1, frequency: "Recommended 2 scans per year", included: true, optional: false, category: "core" },
  { id: "gp-consult", name: "GP Consultation", description: "Results review and health planning", price: 0, unit: "per session", qty: 1, frequency: "×2 per 6 months", included: false, optional: true, category: "addon" },
  { id: "nutritionist", name: "Nutrition & Supplementation Consultation", description: "Personalised dietary review, supplementation advice and meal planning", price: 0, unit: "per session", qty: 1, frequency: "×2 per pilot", included: false, optional: true, category: "addon" },
  { id: "fitness", name: "Fitness Consultation", description: "Personalised fitness coaching and exercise programming", price: 0, unit: "per session", qty: 1, frequency: "×2 per pilot", included: false, optional: true, category: "addon" },
];

function ServiceChecklist() {
  const items = defaultPricingItems;

  return (
    <div className="relative">
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl md:rounded-3xl p-5 md:p-10">
        <div className="space-y-3">
          {["core", "addon"].map((category) => (
            <div key={category}>
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-white/30 mb-3 mt-6 first:mt-0">
                {category === "core" ? "Core Platform" : "Allied Health Add-ons"}
              </p>
              {items.filter(i => i.category === category).map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border bg-white/[0.06] border-white/[0.12] mb-2 p-4"
                  data-testid={`service-item-${item.id}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-md border bg-cyan-500 border-cyan-400 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-white">{item.name}</span>
                        {!item.optional && (
                          <span className="text-[9px] font-bold tracking-wider uppercase bg-violet-500/20 text-violet-300 px-1.5 py-0.5 rounded">Required</span>
                        )}
                        {item.id === "everperform-performance" && (
                          <span className="text-[9px] font-bold tracking-wider uppercase bg-teal-500/20 text-teal-300 px-1.5 py-0.5 rounded">Recommended</span>
                        )}
                      </div>
                      <p className="text-xs text-white/40 mt-0.5">{item.description}</p>
                      {item.frequency && (
                        <p className="text-[10px] text-white/25 mt-1">{item.frequency}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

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
    <div className="absolute -right-12 top-2 bottom-2 w-[256px] z-20 hidden md:block pointer-events-none">
      <div className="relative w-full h-full flex items-center">
        <div className="relative w-full">
          <div className="absolute -inset-6 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.35)_0%,rgba(139,92,246,0.15)_40%,transparent_75%)] z-[-1] rounded-3xl" />
          <img
            src={macbookFrame}
            alt="MacBook Pro"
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
            <div ref={innerRef} style={{
              width: 1080,
              height: 756,
              transformOrigin: "top left",
            }}>
              <DashboardHeroGraphic />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PortalMockup() {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-violet-600/5 to-cyan-500/5 rounded-3xl" />
      <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-3xl overflow-hidden">
        <div className="bg-white/[0.06] border-b border-white/[0.08] px-6 py-3 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <div className="flex-1 bg-white/[0.06] rounded-lg px-4 py-1.5 text-xs text-white/40 text-center">
            app.highperformanceprofessionals.com.au
          </div>
          <Lock className="h-3.5 w-3.5 text-green-400/60" />
        </div>

        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
                alt="James Reynolds"
                className="w-11 h-11 rounded-full object-cover border-2 border-violet-500/40"
              />
              <div>
                <p className="text-sm font-semibold text-white">Welcome back, James</p>
                <p className="text-xs text-white/40">Business Professional · Advisory</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-amber-500/15 rounded-lg px-2 py-1">
                <Flame className="h-3 w-3 text-amber-400" />
                <span className="text-[10px] font-bold text-amber-400">14 day streak</span>
              </div>
              <span className="text-[10px] font-bold tracking-wider uppercase bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded">Active</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-violet-500/10 via-cyan-500/10 to-emerald-500/10 rounded-xl p-3 mb-5 border border-white/[0.06]">
            <p className="text-[10px] text-white/50 mb-1">Your coach says:</p>
            <p className="text-xs text-white/70 italic">"Great progress on your cardiovascular recovery this week, James. Keep the consistency going — you're trending above your peer group."</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
            {[
              { label: "Body Score", value: "82", change: "+4", color: "text-cyan-400", bg: "bg-cyan-500/10" },
              { label: "Mind Score", value: "76", change: "+2", color: "text-violet-400", bg: "bg-violet-500/10" },
              { label: "HPP Score", value: "79", change: "+3", color: "text-emerald-400", bg: "bg-emerald-500/10" },
              { label: "Sleep Score", value: "84", change: "+6", color: "text-amber-400", bg: "bg-amber-500/10" },
            ].map((metric) => (
              <div key={metric.label} className={`${metric.bg} rounded-xl p-4 text-center`}>
                <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
                <p className="text-[10px] text-white/40 mt-0.5">{metric.label}</p>
                <span className="text-[10px] text-emerald-400">↑ {metric.change}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white/[0.04] rounded-xl p-4 border border-white/[0.06]">
              <p className="text-xs font-semibold text-white/60 mb-3 flex items-center gap-2">
                <Activity className="h-3.5 w-3.5 text-cyan-400" /> HubX Health Summary
              </p>
              <div className="space-y-2">
                {[
                  { name: "Cardiovascular", score: 88, color: "bg-emerald-400" },
                  { name: "Metabolic Health", score: 74, color: "bg-amber-400" },
                  { name: "Body Composition", score: 81, color: "bg-cyan-400" },
                  { name: "Blood Health", score: 92, color: "bg-emerald-400" },
                  { name: "Respiratory", score: 85, color: "bg-emerald-400" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="text-[10px] text-white/40 w-24 truncate">{item.name}</span>
                    <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.score}%` }} />
                    </div>
                    <span className="text-[10px] text-white/40 w-6 text-right">{item.score}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/[0.04] rounded-xl p-4 border border-white/[0.06]">
              <p className="text-xs font-semibold text-white/60 mb-3 flex items-center gap-2">
                <Brain className="h-3.5 w-3.5 text-violet-400" /> Wellbeing & Performance
              </p>
              <div className="space-y-2">
                {[
                  { name: "Wellbeing", score: 76, color: "bg-violet-400" },
                  { name: "Resilience", score: 82, color: "bg-violet-400" },
                  { name: "Engagement", score: 71, color: "bg-amber-400" },
                  { name: "Work-Life Balance", score: 68, color: "bg-amber-400" },
                  { name: "Stress Level", score: 45, color: "bg-emerald-400" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="text-[10px] text-white/40 w-24 truncate">{item.name}</span>
                    <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.score}%` }} />
                    </div>
                    <span className="text-[10px] text-white/40 w-6 text-right">{item.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-white/[0.04] rounded-xl p-3 border border-white/[0.06] text-center">
              <Watch className="h-4 w-4 text-cyan-400 mx-auto mb-1" />
              <p className="text-[10px] text-white/40">Oura Ring</p>
              <p className="text-sm font-bold text-white">Readiness 84</p>
            </div>
            <div className="bg-white/[0.04] rounded-xl p-3 border border-white/[0.06] text-center">
              <Smartphone className="h-4 w-4 text-violet-400 mx-auto mb-1" />
              <p className="text-[10px] text-white/40">Apple Watch</p>
              <p className="text-sm font-bold text-white">Move 680cal</p>
            </div>
            <div className="bg-white/[0.04] rounded-xl p-3 border border-white/[0.06] text-center">
              <Target className="h-4 w-4 text-emerald-400 mx-auto mb-1" />
              <p className="text-[10px] text-white/40">Active Goals</p>
              <p className="text-sm font-bold text-white">3 of 5</p>
            </div>
          </div>

          <div className="bg-white/[0.04] rounded-xl p-4 border border-white/[0.06]">
            <p className="text-xs font-semibold text-white/60 mb-3 flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-amber-400" /> Upcoming
            </p>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-6 rounded-full bg-cyan-400" />
                  <div>
                    <p className="text-xs text-white/80">2nd HubX Scan</p>
                    <p className="text-[10px] text-white/30">Thu 15 May · 9:00am</p>
                  </div>
                </div>
                <span className="text-[9px] bg-cyan-500/15 text-cyan-400 px-2 py-0.5 rounded font-medium">In 12 days</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-6 rounded-full bg-violet-400" />
                  <div>
                    <p className="text-xs text-white/80">Nutrition Consult — Dr Sarah Chen</p>
                    <p className="text-[10px] text-white/30">Mon 19 May · 2:30pm</p>
                  </div>
                </div>
                <span className="text-[9px] bg-violet-500/15 text-violet-400 px-2 py-0.5 rounded font-medium">Booked</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-6 rounded-full bg-amber-400" />
                  <div>
                    <p className="text-xs text-white/80">HPP Networking Event</p>
                    <p className="text-[10px] text-white/30">Fri 30 May · 6:00pm · Melbourne CBD</p>
                  </div>
                </div>
                <span className="text-[9px] bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded font-medium">RSVP'd</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function LeadCaptureForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organisation: "",
    preferredContact: "email" as "email" | "phone" | "either",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/watpac-hpp-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/[0.04] backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-10 text-center"
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 flex items-center justify-center mb-5">
          <CheckCircle className="h-8 w-8 text-emerald-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">You're In.</h3>
        <p className="text-sm text-white/50">We'll be in touch shortly to discuss your High Performance journey. Body and mind — let's go.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8 md:p-10 space-y-5" data-testid="form-hpp-lead">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Full Name *</label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500/50 transition-colors"
            placeholder="Your full name"
            data-testid="input-full-name"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Email *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500/50 transition-colors"
            placeholder="you@example.com"
            data-testid="input-email"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Phone</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500/50 transition-colors"
            placeholder="+61 4XX XXX XXX"
            data-testid="input-phone"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/60 mb-2">Organisation</label>
          <input
            type="text"
            value={formData.organisation}
            onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
            className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500/50 transition-colors"
            placeholder="Company or team name"
            data-testid="input-organisation"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-white/60 mb-3">Preferred Contact Method *</label>
        <div className="flex gap-3 flex-wrap">
          {([
            { value: "email" as const, label: "Email" },
            { value: "phone" as const, label: "Phone" },
            { value: "either" as const, label: "Either" },
          ]).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFormData({ ...formData, preferredContact: opt.value })}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                formData.preferredContact === opt.value
                  ? "bg-violet-500/20 border-violet-500/40 text-violet-300"
                  : "bg-white/[0.04] border-white/[0.08] text-white/40 hover:text-white/60 hover:bg-white/[0.06]"
              }`}
              data-testid={`button-contact-${opt.value}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-white/60 mb-2">Message (optional)</label>
        <textarea
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={3}
          className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500/50 transition-colors resize-none"
          placeholder="Tell us about your goals or any questions..."
          data-testid="input-message"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">Something went wrong. Please try again or contact us directly.</p>
      )}

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full gap-2 bg-gradient-to-r from-amber-500 via-violet-600 to-cyan-500 hover:from-amber-400 hover:via-violet-500 hover:to-cyan-400 border-0 text-white py-6 text-base font-semibold rounded-xl"
        data-testid="button-submit-hpp-lead"
      >
        {status === "submitting" ? (
          "Submitting..."
        ) : (
          <>
            I Want High Performance <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <p className="text-[10px] text-white/20 text-center">
        Your information is secure and will only be used to connect you with the Eveda and Everperform team.
      </p>
    </form>
  );
}

export default function PartnersWatpacHPP() {

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white overflow-x-hidden">
      <nav className="sticky top-0 z-50 bg-[#0a0e17]/80 backdrop-blur-xl border-b border-white/[0.06]" data-testid="nav-watpac-hpp">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-5">
            <img src={watpacLogo} alt="Watpac" className="h-7 md:h-9 w-auto" data-testid="img-watpac-logo-nav" />
            <div className="w-px h-8 bg-white/15" />
            <img src={evedaLogo} alt="Eveda" className="h-6 md:h-7 w-auto" data-testid="img-eveda-logo-nav" />
            <div className="w-px h-8 bg-white/15" />
            <img src={everperformLogo} alt="Everperform" className="h-4 md:h-5 w-auto" data-testid="img-ep-logo-nav" />
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection("philosophy")} className="text-xs font-medium text-white/50 hover:text-white transition-colors" data-testid="nav-philosophy">Philosophy</button>
              <button onClick={() => scrollToSection("program")} className="text-xs font-medium text-white/50 hover:text-white transition-colors" data-testid="nav-program">Program</button>
              <button onClick={() => scrollToSection("calculator")} className="text-xs font-medium text-white/50 hover:text-white transition-colors" data-testid="nav-services">Services</button>
              <button onClick={() => scrollToSection("portal")} className="text-xs font-medium text-white/50 hover:text-white transition-colors" data-testid="nav-portal">Portal</button>
            </div>
            <Button
              size="sm"
              className="gap-1.5 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 border-0"
              onClick={() => scrollToSection("contact")}
              data-testid="button-nav-arrange-meeting"
            >
              Let's Talk <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden" data-testid="section-watpac-hero">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.15)_0%,transparent_70%)]" />
          <div className="absolute bottom-0 right-1/4 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)]" />
          <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.06)_0%,transparent_70%)]" />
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
                Prepared for Watpac
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/30" />
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center justify-center gap-6 md:gap-10 mb-10">
              <img src={watpacLogo} alt="Watpac" className="h-10 md:h-14 w-auto" data-testid="img-watpac-logo-hero" />
              <div className="text-white/20 text-2xl font-thin">×</div>
              <img src={evedaLogo} alt="Eveda" className="h-9 md:h-12 w-auto" data-testid="img-eveda-logo-hero" />
              <div className="text-white/20 text-2xl font-thin">×</div>
              <img src={everperformLogo} alt="Everperform" className="h-6 md:h-8 w-auto" data-testid="img-ep-logo-hero" />
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mt-[0px] mb-[33px] pt-[12px] pb-[12px]" data-testid="text-hero-headline">
              High Performance{" "}
              <span className="bg-gradient-to-r from-red-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Professionals
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-base md:text-lg text-white/50 leading-relaxed max-w-2xl mx-auto mb-4" data-testid="text-hero-sub">
              A comprehensive body and mind health intelligence program for Watpac's leaders and high-performing professionals. Combining clinical-grade diagnostics with AI-driven wellbeing intelligence.
            </motion.p>

            <motion.p variants={fadeUp} className="text-sm text-white/30 mb-10">
              Powered by Eveda HubX & Everperform
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="gap-2 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 border-0 text-white px-8"
                onClick={() => scrollToSection("philosophy")}
                data-testid="button-explore-program"
              >
                Explore the Program <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 backdrop-blur-md bg-white/[0.05] text-white border-white/[0.15] hover:bg-white/[0.1]"
                onClick={() => scrollToSection("calculator")}
                data-testid="button-view-services"
              >
                View Program Services
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="philosophy" className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-philosophy">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(245,158,11,0.08)_0%,transparent_70%)]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(99,91,255,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-5 py-2 mb-6">
              <Flame className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-bold tracking-[0.1em] uppercase text-amber-400">The High Performance Mindset</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-6 leading-tight" data-testid="text-philosophy-heading">
              On the field. Off the field.{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">What gets measured gets done.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base md:text-lg text-white/50 leading-relaxed max-w-3xl mx-auto mb-8">
              Construction is demanding — physically, mentally, and emotionally. The same grit, resilience, and determination that delivers landmark projects also creates risk. Burnout. Fatigue. Silent struggle.
            </motion.p>
            <motion.p variants={fadeUp} className="text-base md:text-lg text-white/60 leading-relaxed max-w-3xl mx-auto font-medium">
              Watpac builds world-class infrastructure. Eveda and Everperform are here to support the people who make it happen — <span className="text-white">body and mind</span>. Surfacing early warning signals, enabling a path to sustained performance, and protecting your most valuable asset: your people.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Elite Sports",
                desc: "The same performance intelligence trusted by elite athletes and professional sporting teams. Monitor physical readiness, recovery, and mental resilience with clinical-grade precision.",
                color: "from-amber-500 to-orange-500",
                iconColor: "text-amber-400",
              },
              {
                icon: Target,
                title: "Elite Business",
                desc: "Project directors, site leaders, and executives face immense pressure. Get ahead of burnout, sustain decision-making quality, and protect your most valuable asset — your people.",
                color: "from-violet-500 to-purple-500",
                iconColor: "text-violet-400",
              },
              {
                icon: Heart,
                title: "Elite Life",
                desc: "Performance doesn't stop at the site gate. Whether it's family, community, or personal growth — sustainable high performance requires the whole picture.",
                color: "from-emerald-500 to-teal-500",
                iconColor: "text-emerald-400",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8 text-center hover:bg-white/[0.06] transition-all"
                >
                  <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 shadow-lg`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-gradient-to-r from-amber-500/10 via-violet-500/10 to-emerald-500/10 border border-white/[0.08] rounded-2xl p-8 text-center"
          >
            <p className="text-lg md:text-xl font-semibold text-white leading-relaxed max-w-2xl mx-auto">
              "Watpac builds what matters. <span className="text-amber-400">Eveda</span> and <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Everperform</span> support the people who make it happen. Body and mind."
            </p>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-white/[0.02]" data-testid="section-hpp-stats">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-8">
            {valueStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
                data-testid={`stat-${stat.value.replace(/[^a-zA-Z0-9]/g, '')}`}
              >
                <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">{stat.value}</p>
                <p className="text-xs text-white/60 mt-1 leading-tight">{stat.label}</p>
                <p className="text-[9px] text-white/40 mt-0.5">{stat.source}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28" data-testid="section-body-mind">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(99,91,255,0.08)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-cyan-400 mb-3">The Integrated Approach</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-body-mind-heading">
              Body <span className="text-white/30">+</span> Mind
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              For the first time, combine clinical-grade physical health diagnostics with real-time wellbeing and performance intelligence — creating a complete picture of health and performance readiness for elite professionals.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden flex flex-col"
              data-testid="card-body"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/10" />
                <img src={hubxDeviceImg} alt="Eveda HubX Device" className="absolute right-4 top-1/2 -translate-y-1/2 h-40 w-auto object-contain drop-shadow-2xl" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e17] via-[#0a0e17]/60 to-transparent" />
                <div className="relative z-10 p-8 flex flex-col justify-center h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center">
                      <Activity className="h-6 w-6 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Body</h3>
                      <p className="text-xs text-cyan-400">Powered by Eveda HubX</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
                    <span className="flex items-center gap-1.5 text-cyan-300/80"><span className="text-lg font-bold text-cyan-400">300+</span> Parameters</span>
                    <span className="text-white/20 hidden sm:inline">|</span>
                    <span className="flex items-center gap-1.5 text-cyan-300/80"><span className="text-lg font-bold text-cyan-400">15</span> Minutes</span>
                    <span className="text-white/20 hidden sm:inline">|</span>
                    <span className="flex items-center gap-1.5 text-cyan-300/80"><span className="text-lg font-bold text-cyan-400">5.6</span> kg</span>
                  </div>
                </div>
              </div>
              <div className="p-6 md:p-8 pt-5 md:pt-6 relative flex flex-col flex-1">
                <p className="text-sm text-white/50 leading-relaxed mb-5 pr-0 md:pr-24 min-h-0 md:min-h-[4.5rem]">
                  Clinical-grade diagnostics from a portable device. Six organ systems analysed from only 5 drops of blood and 1 urine sample.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-[auto_auto] gap-x-8 gap-y-2 w-fit">
                  {[
                    "Body Composition  (BMI)",
                    "Cardiovascular Health",
                    "Metabolic Function",
                    "Blood Gas & Electrolyte Panel",
                    "Respiratory Function",
                    "Nutritional Status",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-white/60">
                      <CheckCircle className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <img src={evedaLogo} alt="Eveda" className="hidden md:block absolute bottom-6 right-8 h-10 w-auto object-contain opacity-80 z-10" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden flex flex-col"
              data-testid="card-mind"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={brainNetworkImg} alt="AI Intelligence" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e17] via-[#0a0e17]/70 to-[#0a0e17]/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent" />
                <div className="relative z-10 p-8 flex flex-col justify-center h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/20 flex items-center justify-center">
                      <Brain className="h-6 w-6 text-violet-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Mind</h3>
                      <p className="text-xs text-violet-400">Powered by Everperform</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
                    <span className="flex items-center gap-1.5 text-violet-300/80"><span className="text-lg font-bold text-violet-400">8</span> Dimensions</span>
                    <span className="text-white/20 hidden sm:inline">|</span>
                    <span className="flex items-center gap-1.5 text-violet-300/80"><span className="text-lg font-bold text-violet-400">AI</span> Driven</span>
                    <span className="text-white/20 hidden sm:inline">|</span>
                    <span className="flex items-center gap-1.5 text-violet-300/80"><span className="text-lg font-bold text-violet-400">Named</span> Insights</span>
                  </div>
                </div>
                <MiniMacbookDashboard />
              </div>
              <div className="p-6 md:p-8 pt-5 md:pt-6 relative flex flex-col flex-1">
                <p className="text-sm text-white/50 leading-relaxed mb-5 pr-0 md:pr-24 min-h-0 md:min-h-[4.5rem]">
                  AI-driven performance intelligence measuring wellbeing, engagement, resilience, and early warning signals — with named, individual-level insights.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-[auto_auto] gap-x-8 gap-y-2 w-fit">
                  {[
                    "Wellbeing Scoring",
                    "Resilience Tracking",
                    "Engagement Tracking",
                    "Stress & Recovery",
                    "Work-Life Balance",
                    "Early Warning Signals",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-white/60">
                      <CheckCircle className="h-3.5 w-3.5 text-violet-400 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <img src={everperformLogo} alt="Everperform" className="hidden md:block absolute bottom-6 right-8 h-7 w-auto object-contain opacity-80 z-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="program" className="relative py-20 md:py-28" data-testid="section-pilot-timeline">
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
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-violet-400 mb-3">6-Month Pilot Program</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-timeline-heading">
              Your Program Journey
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              A structured 6-month pilot program. Two full HubX scans, continuous wellbeing monitoring, and strategic reporting throughout.
            </motion.p>
          </motion.div>

          <div className="relative">
            <div className="hidden lg:block absolute top-[40px] left-[8%] right-[8%] h-[2px] bg-white/[0.06]" />
            <motion.div
              className="hidden lg:block absolute top-[40px] left-[8%] right-[8%] h-[2px] origin-left"
              style={{ background: "linear-gradient(to right, #3b82f6, #8b5cf6, #10b981, #f59e0b, #f43f5e, #6366f1)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
              {pilotTimeline.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.week}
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

      <section id="calculator" className="relative py-20 md:py-28" data-testid="section-calculator">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-cyan-400 mb-3">What&apos;s Included</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-services-heading">
              Program Services
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed max-w-2xl mx-auto">
              A comprehensive suite of clinical diagnostics, AI-driven intelligence, and allied health services — tailored to your community.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <ServiceChecklist />
          </motion.div>
        </div>
      </section>

      <section id="portal" className="relative py-20 md:py-28" data-testid="section-portal">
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
              <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-emerald-400 mb-3">Participant Experience</motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-portal-heading">
                Your Personal Health Portal
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-8">
                Every member receives a secure personal dashboard combining their Eveda HubX results, Everperform wellbeing data, and wearable device integrations into one unified view.
              </motion.p>
              <motion.div variants={stagger} className="space-y-4">
                {[
                  { icon: Activity, label: "Complete physical health profile from HubX scans", color: "text-cyan-400" },
                  { icon: Brain, label: "Real-time wellbeing and performance scores", color: "text-violet-400" },
                  { icon: Watch, label: "Oura Ring, Apple Watch, Garmin integrations", color: "text-amber-400" },
                  { icon: Target, label: "Personal goal setting with progress tracking", color: "text-emerald-400" },
                  { icon: Stethoscope, label: "Book GP, nutritionist, and fitness consultations", color: "text-rose-400" },
                  { icon: Lock, label: "Full privacy controls — you choose what to share", color: "text-white/60" },
                ].map((feature) => (
                  <motion.div key={feature.label} variants={fadeUp} className="flex items-center gap-3">
                    <feature.icon className={`h-5 w-5 ${feature.color} shrink-0`} />
                    <span className="text-sm text-white/60">{feature.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <PortalMockup />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 border-t border-white/[0.06] overflow-hidden" data-testid="section-longitudinal">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(62,168,174,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-5 py-2 mb-6">
              <TrendingUp className="h-4 w-4 text-cyan-400" />
              <span className="text-xs font-bold tracking-[0.1em] uppercase text-cyan-400">Longitudinal Improvement</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-5">
              It's Not Where You Start.{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-400 bg-clip-text text-transparent">It's How You Grow.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base md:text-lg text-white/50 leading-relaxed">
              No judgement. No comparison. Just your personal trajectory — body and mind — tracked over time, with the insights and agency to improve at your own pace toward your own goals.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="space-y-6"
            >
              <motion.div variants={fadeUp} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center">
                    <Activity className="h-5 w-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Body Metrics Over Time</h3>
                    <p className="text-xs text-white/40">HubX scans + wearable data</p>
                  </div>
                </div>
                <p className="text-sm text-white/50 leading-relaxed mb-5">
                  Every scan, every wearable reading, every biomarker becomes a data point in your personal improvement story. We track cardiovascular health, metabolic function, body composition, sleep quality, and recovery — not against anyone else, but against your own baseline.
                </p>
                <div className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.06]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">Sample: Cardiovascular Trend</span>
                    <span className="text-[10px] text-emerald-400 font-medium">↑ 18% over 6 months</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-16">
                    {[42, 45, 48, 52, 50, 55, 58, 62, 60, 65, 68, 72, 70, 75, 78, 80, 82, 85, 84, 88].map((v, i) => (
                      <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-cyan-500/40 to-cyan-400/80 transition-all" style={{ height: `${(v / 90) * 100}%` }} />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[9px] text-white/25">Month 1</span>
                    <span className="text-[9px] text-white/25">Month 6</span>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center">
                    <Brain className="h-5 w-5 text-violet-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Mind Metrics Over Time</h3>
                    <p className="text-xs text-white/40">Wellbeing + performance signals</p>
                  </div>
                </div>
                <p className="text-sm text-white/50 leading-relaxed mb-5">
                  Resilience, engagement, stress management, work-life integration — these aren't fixed traits. They're skills that improve with awareness and support. We give you the feedback loop to see your progress and the context to understand what's working.
                </p>
                <div className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.06]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">Sample: Resilience Score</span>
                    <span className="text-[10px] text-emerald-400 font-medium">↑ 22% over 6 months</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-16">
                    {[38, 40, 42, 44, 48, 46, 50, 54, 56, 58, 55, 60, 62, 65, 68, 70, 72, 74, 76, 78].map((v, i) => (
                      <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-violet-500/40 to-violet-400/80 transition-all" style={{ height: `${(v / 85) * 100}%` }} />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[9px] text-white/25">Month 1</span>
                    <span className="text-[9px] text-white/25">Month 6</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="space-y-6"
            >
              <motion.div variants={fadeUp} className="bg-gradient-to-br from-violet-500/10 via-cyan-500/5 to-amber-500/10 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-8">
                <Sparkles className="h-6 w-6 text-amber-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">Our Philosophy</h3>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                  Performance isn't about where you rank. It's about striving to be better than you were yesterday. We believe every individual deserves the agency and the feedback to make the best decisions for their own health, their own career, and their own life.
                </p>
                <p className="text-sm text-white/60 leading-relaxed">
                  That's why our model is longitudinal — we measure your growth over time, celebrate your wins, surface what's working, and gently highlight where attention could make a difference. Setting goals, achieving them, and continuously improving — <span className="text-white/90 font-medium">that</span> is the performance we support.
                </p>
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-4">
                {[
                  {
                    icon: Target,
                    title: "Your Goals, Your Journey",
                    desc: "Set personal targets for body and mind. Track progress against your own baseline — not someone else's standard.",
                    color: "text-emerald-400",
                    bg: "bg-emerald-500/10",
                  },
                  {
                    icon: TrendingUp,
                    title: "Continuous Improvement Feedback",
                    desc: "Real-time insights on what's trending up, what needs attention, and practical steps to keep improving.",
                    color: "text-cyan-400",
                    bg: "bg-cyan-500/10",
                  },
                  {
                    icon: Heart,
                    title: "No Judgement, Just Support",
                    desc: "We don't grade you. We give you context, clarity, and coaching to help you make the decisions that matter to you.",
                    color: "text-rose-400",
                    bg: "bg-rose-500/10",
                  },
                  {
                    icon: Zap,
                    title: "Agency Over Your Own Data",
                    desc: "You own your data. You decide what to share. You choose the goals. We just help you get there faster.",
                    color: "text-amber-400",
                    bg: "bg-amber-500/10",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                      <div className={`w-9 h-9 rounded-lg ${item.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                        <Icon className={`h-4 w-4 ${item.color}`} />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                        <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center bg-gradient-to-r from-white/[0.03] to-white/[0.06] border border-white/[0.08] rounded-2xl p-8 md:p-10"
          >
            <p className="text-lg md:text-xl text-white/70 italic leading-relaxed">
              "The goal isn't to be perfect. The goal is to be <span className="text-white font-semibold">better</span> — and to have the clarity, the data, and the support to keep getting there."
            </p>
            <div className="flex items-center justify-center gap-2 mt-5">
              <div className="h-px w-8 bg-white/20" />
              <p className="text-xs text-white/30 font-medium tracking-wider uppercase">The HPP Approach</p>
              <div className="h-px w-8 bg-white/20" />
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
              All health data is securely hosted in Australia. Individual results require participant consent to share. Community leaders receive de-identified aggregate insights only.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-5 text-center hover:bg-white/[0.06] transition-all"
                data-testid={`cert-${cert.title.replace(/\s+/g, '-')}`}
              >
                <cert.icon className="h-6 w-6 text-emerald-400 mx-auto mb-3" />
                <p className="text-sm font-semibold text-white mb-1">{cert.title}</p>
                <p className="text-[10px] text-white/40 leading-tight">{cert.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8"
          >
            <h3 className="text-base md:text-lg font-bold text-white mb-4">Strategic Reporting for Your Organisation</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
              {[
                { icon: BarChart3, title: "Monthly Community Reports", desc: "Aggregate wellbeing trends, physical health changes, engagement metrics, and participation indicators for your leadership team." },
                { icon: Sparkles, title: "Early Warning Signals", desc: "Immediate notification when any member experiences significant decline in wellness or wellbeing — within the boundaries of their personal privacy settings." },
                { icon: TrendingUp, title: "Program ROI Dashboard", desc: "Track health improvements, participation rates, and community engagement. Quantify the return on investment in your people." },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <item.icon className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">{item.title}</p>
                    <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 md:py-28" data-testid="section-competitive">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-rose-400 mb-3">Why Us</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-competitive-heading">
              Faster. More affordable. More actionable.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50">
              Competitors charge $3,000+ for limited single-focus scans. We deliver comprehensive body and mind intelligence for under $1,000 per person annually.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden"
          >
            <div className="hidden md:grid grid-cols-3 bg-white/[0.04] border-b border-white/[0.08]">
              <div className="p-4 text-sm font-semibold text-white/60">Feature</div>
              <div className="p-4 text-sm font-semibold text-center">
                <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Our Solution</span>
              </div>
              <div className="p-4 text-sm font-semibold text-white/40 text-center">Competitors</div>
            </div>
            {competitorComparison.map((row, i) => (
              <div key={row.feature} className={`border-b border-white/[0.04] ${i % 2 === 0 ? "" : "bg-white/[0.02]"}`}>
                <div className="hidden md:grid grid-cols-3">
                  <div className="p-4 text-sm text-white/60">{row.feature}</div>
                  <div className="p-4 text-center">
                    {typeof row.us === "boolean" ? (
                      <CheckCircle className="h-5 w-5 text-emerald-400 mx-auto" />
                    ) : (
                      <span className="text-sm font-semibold text-emerald-400">{row.us}</span>
                    )}
                  </div>
                  <div className="p-4 text-center text-sm text-white/30">{row.them}</div>
                </div>
                <div className="md:hidden p-4 space-y-2">
                  <p className="text-sm font-medium text-white/70">{row.feature}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-wider text-white/30">Us:</span>
                      {typeof row.us === "boolean" ? (
                        <CheckCircle className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <span className="text-sm font-semibold text-emerald-400">{row.us}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-wider text-white/30">Them:</span>
                      <span className="text-xs text-white/30">{row.them}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="contact" className="relative py-20 md:py-28" data-testid="section-contact">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.1)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.15em] uppercase text-cyan-400 mb-3">Next Steps</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-contact-heading">
              Let's Build This Together
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed mb-10">
              We'd love to meet to walk through this program and co-design the perfect solution for Watpac. Let's protect and support the people who build what matters.
            </motion.p>

            <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white/[0.06] border border-white/[0.12] rounded-2xl p-6 text-center backdrop-blur-sm">
                <div className="w-12 h-12 rounded-xl bg-violet-500/15 flex items-center justify-center mx-auto mb-3">
                  <Calendar className="h-6 w-6 text-violet-400" />
                </div>
                <p className="text-sm font-semibold text-white mb-1">Meeting</p>
                <p className="text-xs text-white/50">In-person or virtual — at your convenience</p>
              </div>
              <div className="bg-white/[0.06] border border-white/[0.12] rounded-2xl p-6 text-center backdrop-blur-sm">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/15 flex items-center justify-center mx-auto mb-3">
                  <Users className="h-6 w-6 text-cyan-400" />
                </div>
                <p className="text-sm font-semibold text-white mb-1">Your Team</p>
                <p className="text-xs text-white/50">You + your key stakeholders</p>
              </div>
              <div className="bg-white/[0.06] border border-white/[0.12] rounded-2xl p-6 text-center backdrop-blur-sm">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center mx-auto mb-3">
                  <Clock className="h-6 w-6 text-emerald-400" />
                </div>
                <p className="text-sm font-semibold text-white mb-1">Ready to Launch</p>
                <p className="text-xs text-white/50">Pilot can begin within 2 weeks</p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-gradient-to-r from-violet-600/20 via-cyan-500/15 to-violet-600/20 border border-white/[0.12] rounded-2xl p-8 backdrop-blur-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-left">
                  <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-violet-400 mb-3">Everperform</p>
                  <p className="text-sm text-white font-semibold">Matt Von der Muhll</p>
                  <p className="text-xs text-white/50">matt.vondermuhll@everperform.com</p>
                  <p className="text-xs text-white/50">+61 409 133 561</p>
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-cyan-400 mb-3">Eveda</p>
                  <p className="text-sm text-white font-semibold">Lindsey Warner</p>
                  <p className="text-xs text-white/50">lindsey.warner@eveda.com.au</p>
                  <p className="text-xs text-white/50">+61 408 613 173</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex items-center justify-center gap-6 relative z-10">
              <img src={watpacLogo} alt="Watpac" className="h-8 w-auto opacity-50" />
              <img src={evedaLogo} alt="Eveda" className="h-7 w-auto opacity-50" />
              <img src={everperformLogo} alt="Everperform" className="h-5 w-auto opacity-50" />
            </motion.div>

            <motion.p variants={fadeUp} className="text-[10px] text-white/25 mt-8">
              This document is confidential and prepared exclusively for Watpac. © 2026 Everperform & Eveda.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 border-t border-white/[0.06]" data-testid="section-hpp-cta">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.08)_0%,transparent_70%)]" />
          <div className="absolute bottom-0 right-1/3 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.06)_0%,transparent_70%)]" />
        </div>
        <div className="relative max-w-[700px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-10"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-5 py-2 mb-6">
              <Flame className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-bold tracking-[0.1em] uppercase text-amber-400">I Want High Performance</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-4">
              Ready to{" "}
              <span className="bg-gradient-to-r from-amber-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">Perform at Your Best</span>?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/50 leading-relaxed">
              Leave your details below and we'll connect you for a deep dive into the High Performance Professionals program for Watpac. Body and mind — let's unlock your potential.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <LeadCaptureForm />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
