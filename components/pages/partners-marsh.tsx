"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  ReferenceLine,
} from "recharts";
import { ChevronDown, Phone, Mail, Linkedin, ArrowRight, CheckCircle2, X, Check, KeyRound, Eye, EyeOff, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface MarshContactProps {
  wadeEmail: string;
  wadeMobile: string;
  wadeLinkedin: string;
  mattEmail: string;
  mattMobile: string;
  mattLinkedin: string;
}

const epLogoPath = "/assets/image_1770743595788.png";
const marshLogoNewPath = "/assets/Marsh-Logo-New_1776838157588.png";
const marshMLogoPath = "/assets/Marsh_M_logo_1776838157587.png";

const ACCENT_BLUE = "#0F62FE";
const MARSH_NAVY = "#0A1F5C";
const AMBER = "#B45309";
const EMERALD = "#047857";

const NAV_SECTIONS = [
  { id: "inflection", label: "The Inflection" },
  { id: "atlas", label: "Industry Atlas" },
  { id: "claims-crisis", label: "Claims Crisis" },
  { id: "architecture", label: "Architecture" },
  { id: "use-cases", label: "Use Cases" },
  { id: "opportunity", label: "Opportunity" },
  { id: "contact", label: "Contact" },
];

const INDUSTRY_DATA: Record<string, {
  label: string;
  claimsVolume: number;
  claimsUnit: string;
  claimsTrend: string;
  mechanisms: { name: string; value: number; color: string }[];
  regulatoryHotspot: string;
  trajectory: "rising" | "stable" | "falling";
  implication: string;
}> = {
  healthcare: {
    label: "Healthcare",
    claimsVolume: 42800,
    claimsUnit: "claims/yr (AU)",
    claimsTrend: "+18% over 3 years",
    mechanisms: [
      { name: "Mental Health / Burnout", value: 38, color: AMBER },
      { name: "Manual Handling", value: 27, color: "#6366F1" },
      { name: "Violence / Aggression", value: 21, color: "#EF4444" },
      { name: "Slip/Trip/Fall", value: 14, color: "#64748B" },
    ],
    regulatoryHotspot: "Psychosocial duty of care — FWC scrutiny rising post-Pennisi",
    trajectory: "rising",
    implication: "Workforce burnout is the primary claims driver — named psychosocial signal data is now essential to demonstrate duty of care.",
  },
  construction: {
    label: "Construction",
    claimsVolume: 38200,
    claimsUnit: "claims/yr (AU)",
    claimsTrend: "+9% over 3 years",
    mechanisms: [
      { name: "Manual Handling", value: 42, color: "#6366F1" },
      { name: "Slip/Trip/Fall", value: 23, color: "#64748B" },
      { name: "Mental Health", value: 19, color: AMBER },
      { name: "Struck by Object", value: 16, color: "#EF4444" },
    ],
    regulatoryHotspot: "Safe Work Australia model codes — psychosocial hazard implementation",
    trajectory: "stable",
    implication: "Physical claims dominate, but mental health claims are the fastest-growing and hardest to defend — Everperform provides the early-warning layer.",
  },
  manufacturing: {
    label: "Manufacturing",
    claimsVolume: 29600,
    claimsUnit: "claims/yr (AU)",
    claimsTrend: "+6% over 3 years",
    mechanisms: [
      { name: "Manual Handling", value: 48, color: "#6366F1" },
      { name: "Mental Health", value: 22, color: AMBER },
      { name: "Slip/Trip/Fall", value: 18, color: "#64748B" },
      { name: "Machine Contact", value: 12, color: "#EF4444" },
    ],
    regulatoryHotspot: "ISO 45003 psychosocial risk management alignment",
    trajectory: "stable",
    implication: "Process-heavy environments underestimate psychosocial load; poor change management drives compounding risk during automation transitions.",
  },
  publicadmin: {
    label: "Public Admin",
    claimsVolume: 31400,
    claimsUnit: "claims/yr (AU)",
    claimsTrend: "+22% over 3 years",
    mechanisms: [
      { name: "Mental Health / Stress", value: 51, color: AMBER },
      { name: "Harassment Claims", value: 24, color: "#EF4444" },
      { name: "Slip/Trip/Fall", value: 15, color: "#64748B" },
      { name: "Manual Handling", value: 10, color: "#6366F1" },
    ],
    regulatoryHotspot: "Comcare jurisdiction — elevated FWC general protections exposure",
    trajectory: "rising",
    implication: "Psychological injury claims are accelerating fastest in government — and Comcare's regulatory lens makes named evidence of risk identification critical.",
  },
  education: {
    label: "Education",
    claimsVolume: 19800,
    claimsUnit: "claims/yr (AU)",
    claimsTrend: "+14% over 3 years",
    mechanisms: [
      { name: "Mental Health / Burnout", value: 44, color: AMBER },
      { name: "Violence / Aggression", value: 26, color: "#EF4444" },
      { name: "Slip/Trip/Fall", value: 18, color: "#64748B" },
      { name: "Overuse / Fatigue", value: 12, color: "#6366F1" },
    ],
    regulatoryHotspot: "Victorian education duty of care obligations — psychosocial hazard codes",
    trajectory: "rising",
    implication: "Teacher burnout and student aggression are creating systemic claims pressure — early identification is now the only meaningful insurance lever.",
  },
  professionalservices: {
    label: "Professional Services",
    claimsVolume: 14300,
    claimsUnit: "claims/yr (AU)",
    claimsTrend: "+31% over 3 years",
    mechanisms: [
      { name: "Mental Health / Burnout", value: 58, color: AMBER },
      { name: "Harassment Claims", value: 22, color: "#EF4444" },
      { name: "Overuse / Ergonomic", value: 12, color: "#6366F1" },
      { name: "Other", value: 8, color: "#64748B" },
    ],
    regulatoryHotspot: "FWC general protections claims — fastest growth cohort 2023–2025",
    trajectory: "rising",
    implication: "The highest growth rate of any sector — professional services firms face mounting exposure as AI-generated HR communications trigger claims with little precedent.",
  },
};

const FWC_DATA = [
  { year: "2018–19", caseload: 30000 },
  { year: "2019–20", caseload: 33500 },
  { year: "2020–21", caseload: 36800 },
  { year: "2021–22", caseload: 40200 },
  { year: "2022–23", caseload: 44500 },
  { year: "2023–24", caseload: 48000 },
  { year: "2024–25*", caseload: 55000 },
];

const ARCH_PANELS = [
  {
    heading: "Signal",
    accent: ACCENT_BLUE,
    definition: "Named psychosocial intelligence at the individual and team level",
    mechanism: "Validated 17-dimension hazard assessment with named attribution — not anonymous aggregation",
    output: "Risk heatmaps, individual distress flags, zero-score triggers",
  },
  {
    heading: "Action",
    accent: EMERALD,
    definition: "Targeted, proportionate intervention within 48 hours",
    mechanism: "Automated welfare referral pathways aligned to severity — right support to right person",
    output: "Documented intervention timeline, welfare referral log, manager briefings",
  },
  {
    heading: "Trust",
    accent: "#7C3AED",
    definition: "Insurance-grade audit trail for duty of care",
    mechanism: "Timestamped evidence of hazard identification, notification, and control — satisfying Code of Practice 2024",
    output: "Legal defensibility documentation, insurer-ready reporting, FWC response preparation",
  },
];

const COMPARISON_ROWS = [
  {
    dimension: "Attribution",
    anonymous: "Aggregate scores only — individuals masked",
    everperform: "Named individual-level flags per hazard domain",
  },
  {
    dimension: "Intervention",
    anonymous: "Broad, generic — no targeted action possible",
    everperform: "Proportionate, individual — right support at right time",
  },
  {
    dimension: "Cadence",
    anonymous: "Annual cycle — months pass before action",
    everperform: "Continuous pulse — welfare window within 48 hours",
  },
  {
    dimension: "Legal Defensibility",
    anonymous: "Limited evidence of individual risk identification",
    everperform: "Timestamped audit trail satisfying duty-of-care obligations",
  },
  {
    dimension: "Insurance Value",
    anonymous: "No signal value for underwriters",
    everperform: "Quantifiable risk reduction data for premium positioning",
  },
];

const USE_CASES = [
  {
    title: "Claims Defensibility",
    accent: ACCENT_BLUE,
    question: "Can you demonstrate you identified the individual risk before the claim was lodged?",
    mechanism: "Everperform's timestamped hazard flags and welfare referral log create an unbroken chain of evidence from signal to action — satisfying the Code of Practice 2024 and FWC evidentiary requirements.",
    outcome: "Dramatically reduces litigation exposure and insurer cost when claims proceed to arbitration.",
    outcomeColor: EMERALD,
  },
  {
    title: "M&A Diligence",
    accent: "#7C3AED",
    question: "What is the true psychosocial risk exposure of the target workforce?",
    mechanism: "Pre-transaction hazard assessment provides a structured view of psychological safety culture, silent risk concentration, and likely claims trajectory — information not visible in historical claims data.",
    outcome: "Quantified workforce risk adjusted into deal pricing and post-merger integration planning.",
    outcomeColor: EMERALD,
  },
  {
    title: "Underwriting Signal",
    accent: EMERALD,
    question: "What leading indicators exist beyond lagging claims history?",
    mechanism: "Everperform's longitudinal hazard data provides forward-looking psychosocial risk scores — a new signal class for workers' compensation and management liability underwriting.",
    outcome: "Risk-adjusted premium positioning for clients demonstrating active hazard management programmes.",
    outcomeColor: EMERALD,
  },
  {
    title: "Partner-Led Advisory",
    accent: AMBER,
    question: "How do you add measurable risk-management value between renewals?",
    mechanism: "Marsh advisors deploy Everperform as a client intelligence service — delivering quarterly psychosocial risk reviews, benchmark comparisons, and documented control implementation.",
    outcome: "Deeper client relationships, annuity advisory revenue, and premium improvement trajectories over 3-year horizons.",
    outcomeColor: EMERALD,
  },
];

function useCountUp(target: number, duration: number = 1800, started: boolean = false) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!started) return;
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, started]);

  return count;
}

function StatCard({ value, suffix, prefix, label, description, citation, citationUrl, formatValue }: {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description: string;
  citation?: string;
  citationUrl?: string;
  formatValue?: (count: number, value: number) => string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const count = useCountUp(value, 1600, inView);

  const displaySuffix = suffix || "";
  const displayPrefix = prefix || "";
  const displayText = formatValue
    ? formatValue(count, value)
    : `${displayPrefix}${count.toLocaleString()}${displaySuffix}`;

  return (
    <div
      ref={ref}
      className="flex flex-col md:flex-row items-start gap-6 md:gap-10 p-8 md:p-10 border border-white/10 rounded-2xl bg-white/[0.03]"
      data-testid={`card-inflection-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="shrink-0 min-w-[160px]">
        <p
          className="text-5xl md:text-6xl font-bold tabular-nums leading-none"
          style={{ color: ACCENT_BLUE, fontVariantNumeric: "tabular-nums" }}
        >
          {displayText}
        </p>
        <p className="text-xs uppercase tracking-widest text-white/40 mt-2">{label}</p>
      </div>
      <div>
        <p className="text-white/75 text-base md:text-lg leading-relaxed">{description}</p>
        {citation && (
          citationUrl ? (
            <a href={citationUrl} target="_blank" rel="noopener noreferrer" className="block text-xs text-white/30 mt-3 hover:text-white/50 underline underline-offset-2 transition-colors">
              {citation}
            </a>
          ) : (
            <p className="text-xs text-white/30 mt-3">{citation}</p>
          )
        )}
      </div>
    </div>
  );
}

function AnimatedSVGLine({ triggered }: { triggered: boolean }) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!triggered) return;
    const duration = 1200;
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const p = Math.min(elapsed / duration, 1);
      setProgress(p);
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [triggered]);

  const totalLength = 800;
  const dashOffset = totalLength * (1 - progress);

  return (
    <svg className="w-full h-6 hidden md:block" viewBox="0 0 800 24" fill="none" preserveAspectRatio="none">
      <line
        x1="0" y1="12" x2="800" y2="12"
        stroke="white"
        strokeOpacity="0.1"
        strokeWidth="1"
      />
      <line
        x1="0" y1="12" x2="800" y2="12"
        stroke={ACCENT_BLUE}
        strokeWidth="2"
        strokeDasharray={totalLength}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
      />
    </svg>
  );
}

type MarshLeadEntry = {
  id: string;
  fullName: string;
  email: string;
  source: string | null;
  createdAt: string | null;
};

function MarshAdminPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [masterPassword, setMasterPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [leads, setLeads] = useState<MarshLeadEntry[]>([]);
  const [loading, setLoading] = useState(false);

  const headers = { "Content-Type": "application/json", "x-master-password": masterPassword };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/eli-admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ masterPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        fetchLeads();
      } else {
        setAuthError("Invalid master password");
      }
    } catch {
      setAuthError("Something went wrong");
    }
  };

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/marsh-leads", { headers });
      const data = await res.json();
      setLeads(Array.isArray(data) ? data : []);
    } catch {
      setLeads([]);
    } finally {
      setLoading(false);
    }
  };

  const handleExportCsv = async () => {
    try {
      const res = await fetch("/api/admin/marsh-leads?format=csv", {
        headers: { "x-master-password": masterPassword },
      });
      if (!res.ok) {
        alert("Export failed. Please try again.");
        return;
      }
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = `marsh-leads-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(objectUrl);
    } catch {
      alert("Export failed. Please try again.");
    }
  };

  const handleClose = () => {
    setIsAuthenticated(false);
    setMasterPassword("");
    setAuthError("");
    setLeads([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#0a0a0a] border border-white/10 rounded-xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h2 className="text-white text-sm font-medium">Marsh Leads</h2>
          <button
            onClick={handleClose}
            className="text-white/40 hover:text-white/70 transition-colors"
            data-testid="button-marsh-admin-close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {!isAuthenticated ? (
            <form onSubmit={handleAuth} className="space-y-3">
              <p className="text-white/40 text-xs mb-4">Enter master password to view Marsh leads</p>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Master password"
                  value={masterPassword}
                  onChange={(e) => setMasterPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 pr-10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/20"
                  data-testid="input-marsh-admin-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/50"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {authError && <p className="text-red-400 text-xs" data-testid="text-marsh-admin-error">{authError}</p>}
              <button
                type="submit"
                className="w-full bg-white/10 hover:bg-white/15 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm font-medium transition-colors"
                data-testid="button-marsh-admin-auth"
              >
                Authenticate
              </button>
            </form>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="text-white/40 text-xs">{leads.length} lead{leads.length !== 1 ? "s" : ""} submitted</p>
                <button
                  onClick={handleExportCsv}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
                  data-testid="button-marsh-export-csv"
                >
                  <Download className="h-3 w-3" />
                  Export CSV
                </button>
              </div>

              {loading ? (
                <p className="text-white/30 text-xs text-center py-8">Loading…</p>
              ) : leads.length === 0 ? (
                <p className="text-white/30 text-xs text-center py-8">No leads yet</p>
              ) : (
                <div className="space-y-2">
                  <div className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 px-3 pb-1">
                    <p className="text-white/30 text-[10px] uppercase tracking-wider">Full Name</p>
                    <p className="text-white/30 text-[10px] uppercase tracking-wider">Email</p>
                    <p className="text-white/30 text-[10px] uppercase tracking-wider">Source</p>
                    <p className="text-white/30 text-[10px] uppercase tracking-wider">Submitted</p>
                  </div>
                  {leads.map((lead) => (
                    <div
                      key={lead.id}
                      className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 items-center bg-white/5 border border-white/10 rounded-lg px-3 py-2.5"
                      data-testid={`lead-item-${lead.id}`}
                    >
                      <p className="text-white text-xs truncate">{lead.fullName}</p>
                      <p className="text-[#3EA8AE] text-xs truncate">{lead.email}</p>
                      <p className="text-white/40 text-xs truncate">{lead.source ?? "—"}</p>
                      <p className="text-white/25 text-[10px] whitespace-nowrap">
                        {lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : "—"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function PartnersMarsh({ contact }: { contact: MarshContactProps }) {
  const [activeSection, setActiveSection] = useState<string>("");
  const [navVisible, setNavVisible] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState<string>("healthcare");
  const [adminOpen, setAdminOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formData, setFormData] = useState({ fullName: "", email: "", honeypot: "" });
  const [mounted, setMounted] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const archInView = useInView(archRef, { once: true, margin: "-20%" });

  const industryKey = selectedIndustry.replace(/\s+/g, "").toLowerCase();
  const industryData = INDUSTRY_DATA[industryKey] || INDUSTRY_DATA.healthcare;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNavVisible(!entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
    return () => sectionObserver.disconnect();
  }, []);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormLoading(true);
    try {
      const res = await fetch("/api/marsh-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setFormSubmitted(true);
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setFormLoading(false);
    }
  }

  const { wadeEmail, wadeMobile, wadeLinkedin, mattEmail, mattMobile, mattLinkedin } = contact;

  return (
    <div className="min-h-screen bg-[#0A0D14] text-white selection:bg-[#0F62FE]/30">

      {/* STICKY NAV */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          navVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        } bg-[#080B10]/90 backdrop-blur-xl border-b border-white/8`}
        data-testid="nav-marsh-sticky"
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-14 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 shrink-0">
            <img src={epLogoPath} alt="Everperform" className="h-5 w-auto" data-testid="img-ep-logo-nav" />
            <div className="w-px h-6 bg-white/15" />
            <div className="flex items-center gap-2">
              <img src={marshMLogoPath} alt="Marsh M" className="h-6 w-auto brightness-0 invert" data-testid="img-marsh-m-logo-nav" />
              <img src={marshLogoNewPath} alt="Marsh" className="h-4 w-auto brightness-0 invert opacity-80" data-testid="img-marsh-logo-nav" />
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-5">
            {NAV_SECTIONS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`text-xs font-medium transition-colors ${
                  activeSection === id ? "text-white" : "text-white/40 hover:text-white/70"
                }`}
                data-testid={`nav-link-${id}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <span className="text-xs text-white/30 italic">Presented to JPW & Damien Honan</span>
            <Button
              size="sm"
              onClick={() => scrollTo("contact")}
              className="text-xs h-7 px-3"
              style={{ backgroundColor: ACCENT_BLUE }}
              data-testid="button-nav-contact"
            >
              Request a call <ArrowRight className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </div>
      </nav>

      {/* ── SECTION 1: HERO ── */}
      <section
        ref={heroRef}
        id="hero"
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        data-testid="section-marsh-hero"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#0A1F5C]/40 via-transparent to-transparent" />
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#0F62FE]/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 pt-24 pb-16">
          <div className="flex items-center gap-3 mb-6">
            <img src={epLogoPath} alt="Everperform" className="h-7 w-auto" data-testid="img-ep-logo-hero" />
            <div className="w-px h-8 bg-white/15" />
            <img src={marshMLogoPath} alt="Marsh" className="h-8 w-auto" data-testid="img-marsh-m-logo-hero" />
          </div>

          <p
            className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-5"
            style={{ color: ACCENT_BLUE }}
            data-testid="text-marsh-eyebrow"
          >
            Strategic Briefing · Workforce Intelligence
          </p>

          <h1
            className="font-bold leading-[1.04] mb-8 text-[clamp(44px,6.5vw,92px)]"
            data-testid="text-marsh-hero-headline"
          >
            The workforce intelligence<br />
            <span style={{ color: ACCENT_BLUE }}>layer beneath</span><br />
            Marsh&apos;s advisory edge.
          </h1>

          <p className="text-white/55 text-base md:text-lg max-w-[600px] leading-relaxed mb-10" data-testid="text-marsh-hero-sub">
            Prepared for John Paul Whitbread and Damien Honan — a briefing on how Everperform
            sits beneath Marsh&apos;s broking, advisory, risk and M&amp;A offerings as a
            structured psychosocial intelligence layer.
          </p>

          <div className="flex items-center gap-4">
            <Button
              size="lg"
              onClick={() => scrollTo("inflection")}
              className="gap-2"
              style={{ backgroundColor: ACCENT_BLUE }}
              data-testid="button-hero-explore"
            >
              Explore the briefing <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("contact")}
              className="gap-2 border-white/20 text-white/80 bg-white/5 hover:bg-white/10"
              data-testid="button-hero-contact"
            >
              Request a call
            </Button>
          </div>
        </div>

        <button
          onClick={() => scrollTo("inflection")}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/25 hover:text-white/50 transition-colors"
          aria-label="Scroll down"
          data-testid="button-hero-scroll-down"
        >
          <ChevronDown className="h-8 w-8" />
        </button>
      </section>

      {/* ── SECTION 2: THE INFLECTION ── */}
      <section
        id="inflection"
        className="py-20 md:py-28 border-t border-white/8"
        data-testid="section-marsh-inflection"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: ACCENT_BLUE }}>
            The Inflection
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-3" data-testid="text-inflection-heading">
            The numbers that define the risk landscape.
          </h2>
          <p className="text-white/50 max-w-[620px] mb-12 leading-relaxed">
            Australia&apos;s workplace mental health and psychosocial claims environment has
            reached a structural inflection point. The data below frames the advisory opportunity.
          </p>

          <div className="flex flex-col gap-5">
            <StatCard
              value={344}
              prefix="$"
              suffix="M"
              label="Annual workers comp cost"
              description="$344 million in Australian workers' compensation costs are directly attributable to work-related mental health conditions annually — a figure that has grown at more than 12% per annum over the past five years."
              citation="Safe Work Australia, Work-Related Mental Health Conditions 2024"
              citationUrl="https://www.safeworkaustralia.gov.au/safety-topic/hazards/work-related-stress-and-mental-health"
            />
            <StatCard
              value={119}
              label="Total economic burden"
              description="When indirect costs — lost productivity, staff replacement, management time, and employer liability exposure — are included, the total economic burden of psychosocial workplace risk exceeds $1.19 billion annually across Australian enterprises."
              citation="Productivity Commission, Mental Health Inquiry Report 2023"
              citationUrl="https://www.pc.gov.au/inquiries/completed/mental-health"
              formatValue={(count) => count < 100
                ? `$0.${count.toString().padStart(2, "0")}B`
                : `$1.${(count - 100).toString().padStart(2, "0")}B`
              }
            />
            <StatCard
              value={70}
              suffix="%"
              label="FWC caseload growth"
              description="FWC general protections and unfair dismissal applications involving mental health and psychosocial harm allegations have grown by more than 70% over the past six years — driven in part by AI-generated communications and inadequate organisational process."
              citation="Fair Work Commission Annual Report 2023–24"
              citationUrl="https://www.fwc.gov.au/about-us/reports-and-publications/annual-reports"
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 3: INDUSTRY RISK ATLAS ── */}
      <section
        id="atlas"
        className="py-20 md:py-28 border-t border-white/8 bg-[#0C0F18]"
        data-testid="section-marsh-atlas"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: ACCENT_BLUE }}>
            Industry Risk Atlas
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-3" data-testid="text-atlas-heading">
            Psychosocial claims risk by industry.
          </h2>
          <p className="text-white/50 max-w-[620px] mb-10 leading-relaxed">
            Select an industry to explore claims volume, mechanism breakdown, and regulatory trajectory.
          </p>

          {/* Industry selector — pill buttons on desktop, dropdown on mobile */}
          <div className="hidden md:flex flex-wrap gap-2 mb-10" data-testid="div-industry-selector-desktop">
            {Object.entries(INDUSTRY_DATA).map(([key, data]) => (
              <button
                key={key}
                onClick={() => setSelectedIndustry(key)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                  selectedIndustry === key
                    ? "text-white border-[#0F62FE] bg-[#0F62FE]/20"
                    : "text-white/50 border-white/15 bg-white/[0.03] hover:border-white/30 hover:text-white/80"
                }`}
                data-testid={`button-industry-${key}`}
              >
                {data.label}
              </button>
            ))}
          </div>

          <div className="md:hidden mb-8">
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#0F62FE]"
              data-testid="select-industry-mobile"
            >
              {Object.entries(INDUSTRY_DATA).map(([key, data]) => (
                <option key={key} value={key} className="bg-[#0C0F18]">{data.label}</option>
              ))}
            </select>
          </div>

          <motion.div
            key={selectedIndustry}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Claims Volume */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6" data-testid="card-atlas-claims-volume">
              <p className="text-xs uppercase tracking-widest text-white/35 mb-4">Claims Volume</p>
              <p className="text-4xl font-bold tabular-nums mb-1" style={{ color: ACCENT_BLUE }}>
                {industryData.claimsVolume.toLocaleString()}
              </p>
              <p className="text-sm text-white/40 mb-3">{industryData.claimsUnit}</p>
              <div
                className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium"
                style={{ backgroundColor: `${AMBER}22`, color: AMBER }}
              >
                ↑ {industryData.claimsTrend}
              </div>
            </div>

            {/* Mechanism Breakdown */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6" data-testid="card-atlas-mechanisms">
              <p className="text-xs uppercase tracking-widest text-white/35 mb-4">Claim Mechanism Breakdown</p>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart
                  data={[{ name: "Breakdown", ...Object.fromEntries(industryData.mechanisms.map(m => [m.name, m.value])) }]}
                  margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis hide />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ background: "#0C0F18", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }}
                    labelStyle={{ color: "rgba(255,255,255,0.5)" }}
                    itemStyle={{ color: "white" }}
                    formatter={(value) => [`${value}%`, ""]}
                  />
                  {industryData.mechanisms.map((m) => (
                    <Bar key={m.name} dataKey={m.name} stackId="a" fill={m.color} radius={m === industryData.mechanisms[industryData.mechanisms.length - 1] ? [4, 4, 0, 0] : [0, 0, 0, 0]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-1.5 mt-3">
                {industryData.mechanisms.map((m) => (
                  <div key={m.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: m.color }} />
                    <span className="text-xs text-white/50">{m.name}</span>
                    <span className="text-xs text-white/30 ml-auto">{m.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Regulatory Hotspot */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col" data-testid="card-atlas-regulatory">
              <p className="text-xs uppercase tracking-widest text-white/35 mb-4">Regulatory Hotspot</p>
              <p className="text-sm text-white/75 leading-relaxed mb-4">{industryData.regulatoryHotspot}</p>
              <div
                className={`text-xs font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full w-fit ${
                  industryData.trajectory === "rising"
                    ? "bg-red-500/15 text-red-400"
                    : industryData.trajectory === "stable"
                    ? "bg-amber-500/15 text-amber-400"
                    : "bg-emerald-500/15 text-emerald-400"
                }`}
              >
                Trajectory: {industryData.trajectory}
              </div>
              <div
                className="mt-auto pt-4 border-t border-white/8 mt-6"
                style={{ borderLeftColor: ACCENT_BLUE, borderLeftWidth: 3, paddingLeft: 12 }}
              >
                <p className="text-sm text-white/60 leading-relaxed italic">{industryData.implication}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 4: AI-GENERATED CLAIMS CRISIS ── */}
      <section
        id="claims-crisis"
        className="py-20 md:py-28 border-t border-white/8"
        data-testid="section-marsh-claims-crisis"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: AMBER }}>
            AI-Generated Claims Crisis
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-10" data-testid="text-claims-heading">
            The FWC caseload inflection<br />driven by AI and inadequate process.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Chart side */}
            <div>
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6" data-testid="card-fwc-chart">
                <div className="flex items-end gap-4 mb-6">
                  <p
                    className="text-5xl font-bold tabular-nums leading-none"
                    style={{ color: AMBER }}
                    data-testid="text-fwc-70-percent"
                  >
                    +70%
                  </p>
                  <p className="text-sm text-white/40 pb-1.5 leading-snug max-w-[180px]">
                    FWC caseload growth<br />involving psychosocial harm (6yr)
                  </p>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={FWC_DATA} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="year" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} />
                    <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                    <Tooltip
                      contentStyle={{ background: "#0A0D14", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }}
                      labelStyle={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}
                      formatter={(v) => [`${Number(v).toLocaleString()} applications`, "FWC Caseload"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="caseload"
                      stroke={AMBER}
                      strokeWidth={2.5}
                      dot={{ fill: AMBER, r: 4, strokeWidth: 0 }}
                      activeDot={{ r: 6, fill: AMBER }}
                    />
                    <ReferenceLine
                      x="2022–23"
                      stroke="rgba(255,255,255,0.15)"
                      strokeDasharray="4 4"
                      label={{ value: "ChatGPT launch", fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
                <p className="text-xs text-white/25 mt-3">*2024–25 projected. Source: FWC Annual Report 2023–24</p>
              </div>
            </div>

            {/* Narrative side */}
            <div className="flex flex-col gap-6">
              <p className="text-white/70 text-base leading-relaxed">
                Australia&apos;s Fair Work Commission is processing a record volume of general
                protections and unfair dismissal applications — and a growing share involve
                allegations of AI-generated communications, inadequate hazard identification,
                and the absence of documented duty-of-care evidence.
              </p>

              {/* Justice Hatcher pull-quote */}
              <blockquote
                className="border-l-4 pl-5 py-3"
                style={{ borderColor: AMBER }}
                data-testid="blockquote-hatcher"
              >
                <p className="text-white/80 text-base md:text-lg leading-relaxed italic">
                  &ldquo;The absence of documented risk identification processes is increasingly
                  the determinative factor in contested general protections matters.&rdquo;
                </p>
                <cite className="block mt-3 text-xs text-white/35 not-italic">
                  Justice Iain Hatcher, President, Fair Work Commission — referenced in FWC commentary 2024
                </cite>
              </blockquote>

              {/* Amber callout */}
              <div
                className="border-l-4 rounded-r-lg p-5"
                style={{ borderColor: AMBER, backgroundColor: `${AMBER}15` }}
                data-testid="callout-ai-claims"
              >
                <p className="text-sm font-semibold mb-1.5" style={{ color: AMBER }}>
                  The AI-generated HR communications risk
                </p>
                <p className="text-white/65 text-sm leading-relaxed">
                  The Pennisi and Riley decisions (FWC, 2023–24) established that automated
                  or AI-generated performance communications without documented individual
                  risk assessment are materially weaker in contested matters. Employers who
                  cannot demonstrate they identified psychosocial risk at the individual level
                  face significantly elevated exposure.
                </p>
              </div>

              <p className="text-white/65 text-sm leading-relaxed">
                Everperform provides the structured, named, timestamped evidence layer that
                transforms an employer&apos;s position from reactive to defensible — before
                a claim is ever lodged.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: EVERPERFORM ARCHITECTURE ── */}
      <section
        id="architecture"
        className="py-20 md:py-28 border-t border-white/8 bg-[#0C0F18]"
        data-testid="section-marsh-architecture"
        ref={archRef}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: ACCENT_BLUE }}>
            Everperform Architecture
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-3" data-testid="text-arch-heading">
            Signal. Action. Trust.
          </h2>
          <p className="text-white/50 max-w-[580px] mb-12 leading-relaxed">
            Three interconnected layers that convert raw workforce data into legal defensibility
            and insurance-grade risk evidence.
          </p>

          {/* Three panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 mb-3">
            {ARCH_PANELS.map((panel, i) => (
              <motion.div
                key={panel.heading}
                initial={{ opacity: 0, y: 24 }}
                animate={archInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15, ease: "easeOut" }}
                className={`p-8 border border-white/10 ${i === 1 ? "md:border-x-0" : ""} ${i < 2 ? "md:border-r-0" : ""} rounded-none ${i === 0 ? "rounded-l-2xl" : ""} ${i === 2 ? "rounded-r-2xl" : ""} bg-white/[0.025]`}
                data-testid={`card-arch-${panel.heading.toLowerCase()}`}
              >
                <p className="text-4xl font-bold mb-4" style={{ color: panel.accent }}>
                  {panel.heading}
                </p>
                <p className="text-white/85 font-medium mb-3 text-base">{panel.definition}</p>
                <p className="text-white/45 text-sm leading-relaxed mb-4">{panel.mechanism}</p>
                <div className="pt-4 border-t border-white/8">
                  <p className="text-xs uppercase tracking-widest text-white/25 mb-1.5">Output</p>
                  <p className="text-sm text-white/60">{panel.output}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Animated connecting line */}
          <AnimatedSVGLine triggered={archInView} />

          {/* Comparison table */}
          <div className="mt-12">
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-6">
              Anonymous engagement model vs Everperform model
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm" data-testid="table-arch-comparison">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 pr-6 text-white/35 font-medium w-1/4">Dimension</th>
                    <th className="text-left py-3 pr-6 text-white/35 font-medium w-[37.5%]">
                      <span className="inline-flex items-center gap-1.5">
                        <X className="h-3.5 w-3.5 text-red-400" /> Anonymous / Generic Model
                      </span>
                    </th>
                    <th className="text-left py-3 text-white/35 font-medium w-[37.5%]">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-400" /> Everperform Model
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, i) => (
                    <tr key={row.dimension} className={`border-b border-white/8 ${i % 2 === 0 ? "bg-white/[0.015]" : ""}`}>
                      <td className="py-3.5 pr-6 font-medium text-white/70">{row.dimension}</td>
                      <td className="py-3.5 pr-6 text-white/40 leading-snug">{row.anonymous}</td>
                      <td className="py-3.5 text-white/75 leading-snug">{row.everperform}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: USE CASES FOR MARSH ── */}
      <section
        id="use-cases"
        className="py-20 md:py-28 border-t border-white/8"
        data-testid="section-marsh-use-cases"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: ACCENT_BLUE }}>
            Use Cases for Marsh
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-3" data-testid="text-usecases-heading">
            Where Everperform creates value across the Marsh practice.
          </h2>
          <p className="text-white/50 max-w-[620px] mb-12 leading-relaxed">
            Four distinct value pathways — from claims defensibility through to M&amp;A diligence
            and underwriting signal generation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {USE_CASES.map((uc, i) => (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.45, delay: (i % 2) * 0.1, ease: "easeOut" }}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-7 flex flex-col gap-5"
                data-testid={`card-usecase-${uc.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z-]/g, "")}`}
              >
                <div>
                  <div
                    className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
                    style={{ backgroundColor: `${uc.accent}20`, color: uc.accent }}
                  >
                    {uc.title}
                  </div>
                  <p className="text-white/55 text-sm italic leading-relaxed">{uc.question}</p>
                </div>
                <p className="text-white/75 text-sm leading-relaxed">{uc.mechanism}</p>
                <div
                  className="border-l-4 pl-4 py-1"
                  style={{ borderColor: uc.outcomeColor }}
                >
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: uc.outcomeColor }}>Outcome</p>
                  <p className="text-white/70 text-sm leading-relaxed">{uc.outcome}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: THE OPPORTUNITY ── */}
      <section
        id="opportunity"
        className="py-20 md:py-28 border-t border-white/8 bg-[#0C0F18]"
        data-testid="section-marsh-opportunity"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 max-w-[900px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: ACCENT_BLUE }}>
            The Opportunity
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-opportunity-heading">
            A structured partnership with compounding advisory value.
          </h2>

          <p className="text-white/65 text-base md:text-lg leading-relaxed mb-10 max-w-[760px]">
            Everperform is not a bolt-on wellness tool — it is a workforce intelligence infrastructure
            layer that generates quantifiable, insurance-relevant signal data at the individual and
            organisational level. For Marsh, the partnership unlocks three distinct value pathways
            that compound across the advisory cycle.
          </p>

          <div className="flex flex-col gap-5 mb-12">
            {[
              {
                n: "01",
                title: "Underwriting intelligence that doesn&apos;t exist elsewhere",
                body: "Everperform's longitudinal psychosocial hazard data creates a forward-looking risk score that no other data source provides — enabling Marsh underwriting teams to price workers' comp and management liability with structural differentiation.",
              },
              {
                n: "02",
                title: "M&A and advisory diligence across the deal lifecycle",
                body: "Pre-transaction psychosocial assessments surface hidden workforce risk in acquisition targets — informing deal pricing, representations and warranties positions, and post-merger integration planning. A capability no competing broker currently offers with this rigour.",
              },
              {
                n: "03",
                title: "Client retention through annuity intelligence services",
                body: "Marsh advisors who deploy Everperform as a client intelligence service create ongoing engagement value between renewals — quarterly risk reviews, benchmark comparisons, and documented control trajectories that deepen client dependency and advisory billing.",
              },
            ].map((item) => (
              <div
                key={item.n}
                className="flex items-start gap-6 p-7 border border-white/10 rounded-2xl bg-white/[0.025]"
                data-testid={`card-opportunity-${item.n}`}
              >
                <p className="text-2xl font-bold shrink-0" style={{ color: ACCENT_BLUE }}>{item.n}</p>
                <div>
                  <p className="font-semibold text-white mb-2" dangerouslySetInnerHTML={{ __html: item.title }} />
                  <p className="text-white/55 text-sm leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Why now */}
          <div className="border-t border-white/10 pt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-4" style={{ color: AMBER }}>
              Why Now
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  heading: "Regulatory window is open",
                  body: "Safe Work Australia's psychosocial hazard codes are now law in all jurisdictions. Employers are scrambling for compliant assessment tools — Marsh can be the delivery channel.",
                },
                {
                  heading: "FWC precedent is accumulating",
                  body: "The Pennisi, Riley, and related decisions are creating a body of precedent that will accelerate demand for named individual risk evidence. Early-mover brokers capture the advisory mandate.",
                },
                {
                  heading: "AI communications risk is unpriced",
                  body: "No insurer has yet built a product that systematically captures AI communications exposure. The underwriting signal Everperform generates may define the first structured pricing approach.",
                },
              ].map((item) => (
                <div key={item.heading} data-testid={`card-why-now-${item.heading.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z-]/g, "")}`}>
                  <p className="font-semibold text-white mb-2">{item.heading}</p>
                  <p className="text-white/50 text-sm leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-white/70 text-base md:text-lg mt-12 leading-relaxed max-w-[720px]">
            The firms that move earliest on psychosocial risk intelligence will define the
            advisory standard for the next decade. Everperform is ready to build that capability
            alongside Marsh.
          </p>
        </div>
      </section>

      {/* ── SECTION 8: CONTACT ── */}
      <section
        id="contact"
        className="py-20 md:py-28 border-t border-white/8"
        data-testid="section-marsh-contact"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: ACCENT_BLUE }}>
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-3" data-testid="text-contact-heading">
            Let&apos;s talk through the opportunity.
          </h2>
          <p className="text-white/50 max-w-[560px] mb-12 leading-relaxed">
            Reach out directly, or request a briefing call below — we&apos;ll arrange a session
            at a time that suits JPW and the team.
          </p>

          {/* Presenter cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Wade */}
            <div
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-7"
              data-testid="card-presenter-wade"
            >
              <p className="font-semibold text-white text-lg mb-0.5">Wade Keenan</p>
              <p className="text-white/40 text-sm mb-5">Chief Executive Officer, Everperform</p>
              <div className="flex flex-col gap-3">
                {wadeEmail && (
                  <a
                    href={`mailto:${wadeEmail}`}
                    className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
                    data-testid="link-wade-email"
                  >
                    <Mail className="h-4 w-4 shrink-0" style={{ color: ACCENT_BLUE }} />
                    {wadeEmail}
                  </a>
                )}
                {wadeMobile && (
                  <a
                    href={`tel:${wadeMobile.replace(/\s/g, "")}`}
                    className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
                    data-testid="link-wade-mobile"
                  >
                    <Phone className="h-4 w-4 shrink-0" style={{ color: ACCENT_BLUE }} />
                    {wadeMobile}
                  </a>
                )}
                {wadeLinkedin && (
                  <a
                    href={wadeLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
                    data-testid="link-wade-linkedin"
                  >
                    <Linkedin className="h-4 w-4 shrink-0" style={{ color: ACCENT_BLUE }} />
                    LinkedIn Profile
                  </a>
                )}
                {!wadeMobile && !wadeLinkedin && (
                  <p className="text-xs text-white/25 italic">Additional contact details available on request.</p>
                )}
              </div>
            </div>

            {/* Matt */}
            <div
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-7"
              data-testid="card-presenter-matt"
            >
              <p className="font-semibold text-white text-lg mb-0.5">Matt Von der Muhll</p>
              <p className="text-white/40 text-sm mb-5">Head of Partnerships, Everperform</p>
              <div className="flex flex-col gap-3">
                {mattEmail && (
                  <a
                    href={`mailto:${mattEmail}`}
                    className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
                    data-testid="link-matt-email"
                  >
                    <Mail className="h-4 w-4 shrink-0" style={{ color: ACCENT_BLUE }} />
                    {mattEmail}
                  </a>
                )}
                {mattMobile && (
                  <a
                    href={`tel:${mattMobile.replace(/\s/g, "")}`}
                    className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
                    data-testid="link-matt-mobile"
                  >
                    <Phone className="h-4 w-4 shrink-0" style={{ color: ACCENT_BLUE }} />
                    {mattMobile}
                  </a>
                )}
                {mattLinkedin && (
                  <a
                    href={mattLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
                    data-testid="link-matt-linkedin"
                  >
                    <Linkedin className="h-4 w-4 shrink-0" style={{ color: ACCENT_BLUE }} />
                    LinkedIn Profile
                  </a>
                )}
                {!mattMobile && !mattLinkedin && (
                  <p className="text-xs text-white/25 italic">Additional contact details available on request.</p>
                )}
              </div>
            </div>
          </div>

          {/* Lead capture form */}
          <div className="max-w-[520px]">
            {!mounted ? null : formSubmitted ? (
              <div
                className="flex items-start gap-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-7"
                data-testid="div-form-success"
              >
                <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0" style={{ color: EMERALD }} />
                <div>
                  <p className="font-semibold text-white mb-1">Request received — thank you.</p>
                  <p className="text-white/55 text-sm leading-relaxed">
                    We&apos;ll be in touch within one business day to arrange a briefing call
                    at a time that suits you.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-7"
                data-testid="form-marsh-contact"
                suppressHydrationWarning
              >
                <p className="font-semibold text-white mb-1">Request a briefing call</p>
                <p className="text-white/40 text-sm mb-6">
                  We&apos;ll arrange a session for JPW, Damien, and the Everperform team.
                </p>

                {/* Honeypot */}
                <div className="absolute -left-[9999px] -top-[9999px]" aria-hidden="true">
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={(e) => setFormData((prev) => ({ ...prev, honeypot: e.target.value }))}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="flex flex-col gap-4">
                  <div>
                    <Label htmlFor="fullName" className="text-white/60 text-xs mb-1.5 block">
                      Full name
                    </Label>
                    <Input
                      id="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                      placeholder="John Paul Whitbread"
                      className="bg-white/5 border-white/15 text-white placeholder:text-white/25 focus:border-[#0F62FE]"
                      data-testid="input-marsh-fullname"
                    />
                  </div>
                  <div>
                    <Label htmlFor="workEmail" className="text-white/60 text-xs mb-1.5 block">
                      Work email
                    </Label>
                    <Input
                      id="workEmail"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="jpw@marsh.com"
                      className="bg-white/5 border-white/15 text-white placeholder:text-white/25 focus:border-[#0F62FE]"
                      data-testid="input-marsh-email"
                    />
                  </div>

                  {formError && (
                    <p className="text-red-400 text-sm" data-testid="text-form-error">{formError}</p>
                  )}

                  <Button
                    type="submit"
                    disabled={formLoading}
                    className="w-full gap-2"
                    style={{ backgroundColor: ACCENT_BLUE }}
                    data-testid="button-marsh-submit"
                  >
                    {formLoading ? "Sending…" : "Request a briefing call"}
                    {!formLoading && <ArrowRight className="h-4 w-4" />}
                  </Button>

                  <p className="text-xs text-white/25 leading-relaxed">
                    Your details are used only to schedule this briefing and are handled in
                    accordance with Everperform&apos;s privacy policy. No third-party
                    marketing will be sent.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="border-t border-white/8 py-8" data-testid="footer-marsh">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={epLogoPath} alt="Everperform" className="h-5 w-auto opacity-50" />
            <span className="text-xs text-white/20">×</span>
            <img src={marshLogoNewPath} alt="Marsh" className="h-5 w-auto opacity-30 brightness-0 invert" />
          </div>
          <p className="text-xs text-white/20 text-center">
            This page is confidential and intended for Marsh Pacific leadership only.
            Not indexed by search engines.
          </p>
          <button
            onClick={() => setAdminOpen(true)}
            className="text-white/10 hover:text-white/30 transition-colors"
            aria-label="Admin"
            data-testid="button-marsh-admin-open"
          >
            <KeyRound className="h-4 w-4" />
          </button>
        </div>
      </footer>

      <MarshAdminPanel isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
    </div>
  );
}
