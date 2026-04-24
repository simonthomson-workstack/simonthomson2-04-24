"use client";

/**
 * WHG × Everperform — Defence partner landing page (hidden, /partners/whg).
 *
 * Imagery: each photograph used on this page is described in `defenceImagery`
 * below, which is the single source of truth for both the image map and the
 * on-page credits block (see `<section id="credits">`). When a file in
 * public/assets/defence/ is replaced, update its entry in `defenceImagery`
 * (source, licence, attribution, link) so the credits block stays accurate.
 *
 * The current files are royalty-free stock photographs (Pexels licence,
 * commercial use permitted, no attribution legally required) used as
 * stand-ins for Defence-cleared imagery. They are not ADF-released
 * photographs and carry no rank, badge or unit identifiers. They should be
 * progressively replaced with imagery cleared from the Australian Defence
 * Image Library (images.defence.gov.au) or partner press kits (e.g. ASC,
 * Hanwha Defence Australia, BAE Systems Maritime Australia, Rheinmetall
 * Defence Australia, Babcock), keeping the same filenames.
 */

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Shield,
  ShieldCheck,
  Activity,
  AlertTriangle,
  Anchor,
  Radar,
  Crosshair,
  Compass,
  Target,
  Users,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  CheckCircle2,
  Clock,
  Eye,
  MessageSquare,
  FileCheck,
  Lock,
  BarChart3,
  Layers,
  Globe,
  Building2,
  Plane,
  Ship,
  Truck,
  Wrench,
  Brain,
  HeartPulse,
  Gauge,
  MapPin,
  ScrollText,
} from "lucide-react";
import { DashboardHeroGraphic } from "@/components/dashboard-hero-graphic";

const whgLogo = "/assets/whg-lockup.png";
const everperformLogo = "/assets/Everperform_Logo_White_&_Trans_1774342713551.png";
const macbookFrame = "/assets/Macbook_Pro_Max_14_with_transparent_background_1773610459899.png";

type DefenceImage = {
  key: string;
  src: string;
  caption: string;
  source: string;
  licence: string;
  attribution: string;
  link?: string;
};

// Single source of truth for every photograph on this page. Update an entry
// here when its underlying file in public/assets/defence/ is replaced — the
// image map AND the credits block both read from this list.
const defenceImagery: DefenceImage[] = [
  {
    key: "shipyard",
    src: "/assets/defence/defence_naval_shipyard.jpg",
    caption: "Naval shipbuilding & sustainment",
    source: "Supplied — Australian defence shipbuilding facility",
    licence: "Supplied imagery — used with WHG / partner permission",
    attribution: "Australian defence shipbuilding facility — supplied imagery",
    link: "",
  },
  {
    key: "vehicle",
    src: "/assets/defence/defence_vehicle_manufacturing.jpg",
    caption: "Naval shipbuilding & platform production",
    source: "Supplied — Australian defence shipbuilding facility",
    licence: "Supplied imagery — used with WHG / partner permission",
    attribution: "Australian defence shipbuilding facility — supplied imagery",
    link: "",
  },
  {
    key: "engineering",
    src: "/assets/defence/defence_engineering_facility.jpg",
    caption: "Engineering & sustainment facility",
    source: "Pexels (royalty-free stock)",
    licence: "Pexels licence — commercial use permitted, no attribution required",
    attribution: "Stand-in stock photograph — pending replacement with Australian Defence Image Library cleared imagery",
    link: "https://www.pexels.com/license/",
  },
  {
    key: "infra",
    src: "/assets/defence/defence_infrastructure_works.jpg",
    caption: "Base & infrastructure works",
    source: "Pexels (royalty-free stock)",
    licence: "Pexels licence — commercial use permitted, no attribution required",
    attribution: "Stand-in stock photograph — pending replacement with Defence Estate Works programme imagery",
    link: "https://www.pexels.com/license/",
  },
  {
    key: "remote",
    src: "/assets/defence/northern_australia_remote.jpg",
    caption: "Remote & northern operations",
    source: "Pexels (royalty-free stock)",
    licence: "Pexels licence — commercial use permitted, no attribution required",
    attribution: "Stand-in stock photograph — pending replacement with Australian Defence Image Library northern bases imagery",
    link: "https://www.pexels.com/license/",
  },
  {
    key: "port",
    src: "/assets/defence/defence_port_logistics.jpg",
    caption: "Port & logistics nodes",
    source: "Pexels (royalty-free stock)",
    licence: "Pexels licence — commercial use permitted, no attribution required",
    attribution: "Stand-in stock photograph — pending replacement with cleared port-of-embarkation / sustainment imagery",
    link: "https://www.pexels.com/license/",
  },
  {
    key: "team",
    src: "/assets/defence/defence_engineering_team.jpg",
    caption: "Cleared trades & specialists",
    source: "Pexels (royalty-free stock)",
    licence: "Pexels licence — commercial use permitted, no attribution required",
    attribution: "Stand-in stock photograph — pending replacement with partner press-kit imagery",
    link: "https://www.pexels.com/license/",
  },
  {
    key: "hangar",
    src: "/assets/defence/defence_aircraft_hangar.jpg",
    caption: "Aviation sustainment",
    source: "Pexels (royalty-free stock)",
    licence: "Pexels licence — commercial use permitted, no attribution required",
    attribution: "Stand-in stock photograph — pending replacement with Australian Defence Image Library / Boeing Defence Australia cleared imagery",
    link: "https://www.pexels.com/license/",
  },
];

const img = Object.fromEntries(
  defenceImagery.map((i) => [i.key, i.src]),
) as Record<string, string>;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

type StatAccent = "amber" | "rose" | "steel" | "olive" | "gold";

const statAccentMap: Record<StatAccent, {
  text: string;
  bgSoft: string;
  groupHoverBgMid: string;
  border: string;
  borderStrong: string;
  hoverBorderStrong: string;
  bar: string;
  hoverGlow: string;
}> = {
  amber: {
    text: "text-[#e6c14d]",
    bgSoft: "bg-[#d4af37]/10",
    groupHoverBgMid: "group-hover:bg-[#d4af37]/20",
    border: "border-[#d4af37]/25",
    borderStrong: "border-[#d4af37]/40",
    hoverBorderStrong: "hover:border-[#d4af37]/40",
    bar: "bg-gradient-to-r from-[#d4af37] to-[#e6c14d]",
    hoverGlow: "hover:shadow-[0_0_40px_-10px_rgba(212,175,55,0.4)]",
  },
  gold: {
    text: "text-[#e6c14d]",
    bgSoft: "bg-[#d4af37]/10",
    groupHoverBgMid: "group-hover:bg-[#d4af37]/20",
    border: "border-[#d4af37]/20",
    borderStrong: "border-[#d4af37]/35",
    hoverBorderStrong: "hover:border-[#d4af37]/35",
    bar: "bg-gradient-to-r from-[#d4af37] to-[#e6c14d]",
    hoverGlow: "hover:shadow-[0_0_30px_-10px_rgba(212,175,55,0.3)]",
  },
  rose: {
    text: "text-[#e89a7a]",
    bgSoft: "bg-[#e89a7a]/10",
    groupHoverBgMid: "group-hover:bg-[#e89a7a]/20",
    border: "border-[#e89a7a]/25",
    borderStrong: "border-[#e89a7a]/40",
    hoverBorderStrong: "hover:border-[#e89a7a]/40",
    bar: "bg-gradient-to-r from-[#e89a7a] to-[#f0b094]",
    hoverGlow: "hover:shadow-[0_0_30px_-10px_rgba(232,154,122,0.3)]",
  },
  steel: {
    text: "text-[#a8b8c4]",
    bgSoft: "bg-[#a8b8c4]/10",
    groupHoverBgMid: "group-hover:bg-[#a8b8c4]/20",
    border: "border-[#a8b8c4]/20",
    borderStrong: "border-[#a8b8c4]/35",
    hoverBorderStrong: "hover:border-[#a8b8c4]/35",
    bar: "bg-gradient-to-r from-[#a8b8c4] to-[#c8d4dc]",
    hoverGlow: "hover:shadow-[0_0_30px_-10px_rgba(168,184,196,0.25)]",
  },
  olive: {
    text: "text-[#9bb07a]",
    bgSoft: "bg-[#9bb07a]/10",
    groupHoverBgMid: "group-hover:bg-[#9bb07a]/20",
    border: "border-[#9bb07a]/20",
    borderStrong: "border-[#9bb07a]/35",
    hoverBorderStrong: "hover:border-[#9bb07a]/35",
    bar: "bg-gradient-to-r from-[#9bb07a] to-[#b5c891]",
    hoverGlow: "hover:shadow-[0_0_30px_-10px_rgba(155,176,122,0.25)]",
  },
};

const contextStats: Array<{
  value: string;
  label: string;
  source: string;
  icon: typeof Clock;
  accent: StatAccent;
  category: string;
  pct?: number;
  pctLabel?: string;
  featured?: boolean;
}> = [
  {
    value: "8 / 21",
    label: "Defence Major Projects with in-year schedule slippage (2023–24)",
    source: "ANAO Major Projects Report",
    icon: Clock,
    accent: "amber",
    category: "Delivery risk",
    pct: 38,
    pctLabel: "38% of major programs slipping in-year",
    featured: true,
  },
  {
    value: "7 / 21",
    label: "Defence Major Projects with capability or scope under threat",
    source: "ANAO Major Projects Report",
    icon: AlertTriangle,
    accent: "amber",
    category: "Capability risk",
    pct: 33,
    pctLabel: "33% with capability or scope flagged",
    featured: true,
  },
  {
    value: "3,500 → 8,500+",
    label: "Projected SA defence-industry direct workforce growth into the 2040s",
    source: "Commonwealth / SA Defence Workforce Plan",
    icon: TrendingUp,
    accent: "gold",
    category: "Workforce demand",
  },
  {
    value: "54%",
    label: "Of Australian tradespeople say skills shortages are hurting their mental wellbeing",
    source: "Beyond Blue Steel Blue 2024",
    icon: HeartPulse,
    accent: "rose",
    category: "Wellbeing",
    pct: 54,
  },
  {
    value: "1st",
    label: "Commonwealth employer charged by Comcare over psychosocial risk failures (Defence, 2024)",
    source: "Comcare",
    icon: Shield,
    accent: "steel",
    category: "Regulatory",
  },
  {
    value: "Generational",
    label: "Workforce shortage threatening northern & western Defence base works",
    source: "ASPI",
    icon: Users,
    accent: "steel",
    category: "Workforce supply",
  },
  {
    value: "Prevention",
    label: "Defence & Veteran Mental Health Strategy 2025–30 priority — early intervention, evidence-led action",
    source: "Department of Defence",
    icon: Target,
    accent: "olive",
    category: "Strategy",
  },
  {
    value: "Remote-isolated",
    label: "Work conditions formally recognised as drivers of stress, fatigue & disengagement",
    source: "Comcare / SafeWork NSW",
    icon: MapPin,
    accent: "steel",
    category: "Conditions",
  },
];

const decadeStats = [
  { value: "~A$59B", label: "Defence portfolio budget for 2025–26", source: "Defence Portfolio Budget Statements 2025–26" },
  { value: "~A$425B", label: "Capability investment committed over the next decade — heavily geared to sovereign, locally delivered capability", source: "2026 National Defence Strategy / Integrated Investment Program" },
  { value: "~A$887B", label: "Total Defence spending projected across the decade", source: "2026 National Defence Strategy" },
  { value: "+A$53B", label: "Additional capability spend over the next decade (with ~A$14B brought forward into the next 4 years) — focused on missiles, long-range strike and sovereign manufacturing", source: "2026 NDS / Ministerial commentary" },
];

const phaseTimeline = [
  {
    week: "Week 0–2",
    phase: "MOBILISE",
    title: "Cleared onboarding & baseline",
    desc: "Sovereign-hosted setup across the initial contractor cohort. Baseline psychosocial risk assessment across the 17 SafeWork-recognised hazard dimensions, calibrated to deployed and remote work patterns.",
    icon: Compass,
    color: "from-[#c9a961] to-[#d4af37]",
    accent: "text-[#d4af37]",
  },
  {
    week: "Month 1",
    phase: "DETECT",
    title: "Early warning signals",
    desc: "Continuous, low-friction workforce sensing for fatigue load, role clarity, support access, manager hotspots, and isolation risk. Signals are surfaced before they become claims, attrition, or missed milestones.",
    icon: Radar,
    color: "from-[#8a9aa8] to-[#5a6d7a]",
    accent: "text-[#a8b8c4]",
  },
  {
    week: "Month 2–3",
    phase: "DIRECT",
    title: "Action & assurance",
    desc: "Program leaders and contractor execs receive monthly risk reports with guided conversation frameworks. Every consultation, escalation and follow-up action is captured as a defensible system of record.",
    icon: Crosshair,
    color: "from-[#4a5d3a] to-[#6b7d4f]",
    accent: "text-[#9bb07a]",
  },
  {
    week: "Day 90",
    phase: "REVIEW",
    title: "90-day program assurance review",
    desc: "Formal review of leading-indicator movement, intervention effectiveness, and program-risk linkage. Findings packaged for WHG, prime contractor and ADF program-assurance audiences.",
    icon: FileCheck,
    color: "from-[#c9a961] to-[#b8a374]",
    accent: "text-[#d4af37]",
  },
  {
    week: "Month 4–9",
    phase: "EXTEND",
    title: "Cohort & program extension",
    desc: "Pattern proven on initial cohort extends across additional contractor packages and selected ADF cohorts (remote, high-tempo, low support visibility). Onboarding pathways tightened from cohort 1 learnings.",
    icon: Layers,
    color: "from-[#5a6d7a] to-[#3a4a5a]",
    accent: "text-[#a8b8c4]",
  },
  {
    week: "Month 9–18",
    phase: "ASSURE",
    title: "Capability assurance intelligence",
    desc: "Deidentified cross-cohort intelligence delivered to WHG and program-assurance stakeholders. Trends linked to delivery metrics — schedule, capability availability, retention of cleared skills, claim frequency.",
    icon: ShieldCheck,
    color: "from-[#4a5d3a] to-[#2c3a22]",
    accent: "text-[#9bb07a]",
  },
];

const defencePriorities = [
  {
    icon: Gauge,
    title: "Mission-critical delivery reliability",
    desc: "Convert workforce strain signals into program-risk inputs. Direct attention to the teams, packages and milestones where people risk is most likely to translate into delay or rework.",
    color: "text-[#d4af37]",
    bg: "bg-[#d4af37]/10",
  },
  {
    icon: HeartPulse,
    title: "Prevention-first psychosocial risk",
    desc: "Address the hazards Comcare and SafeWork have already named — job demands, role clarity, remote/isolated work, support access — before they crystallise into claims or harm events.",
    color: "text-[#9bb07a]",
    bg: "bg-[#4a5d3a]/15",
  },
  {
    icon: Users,
    title: "Retention of cleared, scarce skills",
    desc: "Engineering, program management, supply-chain and trades capacity are structurally constrained. Early warning of retention risk and overload concentration protects the scarcest capability.",
    color: "text-[#a8b8c4]",
    bg: "bg-[#5a6d7a]/15",
  },
  {
    icon: MapPin,
    title: "Remote & isolated workforce visibility",
    desc: "Targeted monitoring and support pathways for geographically dispersed teams on northern bases, sustainment yards and field programs — where harm risk and delivery risk both compound.",
    color: "text-[#d4af37]",
    bg: "bg-[#d4af37]/10",
  },
  {
    icon: ScrollText,
    title: "Defensible governance evidence",
    desc: "A complete, audit-ready record of consultation, intervention and outcome — supporting due diligence, WHS regulator engagement, prime-contractor reporting and program-assurance audits.",
    color: "text-[#9bb07a]",
    bg: "bg-[#4a5d3a]/15",
  },
  {
    icon: Brain,
    title: "Reputation & trust protection",
    desc: "A visible, evidence-based prevention posture — protecting workforce, contractor, prime and Defence reputation in an environment of growing public and parliamentary scrutiny.",
    color: "text-[#a8b8c4]",
    bg: "bg-[#5a6d7a]/15",
  },
];

const reportingTiers = [
  {
    title: "Contractor Executives",
    icon: Building2,
    color: "from-[#c9a961] to-[#d4af37]",
    accent: "text-[#d4af37]",
    borderColor: "border-[#d4af37]/25",
    features: [
      "Monthly workforce risk reports per package or site",
      "Manager hotspots & overload concentration",
      "System of record for consultations & interventions",
      "Claims-prevention & resilience evidence pack",
      "Retention-risk early warning on cleared roles",
      "Compliance evidence aligned to WHS psychosocial regs",
    ],
  },
  {
    title: "WHG Aggregate",
    icon: Layers,
    color: "from-[#5a6d7a] to-[#3a4a5a]",
    accent: "text-[#a8b8c4]",
    borderColor: "border-[#a8b8c4]/25",
    features: [
      "Deidentified cross-contractor analytics",
      "Pattern analysis across trades, regions & program types",
      "Workforce-condition benchmarks for the WHG network",
      "Program-effectiveness evidence for prime stakeholders",
      "Insight pack for advocacy and capability planning",
    ],
  },
  {
    title: "ADF Program Assurance",
    icon: ShieldCheck,
    color: "from-[#4a5d3a] to-[#2c3a22]",
    accent: "text-[#9bb07a]",
    borderColor: "border-[#9bb07a]/25",
    features: [
      "Deidentified workforce-risk lens on contractor delivery",
      "Leading indicators linked to schedule & capability risk",
      "Prevention posture evidence for assurance reviews",
      "Trend visibility across northern & sustainment programs",
      "Aligned to Defence MH&W Strategy 2025–30 priorities",
    ],
  },
];

const certifications = [
  { icon: Lock, title: "Australian Data", desc: "Sovereign hosting" },
  { icon: ShieldCheck, title: "ISO 27001 aligned", desc: "Information security" },
  { icon: FileCheck, title: "ISO 9001", desc: "Quality standards" },
  { icon: Shield, title: "SOC 2 controls", desc: "Operational integrity" },
  { icon: Globe, title: "Privacy Act aligned", desc: "Workforce data handling" },
  { icon: ShieldCheck, title: "WHS regulator mapped", desc: "Comcare / SafeWork" },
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
    <div className="relative w-full max-w-[700px] mx-auto">
      <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.16)_0%,rgba(74,93,58,0.08)_40%,transparent_75%)] z-[-1] rounded-3xl" />
      <img
        src={macbookFrame}
        alt="Everperform workforce intelligence dashboard preview"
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

interface DefenceFormState {
  name: string;
  role: string;
  email: string;
  phone: string;
  preferredDates: string;
  notes: string;
}

const emptyForm: DefenceFormState = {
  name: "",
  role: "",
  email: "",
  phone: "",
  preferredDates: "",
  notes: "",
};

function DefenceLeadForm() {
  const [form, setForm] = useState<DefenceFormState>(emptyForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const update =
    (k: keyof DefenceFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setError(null);
    try {
      const res = await fetch("/api/whg-meeting-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          role: form.role,
          email: form.email,
          phone: form.phone,
          preferredDates: form.preferredDates || "Flexible — defence briefing",
          notes: form.notes,
          source: "defence",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json?.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setError(json?.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#0d1a2c]/80 backdrop-blur-xl border border-[#9bb07a]/30 rounded-2xl p-10 text-center"
        data-testid="defence-form-success"
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-[#4a5d3a]/30 flex items-center justify-center mb-5 border border-[#9bb07a]/40">
          <CheckCircle2 className="h-8 w-8 text-[#9bb07a]" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Request received</h3>
        <p className="text-sm text-white/60">
          Matt and Simon have been notified and will be in touch shortly to confirm a defence briefing.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#0d1a2c]/70 backdrop-blur-xl border border-[#d4af37]/20 rounded-2xl p-8 md:p-10 space-y-5"
      data-testid="form-defence-lead"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold tracking-wider uppercase text-[#d4af37]/80 mb-2">Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={update("name")}
            className="w-full bg-[#0a1424] border border-white/[0.1] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#d4af37]/50 transition-colors"
            placeholder="Full name"
            data-testid="input-defence-name"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold tracking-wider uppercase text-[#d4af37]/80 mb-2">Role *</label>
          <input
            type="text"
            required
            value={form.role}
            onChange={update("role")}
            className="w-full bg-[#0a1424] border border-white/[0.1] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#d4af37]/50 transition-colors"
            placeholder="Program lead, contractor exec, etc."
            data-testid="input-defence-role"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold tracking-wider uppercase text-[#d4af37]/80 mb-2">Email *</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            className="w-full bg-[#0a1424] border border-white/[0.1] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#d4af37]/50 transition-colors"
            placeholder="you@organisation.com"
            data-testid="input-defence-email"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold tracking-wider uppercase text-[#d4af37]/80 mb-2">Phone</label>
          <input
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            className="w-full bg-[#0a1424] border border-white/[0.1] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#d4af37]/50 transition-colors"
            placeholder="+61 4XX XXX XXX"
            data-testid="input-defence-phone"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold tracking-wider uppercase text-[#d4af37]/80 mb-2">Preferred briefing window</label>
        <input
          type="text"
          value={form.preferredDates}
          onChange={update("preferredDates")}
          className="w-full bg-[#0a1424] border border-white/[0.1] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#d4af37]/50 transition-colors"
          placeholder="e.g. Next 2–3 weeks, Tue/Thu mornings"
          data-testid="input-defence-dates"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold tracking-wider uppercase text-[#d4af37]/80 mb-2">Notes (optional)</label>
        <textarea
          value={form.notes}
          onChange={update("notes")}
          rows={3}
          className="w-full bg-[#0a1424] border border-white/[0.1] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#d4af37]/50 transition-colors resize-none"
          placeholder="Programs, contractor environment, areas of concern…"
          data-testid="input-defence-notes"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-300" data-testid="text-defence-error">
          {error || "Something went wrong. Please try again."}
        </p>
      )}

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full gap-2 bg-gradient-to-r from-[#c9a961] to-[#d4af37] hover:from-[#d4af37] hover:to-[#e6c14d] border-0 text-[#0a1424] py-6 text-base font-semibold rounded-lg"
        data-testid="button-submit-defence-lead"
      >
        {status === "submitting" ? "Submitting…" : (
          <>
            Request a defence briefing <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <p className="text-[10px] text-white/30 text-center tracking-wide">
        Submissions are routed to the WHG × Everperform partnership leads. Marked as a defence briefing request.
      </p>
    </form>
  );
}

export default function PartnersWhgDefence() {
  return (
    <div className="min-h-screen bg-[#070d18] text-white overflow-x-hidden">
      {/* Faint topographic / insignia geometry layer */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.05]" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(212,175,55,0.4),transparent_50%),radial-gradient(circle_at_80%_60%,rgba(74,93,58,0.4),transparent_55%),radial-gradient(circle_at_50%_100%,rgba(90,109,122,0.4),transparent_60%)]" />
      </div>

      <nav
        className="sticky top-0 z-50 bg-[#070d18]/85 backdrop-blur-xl border-b border-[#d4af37]/15"
        data-testid="nav-defence"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-5">
            <img src={whgLogo} alt="Wilson Hammond Group" className="h-9 md:h-11 w-auto" data-testid="img-whg-logo-nav" />
            <div className="w-px h-8 bg-[#d4af37]/30" />
            <img src={everperformLogo} alt="Everperform" className="h-5 md:h-6 w-auto" data-testid="img-ep-logo-nav" />
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button onClick={() => scrollToSection("context")} className="text-xs font-semibold tracking-wider uppercase text-white/55 hover:text-white transition-colors px-3 py-2 rounded" data-testid="nav-context">Context</button>
            <button onClick={() => scrollToSection("priorities")} className="text-xs font-semibold tracking-wider uppercase text-white/55 hover:text-white transition-colors px-3 py-2 rounded" data-testid="nav-priorities">Priorities</button>
            <button onClick={() => scrollToSection("roadmap")} className="text-xs font-semibold tracking-wider uppercase text-white/55 hover:text-white transition-colors px-3 py-2 rounded" data-testid="nav-roadmap">Roadmap</button>
            <button onClick={() => scrollToSection("platform")} className="text-xs font-semibold tracking-wider uppercase text-white/55 hover:text-white transition-colors px-3 py-2 rounded" data-testid="nav-platform">Platform</button>
            <Button
              size="sm"
              className="gap-1.5 bg-gradient-to-r from-[#c9a961] to-[#d4af37] hover:from-[#d4af37] hover:to-[#e6c14d] border-0 text-[#0a1424] font-semibold"
              onClick={() => scrollToSection("contact")}
              data-testid="button-nav-contact"
            >
              Request briefing <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#d4af37]/10" data-testid="section-defence-hero">
        <div className="absolute inset-0 z-0">
          <img
            src={img.shipyard}
            alt="Heavy industrial shipyard with cranes at dusk — illustrative of defence sustainment environments"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070d18]/70 via-[#070d18]/85 to-[#070d18]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.10)_0%,transparent_65%)]" />
        </div>

        <motion.img
          initial={{ opacity: 0, x: 60, rotate: -6 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          src="/assets/defence/adf-helmet.png"
          alt="Australian Defence Force ballistic combat helmet in MultiCam camouflage"
          className="hidden lg:block pointer-events-none select-none absolute right-[2%] xl:right-[6%] top-1/2 -translate-y-1/2 w-[420px] xl:w-[520px] h-auto object-contain z-[1] drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
          style={{
            filter: "drop-shadow(0 0 80px rgba(212,175,55,0.18))",
          }}
          data-testid="img-defence-hero-helmet"
        />

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 pt-20 pb-16 md:pt-28 md:pb-24 z-[2]">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-4xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full px-5 py-2 mb-8">
              <Shield className="h-4 w-4 text-[#d4af37]" />
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#d4af37]">
                Workforce Intelligence for Defence Program Delivery
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.08] tracking-tight"
              data-testid="text-defence-hero-heading"
            >
              Mission-critical delivery
              <br />
              <span className="bg-gradient-to-r from-[#d4af37] via-[#e6c14d] to-[#c9a961] bg-clip-text text-transparent">
                depends on the people who deliver it.
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-lg md:text-xl text-white/65 max-w-3xl mb-6 leading-relaxed">
              A workforce intelligence and proactive risk-mitigation layer for ADF-related program delivery — built for contractor workforces operating under remote, security-constrained, schedule-sensitive conditions, and extending to selected ADF cohorts where prevention is the priority.
            </motion.p>

            <motion.p variants={fadeUp} className="text-sm text-white/45 max-w-2xl mb-10">
              A partnership between Wilson Hammond Group and Everperform — translating early warning signals into measured action, defensible governance, and protected program reliability.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="gap-2 bg-gradient-to-r from-[#c9a961] to-[#d4af37] hover:from-[#d4af37] hover:to-[#e6c14d] border-0 text-[#0a1424] px-8 py-6 text-base font-semibold"
                onClick={() => scrollToSection("contact")}
                data-testid="button-hero-cta"
              >
                Request a defence briefing <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-[#d4af37]/30 text-white/80 hover:text-white hover:bg-[#d4af37]/10 px-8 py-6 text-base bg-transparent"
                onClick={() => scrollToSection("context")}
                data-testid="button-hero-context"
              >
                Understand the context
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CONTEXT STATS */}
      <section id="context" className="relative py-20 md:py-24 border-b border-white/[0.06]" data-testid="section-context">
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mb-12">
            <motion.p variants={fadeUp} className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#9bb07a] mb-3">
              The operating context
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-5" data-testid="text-context-heading">
              Defence delivery is colliding with a structural{" "}
              <span className="bg-gradient-to-r from-[#d4af37] to-[#e6c14d] bg-clip-text text-transparent">workforce constraint</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/55 leading-relaxed">
              Public evidence from ANAO, ASPI, Comcare, Safe Work Australia, the Royal Commission into Defence and Veteran Suicide, and the Department of Defence describes the same pattern: scarce skills, remote conditions, intense schedule pressure, schedule slippage, capability under threat, and rising psychosocial exposure. People risk has become program risk.
            </motion.p>
          </motion.div>

          {/* Featured pair — delivery & capability risk */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5"
          >
            {contextStats.filter((s) => s.featured).map((stat, idx) => {
              const Icon = stat.icon;
              const acc = statAccentMap[stat.accent];
              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`group relative bg-gradient-to-br from-[#0d1a2c]/85 to-[#0a1424]/65 border ${acc.borderStrong} rounded-2xl p-6 md:p-7 backdrop-blur-sm overflow-hidden ${acc.hoverGlow} transition-shadow duration-500`}
                  data-testid={`context-stat-featured-${idx}`}
                >
                  <div className={`absolute -top-16 -right-16 w-56 h-56 ${acc.bgSoft} rounded-full blur-3xl opacity-60 group-hover:opacity-90 transition-opacity duration-500`} />
                  <div className={`absolute top-0 left-0 right-0 h-[2px] ${acc.bar} opacity-70`} />

                  <div className="relative flex items-center justify-between mb-5">
                    <div className={`inline-flex items-center gap-2 ${acc.bgSoft} ${acc.text} border ${acc.border} rounded-full px-3 py-1`}>
                      <Icon className="h-3.5 w-3.5" />
                      <span className="text-[10px] font-bold tracking-[0.18em] uppercase">{stat.category}</span>
                    </div>
                    <span className="text-[9px] text-white/30 uppercase tracking-wider">ANAO 2023–24</span>
                  </div>

                  <p className="relative text-5xl md:text-6xl font-bold bg-gradient-to-b from-[#f1d472] via-[#e6c14d] to-[#b8902e] bg-clip-text text-transparent mb-4 leading-none tracking-tight tabular-nums">
                    {stat.value}
                  </p>

                  {stat.pct !== undefined && (
                    <div className="relative mb-5">
                      <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${stat.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
                          className={`h-full ${acc.bar} relative`}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </motion.div>
                      </div>
                      {stat.pctLabel && (
                        <p className="text-[10px] text-white/45 mt-2 tabular-nums tracking-wide">{stat.pctLabel}</p>
                      )}
                    </div>
                  )}

                  <p className="relative text-sm text-white/75 leading-relaxed mb-3">{stat.label}</p>
                  <p className="relative text-[9px] text-white/35 uppercase tracking-wider">{stat.source}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Compact grid — remaining stats */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {contextStats.filter((s) => !s.featured).map((stat, idx) => {
              const Icon = stat.icon;
              const acc = statAccentMap[stat.accent];
              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={`group relative bg-[#0d1a2c]/55 border ${acc.border} ${acc.hoverBorderStrong} rounded-xl p-5 backdrop-blur-sm overflow-hidden transition-all duration-300`}
                  data-testid={`context-stat-compact-${idx}`}
                >
                  <div className={`absolute top-0 left-0 right-0 h-[2px] ${acc.bar} opacity-0 group-hover:opacity-80 transition-opacity duration-300`} />

                  <div className="flex items-start gap-3 mb-3">
                    <div className={`inline-flex items-center justify-center ${acc.bgSoft} ${acc.text} border ${acc.border} rounded-lg w-9 h-9 shrink-0 ${acc.groupHoverBgMid} transition-colors`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className={`text-[9px] font-bold tracking-[0.15em] uppercase ${acc.text} mt-2`}>{stat.category}</span>
                  </div>

                  <p className={`text-2xl md:text-[28px] font-bold ${acc.text} mb-2 leading-tight tracking-tight`}>
                    {stat.value}
                  </p>

                  {stat.pct !== undefined && (
                    <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden mb-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${stat.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                        className={`h-full ${acc.bar}`}
                      />
                    </div>
                  )}

                  <p className="text-xs text-white/60 leading-relaxed mb-2">{stat.label}</p>
                  <p className="text-[9px] text-white/30 uppercase tracking-wider">{stat.source}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mt-16"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-3">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#d4af37] whitespace-nowrap">
                The decade of investment
              </p>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />
            </motion.div>
            <motion.p variants={fadeUp} className="text-base text-white/55 leading-relaxed max-w-3xl mb-8">
              The 2026 National Defence Strategy locks in a generational scale-up of capability investment — much of it explicitly geared toward sovereign, locally delivered shipbuilding, missile manufacturing, land systems and sustainment. The capability is only as defensible as the workforce that delivers it.
            </motion.p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {decadeStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  className="bg-gradient-to-br from-[#0d1a2c]/80 to-[#0a1424]/60 border border-[#d4af37]/25 rounded-xl p-5 backdrop-blur-sm relative overflow-hidden"
                  data-testid={`decade-stat-${idx}`}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/[0.05] rounded-full blur-2xl" />
                  <p className="relative text-2xl md:text-3xl font-bold bg-gradient-to-b from-[#e6c14d] to-[#c9a961] bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </p>
                  <p className="relative text-xs text-white/65 leading-relaxed mb-1">{stat.label}</p>
                  <p className="relative text-[9px] text-white/35 uppercase tracking-wider">{stat.source}</p>
                </motion.div>
              ))}
            </div>

            <p className="text-[10px] text-white/30 italic mt-4 max-w-3xl">
              Public budget documents group capability investment by stream (maritime, land, air, enablers) rather than by &ldquo;locally made vs imported&rdquo;. Figures shown are defensible approximations sourced from the 2026 NDS, the Integrated Investment Program, and the 2025–26 Defence Portfolio Budget Statements.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PEOPLE RISK → PROGRAM RISK */}
      <section className="relative py-20 md:py-24 border-b border-white/[0.06]" data-testid="section-cascade">
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 items-center mb-16">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-[#5a6d7a]/15 border border-[#a8b8c4]/25 rounded-full px-5 py-2 mb-6">
                <AlertTriangle className="h-4 w-4 text-[#a8b8c4]" />
                <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#a8b8c4]">From people risk to delivery risk</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-5" data-testid="text-cascade-heading">
                Workforce strain is{" "}
                <span className="bg-gradient-to-r from-[#a8b8c4] to-[#d4af37] bg-clip-text text-transparent">a credible, under-managed contributor</span>{" "}
                to capability under-delivery.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base text-white/55 leading-relaxed mb-4">
                ASPI has warned that capacity constraints, labour shortages, high labour cost and industry reluctance threaten timely, budget-compliant delivery of northern and western Defence base upgrades. ANAO's 2023–24 Major Projects Report found 8 of 21 projects experienced in-year schedule slippage and 7 had capability or scope under threat.
              </motion.p>
              <motion.p variants={fadeUp} className="text-base text-white/55 leading-relaxed">
                Comcare's 2024 charging of the Department of Defence over alleged psychosocial risk failures — the first Commonwealth employer matter of its kind — confirms that prevention, early intervention and evidence-led action are now expectations, not options.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-[#d4af37]/20 shadow-2xl">
                <img
                  src={img.vehicle}
                  alt="Defence shipbuilding hall — workforce in PPE inspecting a naval vessel under construction"
                  className="w-full h-[320px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070d18]/80 via-[#070d18]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#d4af37]">Defence-industry production</p>
                  <p className="text-xs text-white/70">Where scarce skills and intense tempo compound risk</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Cascade cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              {
                icon: HeartPulse,
                title: "Workforce condition",
                desc: "High job demands, role ambiguity, remote/isolated work, weak support visibility, fatigue load.",
                accent: "text-[#9bb07a]",
                bg: "bg-[#4a5d3a]/15",
                border: "border-[#9bb07a]/25",
              },
              {
                icon: AlertTriangle,
                title: "Leading-indicator harm",
                desc: "Burnout, attrition risk, claim formation, manager hotspots, disengagement, presenteeism.",
                accent: "text-[#d4af37]",
                bg: "bg-[#d4af37]/10",
                border: "border-[#d4af37]/25",
              },
              {
                icon: Clock,
                title: "Program impact",
                desc: "Slippage, rework, claim cost, lost time, milestone risk, expenditure premium, audit exposure.",
                accent: "text-[#a8b8c4]",
                bg: "bg-[#5a6d7a]/15",
                border: "border-[#a8b8c4]/25",
              },
              {
                icon: ShieldCheck,
                title: "Capability impact",
                desc: "Reduced availability of estate, sustainment, vehicles and platforms when Defence needs them.",
                accent: "text-[#d4af37]",
                bg: "bg-[#d4af37]/10",
                border: "border-[#d4af37]/25",
              },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.title}
                  variants={fadeUp}
                  className={`${c.bg} ${c.border} border rounded-xl p-5`}
                  data-testid={`cascade-${c.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <Icon className={`h-5 w-5 ${c.accent} mb-3`} />
                  <h3 className="text-sm font-bold text-white mb-2">{c.title}</h3>
                  <p className="text-xs text-white/55 leading-relaxed">{c.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* PRIORITIES */}
      <section id="priorities" className="relative py-20 md:py-24 border-b border-white/[0.06]" data-testid="section-priorities">
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mx-auto text-center mb-14">
            <motion.p variants={fadeUp} className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#d4af37] mb-3">
              Defence-aligned priorities
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-5" data-testid="text-priorities-heading">
              What this partnership protects
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/55 leading-relaxed">
              The conversation isn't a wellbeing add-on. It's a measurable layer of program assurance — aligned to the Defence and Veteran Mental Health and Wellbeing Strategy 2025–2030 emphasis on prevention, early intervention and evidence-led action.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {defencePriorities.map((p) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  variants={fadeUp}
                  className="bg-[#0d1a2c]/55 border border-[#d4af37]/15 rounded-2xl p-6 hover:bg-[#0d1a2c]/75 hover:border-[#d4af37]/30 transition-colors"
                  data-testid={`priority-${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                >
                  <div className={`w-10 h-10 rounded-lg ${p.bg} flex items-center justify-center mb-4 border border-white/10`}>
                    <Icon className={`h-5 w-5 ${p.color}`} />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-xs text-white/55 leading-relaxed">{p.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="relative py-20 md:py-24 border-b border-white/[0.06]" data-testid="section-roadmap">
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mb-14">
            <motion.p variants={fadeUp} className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#9bb07a] mb-3">
              Phased deployment
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-5" data-testid="text-roadmap-heading">
              From mobilise to capability assurance
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/55 leading-relaxed">
              A measured, six-stage deployment that proves the pattern on an initial contractor cohort, validates at 90 days, then extends across additional packages and selected ADF cohorts.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {phaseTimeline.map((p, idx) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="relative bg-[#0d1a2c]/60 border border-[#d4af37]/15 rounded-2xl p-6"
                  data-testid={`phase-${p.phase.toLowerCase()}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${p.color} flex items-center justify-center`}>
                      <Icon className="h-5 w-5 text-[#0a1424]" />
                    </div>
                    <div className="text-right">
                      <p className={`text-[10px] font-bold tracking-[0.2em] uppercase ${p.accent}`}>{p.phase}</p>
                      <p className="text-[10px] text-white/40 mt-1">{p.week}</p>
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-xs text-white/55 leading-relaxed">{p.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* THE OPPORTUNITY — workforce intelligence model */}
      <section className="relative py-20 md:py-24 border-b border-white/[0.06] overflow-hidden" data-testid="section-tiers">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#d4af37]/[0.035] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#9bb07a]/[0.035] rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Section header */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mx-auto text-center mb-16">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full px-4 py-1.5 mb-4">
              <Target className="h-3.5 w-3.5 text-[#d4af37]" />
              <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#d4af37]">The opportunity</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-5" data-testid="text-tiers-heading">
              A workforce intelligence model for{" "}
              <span className="bg-gradient-to-r from-[#d4af37] to-[#e6c14d] bg-clip-text text-transparent">safety</span>,{" "}
              <span className="bg-gradient-to-r from-[#a8b8c4] to-[#c8d4dc] bg-clip-text text-transparent">security</span>{" "}
              and{" "}
              <span className="bg-gradient-to-r from-[#9bb07a] to-[#b5c891] bg-clip-text text-transparent">certainty of delivery</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/60 leading-relaxed">
              The opportunity is to build proactive management and support across every cohort that delivers Defence capability — deployed service members, on-leave personnel, cleared contractors and the wider supporting workforce. One continuous lens on psychosocial safety, retention and wellbeing — translated into program-grade assurance.
            </motion.p>
          </motion.div>

          {/* Block A — Cohort coverage */}
          <div className="mb-20">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex items-center gap-3 mb-8 max-w-3xl">
              <div className="h-px flex-1 bg-gradient-to-r from-[#d4af37]/40 via-[#d4af37]/15 to-transparent" />
              <motion.p variants={fadeUp} className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#d4af37] whitespace-nowrap">
                One model · every workforce cohort
              </motion.p>
              <div className="h-px flex-1 bg-gradient-to-l from-[#d4af37]/40 via-[#d4af37]/15 to-transparent" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {[
                {
                  key: "deployed",
                  title: "Deployed personnel",
                  desc: "Service men and women on operations, exercises and high-tempo deployments — where isolation, fatigue and access to support carry the greatest risk weight.",
                  focus: ["Fatigue & operational tempo", "Isolation & connection", "Access to support"],
                  icon: ShieldCheck,
                  accentText: "text-[#e6c14d]",
                  accentBg: "bg-[#d4af37]/12",
                  accentBorder: "border-[#d4af37]/30",
                  hoverBorder: "hover:border-[#d4af37]/50",
                  bar: "bg-gradient-to-r from-[#d4af37] to-[#e6c14d]",
                },
                {
                  key: "on-leave",
                  title: "On-leave & transition",
                  desc: "Reservists, personnel on leave, those between deployments and post-service transition — where continuity of support is the difference between recovery and risk.",
                  focus: ["Reintegration & recovery", "Continuity of care", "Transition readiness"],
                  icon: HeartPulse,
                  accentText: "text-[#b5c891]",
                  accentBg: "bg-[#9bb07a]/12",
                  accentBorder: "border-[#9bb07a]/30",
                  hoverBorder: "hover:border-[#9bb07a]/50",
                  bar: "bg-gradient-to-r from-[#9bb07a] to-[#b5c891]",
                },
                {
                  key: "contractors",
                  title: "Cleared contractors",
                  desc: "Sustainment partners, primes and trades on bases, ports, hangars and shipyards — the workforce the capability literally cannot be delivered without.",
                  focus: ["Schedule & delivery pressure", "Cleared-role retention", "Cross-package consistency"],
                  icon: Wrench,
                  accentText: "text-[#c8d4dc]",
                  accentBg: "bg-[#a8b8c4]/12",
                  accentBorder: "border-[#a8b8c4]/30",
                  hoverBorder: "hover:border-[#a8b8c4]/50",
                  bar: "bg-gradient-to-r from-[#a8b8c4] to-[#c8d4dc]",
                },
                {
                  key: "supporting",
                  title: "Supporting workforce",
                  desc: "Civilian APS, base support, families and the broader ecosystem that holds the mission together — visible, supported and counted in the same model.",
                  focus: ["Manager load & overload", "Cross-cohort visibility", "Whole-of-base wellbeing"],
                  icon: Users,
                  accentText: "text-[#e6c14d]",
                  accentBg: "bg-[#d4af37]/10",
                  accentBorder: "border-[#d4af37]/25",
                  hoverBorder: "hover:border-[#d4af37]/45",
                  bar: "bg-gradient-to-r from-[#d4af37] via-[#9bb07a] to-[#a8b8c4]",
                },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={c.key}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`group relative bg-[#0d1a2c]/65 border ${c.accentBorder} ${c.hoverBorder} rounded-2xl p-5 backdrop-blur-sm overflow-hidden transition-all duration-300 flex flex-col`}
                    data-testid={`cohort-${c.key}`}
                  >
                    <div className={`absolute top-0 left-0 right-0 h-[2px] ${c.bar} opacity-60 group-hover:opacity-100 transition-opacity`} />
                    <div className={`absolute -bottom-12 -right-12 w-40 h-40 ${c.accentBg} rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-500`} />

                    <div className="relative flex items-center justify-between mb-4">
                      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${c.accentBg} border ${c.accentBorder} ${c.accentText}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="relative text-base font-bold text-white mb-2 leading-tight">{c.title}</h3>
                    <p className="relative text-xs text-white/60 leading-relaxed mb-4">{c.desc}</p>

                    <ul className="relative mt-auto space-y-1.5">
                      {c.focus.map((f) => (
                        <li key={f} className={`flex items-start gap-1.5 text-[11px] ${c.accentText}`}>
                          <span className={`inline-block w-1 h-1 rounded-full ${c.accentBg.replace("/12", "/80").replace("/10", "/80")} mt-1.5 shrink-0`} />
                          <span className="text-white/70">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xs text-white/45 italic text-center mt-6 max-w-3xl mx-auto"
            >
              Individual support pathways stay protected. Cohort-level patterns flow up — without compromising worker trust.
            </motion.p>
          </div>

          {/* Block B — Reporting tiers (existing) */}
          <div className="mb-20">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex items-center gap-3 mb-8 max-w-3xl">
              <div className="h-px flex-1 bg-gradient-to-r from-[#a8b8c4]/40 via-[#a8b8c4]/15 to-transparent" />
              <motion.p variants={fadeUp} className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#a8b8c4] whitespace-nowrap">
                The right insight · at every level
              </motion.p>
              <div className="h-px flex-1 bg-gradient-to-l from-[#a8b8c4]/40 via-[#a8b8c4]/15 to-transparent" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {reportingTiers.map((t) => {
                const Icon = t.icon;
                return (
                  <motion.div
                    key={t.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className={`bg-[#0d1a2c]/65 border ${t.borderColor} rounded-2xl p-7 flex flex-col`}
                    data-testid={`tier-${t.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center mb-5`}>
                      <Icon className="h-6 w-6 text-[#0a1424]" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-4">{t.title}</h3>
                    <ul className="space-y-2.5">
                      {t.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-white/65 leading-relaxed">
                          <CheckCircle className={`h-3.5 w-3.5 ${t.accent} mt-0.5 shrink-0`} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Block C — Three certainties */}
          <div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex items-center gap-3 mb-8 max-w-3xl">
              <div className="h-px flex-1 bg-gradient-to-r from-[#9bb07a]/40 via-[#9bb07a]/15 to-transparent" />
              <motion.p variants={fadeUp} className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#9bb07a] whitespace-nowrap">
                What it delivers · three certainties
              </motion.p>
              <div className="h-px flex-1 bg-gradient-to-l from-[#9bb07a]/40 via-[#9bb07a]/15 to-transparent" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-3 gap-5"
            >
              {[
                {
                  key: "safety",
                  title: "Safety",
                  subtitle: "Psychosocial risk, mitigated proactively",
                  desc: "17-dimension WHS-aligned monitoring across every cohort. Hazards surfaced and acted on before they become claims, incidents or harm.",
                  icon: Shield,
                  metric: "Proactive · 17 hazards",
                  accentText: "text-[#e6c14d]",
                  accentBg: "bg-[#d4af37]/12",
                  accentBorder: "border-[#d4af37]/35",
                  hoverGlow: "hover:shadow-[0_0_40px_-10px_rgba(212,175,55,0.4)]",
                  bar: "bg-gradient-to-r from-[#d4af37] to-[#e6c14d]",
                },
                {
                  key: "security",
                  title: "Security",
                  subtitle: "Cleared workforce, retained and ready",
                  desc: "Early warning on disengagement, attrition risk and manager overload — protecting the cleared, capable workforce that capability depends on.",
                  icon: Lock,
                  metric: "Retention · readiness",
                  accentText: "text-[#c8d4dc]",
                  accentBg: "bg-[#a8b8c4]/12",
                  accentBorder: "border-[#a8b8c4]/35",
                  hoverGlow: "hover:shadow-[0_0_40px_-10px_rgba(168,184,196,0.35)]",
                  bar: "bg-gradient-to-r from-[#a8b8c4] to-[#c8d4dc]",
                },
                {
                  key: "certainty",
                  title: "Certainty of delivery",
                  subtitle: "Capability programs, defensibly on track",
                  desc: "Workforce-condition leading indicators connected to schedule and capability risk — assurance evidence Defence and prime stakeholders can act on.",
                  icon: Target,
                  metric: "Schedule · capability",
                  accentText: "text-[#b5c891]",
                  accentBg: "bg-[#9bb07a]/12",
                  accentBorder: "border-[#9bb07a]/35",
                  hoverGlow: "hover:shadow-[0_0_40px_-10px_rgba(155,176,122,0.35)]",
                  bar: "bg-gradient-to-r from-[#9bb07a] to-[#b5c891]",
                },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={c.key}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`group relative bg-gradient-to-br from-[#0d1a2c]/85 to-[#0a1424]/65 border ${c.accentBorder} rounded-2xl p-7 backdrop-blur-sm overflow-hidden ${c.hoverGlow} transition-shadow duration-500`}
                    data-testid={`certainty-${c.key}`}
                  >
                    <div className={`absolute top-0 left-0 right-0 h-[2px] ${c.bar} opacity-70`} />
                    <div className={`absolute -top-16 -right-16 w-56 h-56 ${c.accentBg} rounded-full blur-3xl opacity-60 group-hover:opacity-90 transition-opacity duration-500`} />

                    <div className="relative flex items-center justify-between mb-5">
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${c.accentBg} border ${c.accentBorder} ${c.accentText}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className={`text-[10px] font-bold tracking-[0.15em] uppercase ${c.accentText}`}>{c.metric}</span>
                    </div>

                    <h3 className="relative text-2xl md:text-[26px] font-bold text-white mb-2 leading-tight">{c.title}</h3>
                    <p className={`relative text-sm font-semibold ${c.accentText} mb-3 leading-snug`}>{c.subtitle}</p>
                    <p className="relative text-sm text-white/65 leading-relaxed">{c.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SIGNAL → SUPPORT → SECURE FLOW */}
      <section id="signal-support-secure" className="relative py-20 md:py-24 border-b border-white/[0.06] overflow-hidden" data-testid="section-signal-support-secure">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#d4af37]/[0.04] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#9bb07a]/[0.04] rounded-full blur-3xl" />
          {/* Section-wide sweep — left → right loop synchronised with step pulses */}
          <motion.div
            className="absolute inset-y-0 w-[35%] bg-gradient-to-r from-transparent via-white/[0.035] to-transparent"
            initial={{ left: "-35%" }}
            animate={{ left: ["-35%", "100%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            aria-hidden
          />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center mb-14"
          >
            <motion.p variants={fadeUp} className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#d4af37] mb-3">
              The operating loop
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-5" data-testid="text-flow-heading">
              From{" "}
              <span className="bg-gradient-to-r from-[#d4af37] to-[#e6c14d] bg-clip-text text-transparent">signal</span>{" "}
              to{" "}
              <span className="bg-gradient-to-r from-[#9bb07a] to-[#b5c891] bg-clip-text text-transparent">support</span>{" "}
              to{" "}
              <span className="bg-gradient-to-r from-[#a8b8c4] to-[#e6c14d] bg-clip-text text-transparent">secure</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base text-white/55 leading-relaxed">
              Early warning signals enable swift, targeted support to exactly the people who need it, when they need it — closing the loop with continuous assurance that defence capability stays safe, ready and protected.
            </motion.p>
          </motion.div>

          {/* Flow row — 3 steps with animated connectors */}
          <div className="relative">
            {/* Animated connector line (desktop only) */}
            <div className="hidden md:block absolute top-[88px] left-[16.66%] right-[16.66%] h-px pointer-events-none">
              {/* Base gradient line — draws in once */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: "easeOut", delay: 0.4 }}
                style={{ transformOrigin: "left center" }}
                className="h-full bg-gradient-to-r from-[#d4af37]/60 via-[#9bb07a]/60 to-[#a8b8c4]/60"
              />
              {/* Flowing trailing streak — travels left → right and loops */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-full h-[3px] w-32 rounded-full bg-gradient-to-r from-transparent via-white/40 to-white/90 blur-[1px]"
                initial={{ left: "0%" }}
                animate={{ left: ["0%", "100%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden
              />
              {/* Bright comet head */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_18px_4px_rgba(255,255,255,0.7)]"
                initial={{ left: "0%" }}
                animate={{ left: ["0%", "100%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden
              />
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10"
            >
              {[
                {
                  step: "01",
                  key: "signal",
                  title: "Signal",
                  tagline: "Early warning signals — surfaced before they become claims",
                  desc: "Continuous, low-friction pulses across the SafeWork-recognised psychosocial dimensions, calibrated for deployed and remote work patterns. Fatigue load, role clarity, support access, isolation risk and manager hotspots are surfaced as leading indicators — not lagging incidents.",
                  img: "/assets/defence/signal-adf.png",
                  imgAlt: "Everperform pulse survey on a personal device — illustrative",
                  imgPosition: "object-center",
                  accentText: "text-[#e6c14d]",
                  accentBg: "bg-[#d4af37]/15",
                  accentBorder: "border-[#d4af37]/35",
                  accentRing: "ring-[#d4af37]/40",
                  accentBar: "bg-gradient-to-r from-[#d4af37] to-[#e6c14d]",
                  pulseColor: "bg-[#d4af37]/40",
                  icon: Radar,
                  pillars: ["Continuous sensing", "17 hazard dimensions", "Deployed-context calibration"],
                },
                {
                  step: "02",
                  key: "support",
                  title: "Support",
                  tagline: "Swift, targeted support — to exactly who needs it, when they need it",
                  desc: "Manager hotspots and individual signals trigger guided conversation frameworks, structured check-ins, and curated support pathways. Every consultation, escalation and follow-up is captured as a defensible record — connecting the right person to the right help, fast.",
                  img: "/assets/defence/support-adf.jpg",
                  imgAlt: "ADF members supporting one another — illustrative",
                  imgPosition: "object-top",
                  accentText: "text-[#b5c891]",
                  accentBg: "bg-[#9bb07a]/15",
                  accentBorder: "border-[#9bb07a]/35",
                  accentRing: "ring-[#9bb07a]/40",
                  accentBar: "bg-gradient-to-r from-[#9bb07a] to-[#b5c891]",
                  pulseColor: "bg-[#9bb07a]/40",
                  icon: HeartPulse,
                  pillars: ["Guided conversations", "Targeted intervention", "Defensible record of action"],
                },
                {
                  step: "03",
                  key: "secure",
                  title: "Secure",
                  tagline: "Connect, continue and secure — defence capability protected, proactively",
                  desc: "Realign and reinforce: signals close the loop into program-assurance evidence, leadership reporting and continuous-improvement cycles. Workforce condition becomes a defensible input to capability readiness — keeping people, programs and the mission safe at every opportunity.",
                  img: "/assets/defence/secure-adf.jpg",
                  imgAlt: "ADF formation on parade — illustrative",
                  imgPosition: "object-top",
                  accentText: "text-[#c8d4dc]",
                  accentBg: "bg-[#a8b8c4]/15",
                  accentBorder: "border-[#a8b8c4]/35",
                  accentRing: "ring-[#a8b8c4]/40",
                  accentBar: "bg-gradient-to-r from-[#a8b8c4] to-[#e6c14d]",
                  pulseColor: "bg-[#a8b8c4]/40",
                  icon: ShieldCheck,
                  pillars: ["Program-assurance evidence", "Continuous improvement loop", "Capability readiness"],
                },
              ].map((s, idx) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.key}
                    variants={fadeUp}
                    className="relative flex flex-col items-center text-center"
                    data-testid={`flow-step-${s.key}`}
                  >
                    {/* Image with pulse rings */}
                    <div className="relative mb-5">
                      {/* Pulse rings — slow, sequential L→R, looping (6s cycle, 2s offset per step) */}
                      <motion.span
                        className={`absolute inset-0 rounded-full ${s.pulseColor}`}
                        initial={{ scale: 1, opacity: 0 }}
                        animate={{ scale: [1, 1.5, 1.75, 1.75], opacity: [0.6, 0.18, 0, 0] }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeOut",
                          times: [0, 0.22, 0.4, 1],
                          delay: idx * 2,
                        }}
                        aria-hidden
                      />
                      <motion.span
                        className={`absolute inset-0 rounded-full ${s.pulseColor}`}
                        initial={{ scale: 1, opacity: 0 }}
                        animate={{ scale: [1, 1.3, 1.5, 1.5], opacity: [0.45, 0.12, 0, 0] }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeOut",
                          times: [0, 0.18, 0.34, 1],
                          delay: idx * 2 + 0.6,
                        }}
                        aria-hidden
                      />

                      {/* Image circle */}
                      <div className={`relative w-44 h-44 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full overflow-hidden border-2 ${s.accentBorder} ring-4 ${s.accentRing} ring-offset-4 ring-offset-[#070d18] shadow-2xl`}>
                        <img
                          src={s.img}
                          alt={s.imgAlt}
                          className={`w-full h-full object-cover ${s.imgPosition}`}
                          data-testid={`flow-img-${s.key}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070d18]/40 via-transparent to-transparent" />
                      </div>

                      {/* Step number badge */}
                      <div className={`absolute -top-2 -right-2 w-10 h-10 rounded-full ${s.accentBg} ${s.accentBorder} border-2 backdrop-blur-sm flex items-center justify-center`}>
                        <span className={`text-[11px] font-bold tracking-wider ${s.accentText}`}>{s.step}</span>
                      </div>

                      {/* Icon badge bottom */}
                      <div className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full ${s.accentBg} ${s.accentBorder} border-2 backdrop-blur-sm flex items-center justify-center`}>
                        <Icon className={`h-5 w-5 ${s.accentText}`} />
                      </div>
                    </div>

                    {/* Title + content */}
                    <div className="w-full max-w-sm">
                      <p className={`text-[10px] font-bold tracking-[0.22em] uppercase ${s.accentText} mb-2`}>
                        Step {s.step}
                      </p>
                      <h3 className={`text-2xl md:text-3xl font-bold text-white mb-3 leading-tight`} data-testid={`flow-title-${s.key}`}>
                        {s.title}
                      </h3>
                      <p className={`text-sm font-semibold ${s.accentText} mb-3 leading-snug`}>
                        {s.tagline}
                      </p>
                      <p className="text-sm text-white/60 leading-relaxed mb-5">
                        {s.desc}
                      </p>

                      {/* Pillar chips */}
                      <ul className="flex flex-wrap justify-center gap-1.5">
                        {s.pillars.map((pl) => (
                          <li
                            key={pl}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${s.accentBg} border ${s.accentBorder} ${s.accentText} text-[10px] font-medium tracking-wide`}
                          >
                            {pl}
                          </li>
                        ))}
                      </ul>

                      {/* Accent bar */}
                      <div className={`h-[2px] w-16 ${s.accentBar} rounded-full mx-auto mt-5 opacity-70`} />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Continuous-loop footer band */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 relative bg-gradient-to-r from-[#d4af37]/[0.08] via-[#9bb07a]/[0.08] to-[#a8b8c4]/[0.08] border border-white/10 rounded-2xl p-6 md:p-7 backdrop-blur-sm overflow-hidden"
            data-testid="flow-loop-footer"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#d4af37] via-[#9bb07a] to-[#a8b8c4] opacity-70" />
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
              <div className="flex items-center gap-3 shrink-0">
                <div className="w-11 h-11 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center">
                  <Activity className="h-5 w-5 text-[#d4af37]" />
                </div>
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-white">
                  A continuous loop — not a one-off survey
                </p>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">
                Every signal that triggers support strengthens the next reading. Every secured outcome compounds capability assurance — quietly, defensibly, on the schedule the mission demands.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PLATFORM SHOWCASE */}
      <section id="platform" className="relative py-20 md:py-24 border-b border-white/[0.06]" data-testid="section-platform">
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#d4af37] mb-3">
                The platform
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-5" data-testid="text-platform-heading">
                One pane for{" "}
                <span className="bg-gradient-to-r from-[#d4af37] to-[#e6c14d] bg-clip-text text-transparent">
                  workforce condition, action and assurance
                </span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base text-white/55 leading-relaxed mb-6">
                Continuous workforce sensing, leading-indicator analytics, manager enablement, and a defensible system of record. Designed for dispersed contractor teams and high-tempo program environments — sovereign-hosted, privacy-conscious, action-oriented.
              </motion.p>
              <motion.ul variants={stagger} className="space-y-3 mb-8">
                {[
                  { icon: Radar, text: "Low-friction pulse — calibrated for deployed and remote work patterns" },
                  { icon: Eye, text: "Leading-indicator dashboards for program leaders and contractor execs" },
                  { icon: MessageSquare, text: "Guided manager conversations with capture for governance evidence" },
                  { icon: BarChart3, text: "Deidentified aggregate intelligence for WHG and assurance audiences" },
                  { icon: Lock, text: "Australian sovereign data hosting with privacy-by-design controls" },
                ].map((f) => {
                  const Icon = f.icon;
                  return (
                    <motion.li key={f.text} variants={fadeUp} className="flex items-start gap-3 text-sm text-white/65">
                      <div className="w-7 h-7 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center shrink-0">
                        <Icon className="h-3.5 w-3.5 text-[#d4af37]" />
                      </div>
                      <span className="leading-relaxed">{f.text}</span>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <motion.div variants={fadeUp} className="grid grid-cols-3 gap-2">
                {certifications.map((c) => {
                  const Icon = c.icon;
                  return (
                    <div key={c.title} className="bg-[#0d1a2c]/60 border border-[#d4af37]/15 rounded-lg p-3 text-center" data-testid={`cert-${c.title.toLowerCase().replace(/\s+/g, "-")}`}>
                      <Icon className="h-4 w-4 text-[#d4af37] mx-auto mb-1.5" />
                      <p className="text-[10px] font-bold text-white leading-tight">{c.title}</p>
                      <p className="text-[9px] text-white/45 leading-tight mt-0.5">{c.desc}</p>
                    </div>
                  );
                })}
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <MiniMacbookDashboard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* MESSAGE FRAMES */}
      <section className="relative py-20 md:py-24 border-b border-white/[0.06]" data-testid="section-frames">
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mb-12">
            <motion.p variants={fadeUp} className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#9bb07a] mb-3">
              How we frame it for defence audiences
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold" data-testid="text-frames-heading">
              Operational language. Mission-aligned outcomes.
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                icon: Radar,
                head: "Early warning for delivery reliability",
                body: "Detect workforce conditions that threaten safety, retention and milestone achievement — before they become incidents, claims or slippage.",
                refs: "Comcare; ANAO; ASPI",
              },
              {
                icon: HeartPulse,
                head: "Prevention-first psychosocial risk",
                body: "Manage the 17 SafeWork-recognised hazards in remote, pressured, high-consequence environments — aligned with Defence's published prevention strategy.",
                refs: "Safe Work Australia; Defence MH&W Strategy 2025–30",
              },
              {
                icon: Crosshair,
                head: "Direct support to where it matters",
                body: "Limited support resources are aimed at the right teams, managers, locations and work packages before issues escalate or compound.",
                refs: "SafeWork NSW; ASPI",
              },
              {
                icon: ScrollText,
                head: "From sentiment to assurance evidence",
                body: "Convert noisy workforce signal into measured action, governance evidence and program assurance — a defensible record at every tier.",
                refs: "Defence MH&W Strategy 2025–30; Comcare",
              },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.head}
                  variants={fadeUp}
                  className="bg-[#0d1a2c]/55 border border-[#d4af37]/15 rounded-2xl p-6"
                  data-testid={`frame-${f.head.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-[#d4af37]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white mb-2">{f.head}</h3>
                      <p className="text-sm text-white/60 leading-relaxed mb-2">{f.body}</p>
                      <p className="text-[10px] text-white/30 uppercase tracking-wider">Public references: {f.refs}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] text-white/30 mt-8 max-w-3xl leading-relaxed"
          >
            Public sources cited above include the Department of Defence Defence and Veteran Mental Health and Wellbeing Strategy 2025–2030; ANAO Major Projects Reports; ASPI analysis on northern and western Defence construction workforce challenges; Comcare guidance and enforcement releases on psychosocial hazards and remote/isolated work; Safe Work Australia and SafeWork NSW remote-work guidance; Beyond Blue Steel Blue 2024 tradies survey; and the Royal Commission into Defence and Veteran Suicide Final Report. The page does not assert direct causal claims between any single workforce factor and any specific Defence project outcome.
          </motion.p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-20 md:py-28" data-testid="section-contact">
        <div className="absolute inset-0 z-0">
          <img
            src={img.remote}
            alt="Remote Australian operating environment"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070d18] via-[#070d18]/90 to-[#070d18]" />
        </div>
        <div className="relative max-w-[1100px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full px-5 py-2 mb-6">
                <Target className="h-4 w-4 text-[#d4af37]" />
                <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#d4af37]">Request a defence briefing</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-5" data-testid="text-contact-heading">
                A conversation, not a pitch.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base text-white/60 leading-relaxed mb-6">
                We'll walk through the workforce-intelligence approach, the evidence base, and how the model fits your specific contractor environment, program portfolio, or ADF cohort. You'll leave with a defensible view of where to start.
              </motion.p>

              <motion.ul variants={stagger} className="space-y-3">
                {[
                  "Sovereign-hosted, privacy-conscious by design",
                  "Aligned to Defence's published prevention strategy",
                  "Built for remote, dispersed, high-tempo environments",
                  "Evidence outputs suited to program assurance reviews",
                ].map((line) => (
                  <motion.li key={line} variants={fadeUp} className="flex items-start gap-3 text-sm text-white/65">
                    <CheckCircle2 className="h-4 w-4 text-[#9bb07a] mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <DefenceLeadForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP LEADS — direct contacts at Everperform */}
      <section
        className="relative py-14 md:py-16 border-t border-white/[0.06] bg-[#070d18]"
        data-testid="section-partnership-leads"
      >
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-10"
          >
            <motion.p
              variants={fadeUp}
              className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#d4af37] mb-3"
            >
              Partnership leads
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-2xl md:text-3xl font-bold"
              data-testid="text-partnership-leads-heading"
            >
              Talk directly to the team behind this brief.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          >
            {[
              {
                name: "Matt Von der Muhll",
                img: "/assets/team-matt.webp",
                email: "matt.vondermuhll@everperform.com",
                phone: "+61 409 133 561",
                phoneHref: "tel:+61409133561",
                linkedin: "https://www.linkedin.com/in/mattvondermuhll/",
                testid: "matt",
              },
              {
                name: "Simon Thomson",
                img: "/assets/team-simon.webp",
                email: "simon.thomson@everperform.com",
                phone: "+61 409 355 508",
                phoneHref: "tel:+61409355508",
                linkedin: "https://www.linkedin.com/in/simon-thomson/",
                testid: "simon",
              },
            ].map((p) => (
              <motion.div
                key={p.testid}
                variants={fadeUp}
                className="relative bg-gradient-to-br from-[#d4af37]/[0.08] via-[#5a6d7a]/[0.08] to-[#4a5d3a]/[0.08] border border-[#d4af37]/20 rounded-2xl p-6 md:p-8 pb-16 md:pb-20 backdrop-blur-sm"
                data-testid={`contact-${p.testid}`}
              >
                <div className="flex items-start gap-5">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border border-[#d4af37]/30 shrink-0"
                    data-testid={`img-contact-${p.testid}`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-lg md:text-xl font-semibold text-white mb-2 leading-tight" data-testid={`text-name-${p.testid}`}>
                      {p.name}
                    </p>
                    <a
                      href={`mailto:${p.email}`}
                      className="block text-xs md:text-sm text-white/70 hover:text-white transition-colors leading-snug whitespace-nowrap overflow-hidden text-ellipsis"
                      data-testid={`link-email-${p.testid}`}
                    >
                      {p.email}
                    </a>
                    <a
                      href={p.phoneHref}
                      className="block text-xs md:text-sm text-white/70 hover:text-white transition-colors leading-snug whitespace-nowrap"
                      data-testid={`link-phone-${p.testid}`}
                    >
                      {p.phone}
                    </a>
                    <a
                      href={p.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-sm text-[#d4af37]/90 hover:text-[#e6c14d] transition-colors"
                      data-testid={`link-linkedin-${p.testid}`}
                    >
                      LinkedIn →
                    </a>
                  </div>
                </div>
                <img
                  src={everperformLogo}
                  alt="Everperform"
                  className="absolute bottom-5 right-5 md:bottom-6 md:right-6 h-6 md:h-7 w-auto opacity-80"
                  data-testid={`img-ep-logo-${p.testid}`}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* IMAGE CREDITS — keeps licensing transparent for the hidden partner page */}
      <section
        id="credits"
        className="relative py-10 border-t border-white/[0.06] bg-[#050b15]"
        data-testid="section-image-credits"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#a8b8c4] mb-3">
            Image credits & licensing
          </p>
          <p className="text-[11px] text-white/45 max-w-3xl mb-5 leading-relaxed">
            Photographs on this page are illustrative of defence-adjacent operating environments
            and do not depict ADF personnel, units or platforms. Files are progressively being
            replaced with imagery cleared from the Australian Defence Image Library and partner
            press kits — current sources are listed below.
          </p>
          <ul
            className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5 text-[10.5px] text-white/45 leading-snug"
            data-testid="list-image-credits"
          >
            {defenceImagery.map((i) => (
              <li key={i.key} data-testid={`credit-${i.key}`}>
                <span className="text-white/70 font-semibold">{i.caption}</span>
                <span className="text-white/35"> — {i.attribution}. </span>
                {i.link ? (
                  <a
                    href={i.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#d4af37]/80 hover:text-[#d4af37] underline-offset-2 hover:underline"
                  >
                    {i.source} ({i.licence})
                  </a>
                ) : (
                  <span>{i.source} ({i.licence})</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="relative py-10 border-t border-[#d4af37]/15 bg-[#040810]" data-testid="footer-defence">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src={whgLogo} alt="Wilson Hammond Group" className="h-8 w-auto opacity-90" />
            <div className="w-px h-6 bg-[#d4af37]/25" />
            <img src={everperformLogo} alt="Everperform" className="h-4 w-auto opacity-80" />
          </div>
          <p className="text-[10px] text-white/30 text-center md:text-right max-w-md">
            Wilson Hammond Group × Everperform — workforce intelligence for defence program delivery.
            <br />
            Hidden partner page. Not for public distribution. © {new Date().getFullYear()} Everperform Pty Ltd.
          </p>
        </div>
      </footer>
    </div>
  );
}
