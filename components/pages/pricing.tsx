"use client";

import posthog from "posthog-js";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  Building2,
  Rocket,
  Crown,
  UserCheck,
  X,
  Minus,
  Plus,
  Send,
  Users,
  Settings,
  Sparkles,
  Calculator,
  Mail,
  ChevronDown,
  ChevronUp,
  Shield,
  BarChart3,
  Brain,
  Target,
  FileText,
  AlertTriangle,
  Zap,
  Lock,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const tiers = [
  {
    id: "core",
    name: "Core",
    product: "Continuous Listening",
    audience: "For Boards & Executives",
    description: "Organisation-wide visibility into psychosocial risk, engagement, and compliance. Admin and member access with essential reporting and AI assistance.",
    annualPrice: 20,
    monthlyPrice: 24,
    icon: Crown,
    popular: false,
    color: "from-slate-600 to-slate-700",
    accentColor: "text-slate-600 dark:text-slate-400",
    bgAccent: "bg-slate-500/10",
    cta: "Choose Core",
  },
  {
    id: "pro",
    name: "Pro",
    product: "Continuous Action",
    audience: "For Team Leaders",
    description: "Equips managers with AI coaching, automated issue detection, and guided conversation tools. Full reporting suite with benchmarking and risk registers.",
    annualPrice: 30,
    monthlyPrice: 36,
    icon: Rocket,
    popular: true,
    color: "from-violet-600 to-indigo-600",
    accentColor: "text-violet-600 dark:text-violet-400",
    bgAccent: "bg-violet-500/10",
    cta: "Choose Pro",
  },
  {
    id: "proplus",
    name: "Pro Plus",
    product: "Continuous Connection",
    audience: "For Team Members",
    description: "Extends access to every employee with personalised insights, base performance and development reviews, productivity tracking, and AI-guided self-improvement.",
    annualPrice: 35,
    monthlyPrice: 42,
    icon: UserCheck,
    popular: false,
    color: "from-emerald-600 to-teal-600",
    accentColor: "text-emerald-600 dark:text-emerald-400",
    bgAccent: "bg-emerald-500/10",
    cta: "Choose Pro Plus",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    product: "Continuous Performance",
    audience: "For Large Organisations",
    description: "Full-suite predictive analytics, custom calibration reviews, signals reconciliation, and dedicated success management for complex, large-scale deployments.",
    annualPrice: 45,
    monthlyPrice: 54,
    icon: Building2,
    popular: false,
    color: "from-blue-600 to-indigo-700",
    accentColor: "text-blue-600 dark:text-blue-400",
    bgAccent: "bg-blue-500/10",
    cta: "Contact Sales",
  },
];

type FeatureValue = boolean | string;

interface FeatureRow {
  feature: string;
  category: string;
  core: FeatureValue;
  pro: FeatureValue;
  proplus: FeatureValue;
  enterprise: FeatureValue;
}

const featureCategories = [
  { id: "access", label: "Access & Roles", icon: Users },
  { id: "feedback", label: "Feedback & Signals", icon: BarChart3 },
  { id: "reporting", label: "Reporting & Analytics", icon: FileText },
  { id: "automation", label: "AI & Automation", icon: Brain },
  { id: "compliance", label: "Compliance & Risk", icon: Shield },
  { id: "performance", label: "Performance & Development", icon: Target },
  { id: "enterprise", label: "Enterprise Features", icon: Lock },
];

const comparisonFeatures: FeatureRow[] = [
  { feature: "Admin Access", category: "access", core: true, pro: true, proplus: true, enterprise: true },
  { feature: "Member Manager Response", category: "access", core: true, pro: true, proplus: true, enterprise: true },
  { feature: "Manager Access & Tools", category: "access", core: false, pro: true, proplus: true, enterprise: true },
  { feature: "Team Member Access (Member Insight)", category: "access", core: false, pro: false, proplus: true, enterprise: true },

  { feature: "Feedback Library (5 Templates)", category: "feedback", core: true, pro: false, proplus: false, enterprise: false },
  { feature: "Feedback Library (Full)", category: "feedback", core: false, pro: true, proplus: true, enterprise: true },
  { feature: "Standard Signals Policy", category: "feedback", core: true, pro: true, proplus: true, enterprise: true },
  { feature: "Feedback Email Notifications", category: "feedback", core: true, pro: false, proplus: false, enterprise: false },
  { feature: "All Email Notifications", category: "feedback", core: false, pro: true, proplus: true, enterprise: true },

  { feature: "Reports / Heatmap / Executive / Board / PDF", category: "reporting", core: true, pro: true, proplus: true, enterprise: true },
  { feature: "Manual Report Issue Creation", category: "reporting", core: true, pro: false, proplus: false, enterprise: false },
  { feature: "Inline Report Issue Creation", category: "reporting", core: false, pro: true, proplus: true, enterprise: true },
  { feature: "Dashboard, Benchmarking & Index", category: "reporting", core: "Limited", pro: true, proplus: true, enterprise: true },
  { feature: "Individual Profile Analytics (Passport)", category: "reporting", core: true, pro: true, proplus: true, enterprise: true },

  { feature: "AI Assistant (Help)", category: "automation", core: true, pro: true, proplus: true, enterprise: true },
  { feature: "Manual Issues", category: "automation", core: true, pro: false, proplus: false, enterprise: false },
  { feature: "Automatic Issues (Eli Insights) — Central", category: "automation", core: false, pro: true, proplus: false, enterprise: false },
  { feature: "Automatic Issues (Eli Insights) — Full", category: "automation", core: false, pro: false, proplus: true, enterprise: true },
  { feature: "Manual Actions", category: "automation", core: true, pro: false, proplus: false, enterprise: false },
  { feature: "Auto Actions (Eli Suggested Actions) — Central", category: "automation", core: false, pro: true, proplus: false, enterprise: false },
  { feature: "Auto Actions (Eli Suggested Actions) — Full", category: "automation", core: false, pro: false, proplus: true, enterprise: true },
  { feature: "Eli Coach (AI Conversations)", category: "automation", core: false, pro: "Limited", proplus: true, enterprise: true },
  { feature: "Auto Targeting (Prediction)", category: "automation", core: false, pro: false, proplus: false, enterprise: true },
  { feature: "Signals Reconciliation", category: "automation", core: false, pro: false, proplus: false, enterprise: true },

  { feature: "Risk Register (Manual)", category: "compliance", core: true, pro: false, proplus: false, enterprise: false },
  { feature: "Auto Risk Register — Central", category: "compliance", core: false, pro: true, proplus: false, enterprise: false },
  { feature: "Auto Risk Register — Full", category: "compliance", core: false, pro: false, proplus: true, enterprise: true },
  { feature: "Audit Log", category: "compliance", core: true, pro: true, proplus: true, enterprise: true },

  { feature: "Auto Performance, Labels & Development", category: "performance", core: false, pro: false, proplus: true, enterprise: true },
  { feature: "Auto Productivity Tracking", category: "performance", core: false, pro: false, proplus: true, enterprise: true },
  { feature: "Base Performance Review", category: "performance", core: false, pro: false, proplus: true, enterprise: false },
  { feature: "Custom Performance Review", category: "performance", core: false, pro: false, proplus: false, enterprise: true },
  { feature: "Base Development Review", category: "performance", core: false, pro: false, proplus: true, enterprise: false },
  { feature: "Custom Development Review", category: "performance", core: false, pro: false, proplus: false, enterprise: true },
  { feature: "Custom Calibration Review", category: "performance", core: false, pro: false, proplus: false, enterprise: true },

  { feature: "Personalised Program Design", category: "enterprise", core: false, pro: false, proplus: false, enterprise: true },
  { feature: "Enterprise-grade Security & SSO", category: "enterprise", core: false, pro: false, proplus: false, enterprise: true },
  { feature: "Dedicated Success Manager", category: "enterprise", core: false, pro: false, proplus: false, enterprise: true },
];

const ppuAddons = [
  { id: "custom-feedback", name: "Custom Feedback Design", description: "Bespoke feedback instruments designed for your specific organisational needs", price: "$5,000", priceType: "one-off" },
  { id: "templates", name: "Expert Templates & Playbooks", description: "Access to curated library of expert templates and action playbooks", price: "$5", priceType: "per user/mo" },
  { id: "custom-targets", name: "Custom Targets & Measures", description: "Tailored performance targets and KPI measures for your industry", price: "Included", priceType: "Pro Plus & Enterprise", tiers: ["proplus", "enterprise"] },
  { id: "standard-targets", name: "Standard T&B Targets & Measures", description: "Pre-configured time & billing targets and standard industry measures", price: "Included", priceType: "Pro Plus+", tiers: ["proplus", "enterprise"] },
  { id: "tb-integration", name: "Time & Billing Integration", description: "Direct integration with your practice management / T&B system", price: "Included", priceType: "Pro Plus+", tiers: ["proplus", "enterprise"] },
];

const ppsAddons = [
  { id: "onboarding", name: "Implementation & Onboarding", description: "Full platform setup, configuration, data migration, and team training", price: "$20,000", altPrice: "$5 per user", priceType: "one-off" },
  { id: "history-load", name: "Historical Feedback Load", description: "Import and analyse your existing feedback data into Everperform", price: "$5,000", priceType: "one-off" },
  { id: "insight-session", name: "Insight Sessions", description: "Expert-led analysis sessions (monthly, quarterly, or annual) with actionable recommendations", price: "$20,000", priceType: "per engagement" },
  { id: "manager-inbox", name: "Manager Distribution Inbox", description: "Centralised manager inbox for distributing actions and recommendations across teams", price: "Included", priceType: "Pro+", tiers: ["pro", "proplus", "enterprise"] },
  { id: "auto-actions", name: "Automated Recommended Actions", description: "AI-generated action recommendations automatically distributed to relevant managers", price: "Included", priceType: "Pro+", tiers: ["pro", "proplus", "enterprise"] },
  { id: "managed-services", name: "Managed Services", description: "Dedicated team managing your Everperform instance, reporting, and escalations", price: "$20,000/yr", altPrice: "$5 per user/mo", priceType: "annual" },
];

const faqs = [
  {
    question: "How is pricing calculated?",
    answer: "Pricing is per active employee profile per month. You can choose monthly or annual billing. Annual billing saves you 20%. All prices are in AUD and exclude GST.",
  },
  {
    question: "What's the difference between Core, Pro, and Pro Plus?",
    answer: "Core provides board and executive visibility with essential listening and reporting. Pro adds manager-level tools including AI coaching, automated issue detection, and guided conversations. Pro Plus extends access to every team member with performance reviews, productivity tracking, and personalised AI recommendations.",
  },
  {
    question: "What are Admin, Member, and User roles?",
    answer: "Admins have full platform access and configuration rights ($80/mo). Members are managers who respond to feedback and manage teams ($40–$80/mo depending on tier). Users are employees who participate in feedback and access their personal insights ($2–$30/mo depending on tier).",
  },
  {
    question: "Can I add features to my plan?",
    answer: "Yes. Price Per User (PPU) add-ons like custom feedback design and expert templates can be added to any plan. Price Per Service (PPS) add-ons like insight sessions and managed services are available as needed.",
  },
  {
    question: "Can I change plans later?",
    answer: "Absolutely. You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle, and we'll prorate any differences.",
  },
  {
    question: "What does the Enterprise plan include?",
    answer: "Enterprise includes everything in Pro Plus, plus predictive targeting, signals reconciliation, custom calibration reviews, personalised program design, enterprise-grade security and SSO, and a dedicated success manager.",
  },
  {
    question: "How does the compliance module work?",
    answer: "Our compliance features automatically track psychosocial risk indicators via the risk register, generate audit-ready reports (including 40-page board PDFs), and provide evidence logging for WHS requirements. Risk registers are manual in Core and fully automated in Pro Plus and Enterprise.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes. We're SOC 2 Type II certified, ISO 27001 compliant, and meet GDPR requirements. Data is encrypted in transit and at rest, with role-based access controls and full audit trails. Enterprise plans include additional security features including SSO.",
  },
  {
    question: "Is there a free trial?",
    answer: "We offer a complimentary Feedback Opportunity Risk assessment (valued at $5,000) for Core-tier prospects, and a Productivity Opportunity assessment (valued at $15,000) for Pro-tier prospects. Contact us to learn more.",
  },
];

interface BuilderState {
  tier: string;
  users: number;
  isAnnual: boolean;
  addons: string[];
  name: string;
  email: string;
  company: string;
}

function PriceBuilder() {
  const [state, setState] = useState<BuilderState>({
    tier: "pro",
    users: 50,
    isAnnual: true,
    addons: [],
    name: "",
    email: "",
    company: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const selectedTier = tiers.find((t) => t.id === state.tier)!;
  const basePrice = state.isAnnual ? selectedTier.annualPrice : selectedTier.monthlyPrice;
  const monthlyTotal = basePrice * state.users;
  const annualTotal = monthlyTotal * 12;

  const addonTotal = useMemo(() => {
    let total = 0;
    state.addons.forEach((addonId) => {
      const ppu = ppuAddons.find((a) => a.id === addonId);
      if (ppu) {
        if (ppu.id === "templates") total += 5 * state.users;
      }
      const pps = ppsAddons.find((a) => a.id === addonId);
      if (pps) {
        if (pps.id === "managed-services") total += 5 * state.users;
      }
    });
    return total;
  }, [state.addons, state.users]);

  const grandMonthly = monthlyTotal + addonTotal;
  const grandAnnual = grandMonthly * 12;

  const oneOffTotal = useMemo(() => {
    let total = 0;
    state.addons.forEach((addonId) => {
      const ppu = ppuAddons.find((a) => a.id === addonId);
      if (ppu && ppu.price.startsWith("$") && ppu.priceType === "one-off") {
        total += parseInt(ppu.price.replace(/[^0-9]/g, ""));
      }
      const pps = ppsAddons.find((a) => a.id === addonId);
      if (pps && pps.price.startsWith("$") && (pps.priceType === "one-off" || pps.priceType === "per engagement")) {
        total += parseInt(pps.price.replace(/[^0-9]/g, ""));
      }
    });
    return total;
  }, [state.addons]);

  const toggleAddon = (id: string) => {
    setState((prev) => ({
      ...prev,
      addons: prev.addons.includes(id)
        ? prev.addons.filter((a) => a !== id)
        : [...prev.addons, id],
    }));
  };

  const sendQuote = async () => {
    if (!state.email || !state.name) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/pricing-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: state.name,
          email: state.email,
          company: state.company,
          tier: selectedTier.name,
          product: selectedTier.product,
          users: state.users,
          billing: state.isAnnual ? "Annual" : "Monthly",
          addons: state.addons.map((id) => {
            const ppu = ppuAddons.find((a) => a.id === id);
            const pps = ppsAddons.find((a) => a.id === id);
            return (ppu || pps)?.name || id;
          }),
        }),
      });
      if (!res.ok) throw new Error("Failed to send");
      setSent(true);
      posthog.capture("pricing_quote_sent", { tier: selectedTier.name, users: state.users });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Card className="overflow-hidden border-border/50" data-testid="price-builder">
      <div className="relative p-6 md:p-8" style={{ background: "linear-gradient(135deg, hsl(243 40% 12%) 0%, hsl(220 30% 8%) 50%, hsl(187 30% 10%) 100%)" }}>
        <div className="absolute inset-0">
          <div className="absolute top-[-20%] right-[-10%] w-[400px] h-[400px]" style={{ background: "radial-gradient(circle, rgba(56,49,250,0.1) 0%, rgba(56,49,250,0) 70%)" }} />
        </div>
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
            <Calculator className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Price Builder</h3>
            <p className="text-white/60 text-sm">Configure your plan and get an instant estimate</p>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        <div>
          <label className="text-sm font-semibold mb-3 block">1. Select your plan</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {tiers.map((tier) => {
              const TierIcon = tier.icon;
              return (
                <button
                  key={tier.id}
                  onClick={() => setState((prev) => ({ ...prev, tier: tier.id }))}
                  className={`relative p-4 rounded-xl border-2 transition-all text-left ${
                    state.tier === tier.id
                      ? "border-[#3831FA] bg-[#3831FA]/5"
                      : "border-border/50 hover:border-border"
                  }`}
                  data-testid={`builder-tier-${tier.id}`}
                >
                  <TierIcon className={`h-5 w-5 mb-2 ${state.tier === tier.id ? "text-[#3831FA]" : "text-muted-foreground"}`} />
                  <div className="font-bold text-sm">{tier.name}</div>
                  <div className="text-xs text-muted-foreground">{tier.product}</div>
                  {tier.popular && (
                    <Badge className="absolute -top-2 -right-2 text-[10px] px-1.5 py-0">Popular</Badge>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold mb-3 block">2. Number of employees</label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setState((prev) => ({ ...prev, users: Math.max(10, prev.users - 10) }))}
              className="w-10 h-10 rounded-lg border border-border/50 flex items-center justify-center hover:bg-muted transition-colors"
              data-testid="builder-users-minus"
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              type="number"
              value={state.users}
              onChange={(e) => setState((prev) => ({ ...prev, users: Math.max(1, parseInt(e.target.value) || 1) }))}
              className="w-24 h-10 text-center text-lg font-bold border border-border/50 rounded-lg bg-background"
              data-testid="builder-users-input"
            />
            <button
              onClick={() => setState((prev) => ({ ...prev, users: prev.users + 10 }))}
              className="w-10 h-10 rounded-lg border border-border/50 flex items-center justify-center hover:bg-muted transition-colors"
              data-testid="builder-users-plus"
            >
              <Plus className="h-4 w-4" />
            </button>
            <span className="text-sm text-muted-foreground">employees</span>
          </div>
          <div className="flex gap-2 mt-3">
            {[25, 50, 100, 250, 500, 1000].map((n) => (
              <button
                key={n}
                onClick={() => setState((prev) => ({ ...prev, users: n }))}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  state.users === n ? "bg-[#3831FA] text-white" : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
                data-testid={`builder-preset-${n}`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold mb-3 block">3. Billing period</label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setState((prev) => ({ ...prev, isAnnual: false }))}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                !state.isAnnual ? "bg-[#3831FA] text-white" : "bg-muted text-muted-foreground"
              }`}
              data-testid="builder-billing-monthly"
            >
              Monthly
            </button>
            <button
              onClick={() => setState((prev) => ({ ...prev, isAnnual: true }))}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                state.isAnnual ? "bg-[#3831FA] text-white" : "bg-muted text-muted-foreground"
              }`}
              data-testid="builder-billing-annual"
            >
              Annual
            </button>
            {state.isAnnual && (
              <Badge variant="secondary" className="text-xs bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">Save 20%</Badge>
            )}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold mb-3 block">4. Add-ons (optional)</label>
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Price Per User Add-ons</p>
            {ppuAddons.map((addon) => (
              <button
                key={addon.id}
                onClick={() => toggleAddon(addon.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all text-left ${
                  state.addons.includes(addon.id)
                    ? "border-[#3831FA] bg-[#3831FA]/5"
                    : "border-border/50 hover:border-border"
                }`}
                data-testid={`builder-addon-${addon.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    state.addons.includes(addon.id) ? "border-[#3831FA] bg-[#3831FA]" : "border-border"
                  }`}>
                    {state.addons.includes(addon.id) && <CheckCircle2 className="h-3 w-3 text-white" />}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{addon.name}</div>
                    <div className="text-xs text-muted-foreground">{addon.description}</div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <div className="text-sm font-bold">{addon.price}</div>
                  <div className="text-[10px] text-muted-foreground">{addon.priceType}</div>
                </div>
              </button>
            ))}

            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 mt-4">Price Per Service Add-ons</p>
            {ppsAddons.map((addon) => (
              <button
                key={addon.id}
                onClick={() => toggleAddon(addon.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all text-left ${
                  state.addons.includes(addon.id)
                    ? "border-[#3831FA] bg-[#3831FA]/5"
                    : "border-border/50 hover:border-border"
                }`}
                data-testid={`builder-addon-${addon.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    state.addons.includes(addon.id) ? "border-[#3831FA] bg-[#3831FA]" : "border-border"
                  }`}>
                    {state.addons.includes(addon.id) && <CheckCircle2 className="h-3 w-3 text-white" />}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{addon.name}</div>
                    <div className="text-xs text-muted-foreground">{addon.description}</div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <div className="text-sm font-bold">{addon.price}</div>
                  {addon.altPrice && <div className="text-[10px] text-muted-foreground">or {addon.altPrice}</div>}
                  <div className="text-[10px] text-muted-foreground">{addon.priceType}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <Card className="p-6 bg-muted/30 border-border/50">
          <h4 className="font-bold mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#3831FA]" />
            Your Estimate
          </h4>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>{selectedTier.name} — {state.users} users × ${basePrice}/mo</span>
              <span className="font-bold">${monthlyTotal.toLocaleString()}/mo</span>
            </div>
            {addonTotal > 0 && (
              <div className="flex justify-between text-sm">
                <span>Recurring add-ons</span>
                <span className="font-bold">+${addonTotal.toLocaleString()}/mo</span>
              </div>
            )}
            <div className="border-t border-border/50 pt-3 flex justify-between">
              <span className="font-bold">Monthly Total</span>
              <span className="text-xl font-black text-[#3831FA]">${grandMonthly.toLocaleString()}/mo</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Annual Total</span>
              <span className="font-bold">${grandAnnual.toLocaleString()}/yr</span>
            </div>
            {oneOffTotal > 0 && (
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>One-off setup costs</span>
                <span className="font-bold">+${oneOffTotal.toLocaleString()}</span>
              </div>
            )}
          </div>
        </Card>

        <div className="border-t border-border/50 pt-6">
          <h4 className="font-bold mb-4 flex items-center gap-2">
            <Mail className="h-4 w-4 text-[#3831FA]" />
            Email this quote to yourself
          </h4>
          {sent ? (
            <div className="text-center py-6">
              <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto mb-3" />
              <p className="font-bold text-lg mb-1">Quote sent!</p>
              <p className="text-sm text-muted-foreground">Check your inbox for your personalised pricing summary.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={state.name}
                  onChange={(e) => setState((prev) => ({ ...prev, name: e.target.value }))}
                  className="h-10 px-3 rounded-lg border border-border/50 bg-background text-sm"
                  data-testid="builder-name"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={state.email}
                  onChange={(e) => setState((prev) => ({ ...prev, email: e.target.value }))}
                  className="h-10 px-3 rounded-lg border border-border/50 bg-background text-sm"
                  data-testid="builder-email"
                />
                <input
                  type="text"
                  placeholder="Company (optional)"
                  value={state.company}
                  onChange={(e) => setState((prev) => ({ ...prev, company: e.target.value }))}
                  className="h-10 px-3 rounded-lg border border-border/50 bg-background text-sm"
                  data-testid="builder-company"
                />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button
                onClick={sendQuote}
                disabled={!state.name || !state.email || sending}
                className="gap-2"
                data-testid="builder-send-quote"
              >
                {sending ? "Sending..." : "Send My Quote"}
                <Send className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(["access"]));

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <section className="relative overflow-hidden py-20 md:py-28" style={{ background: "linear-gradient(135deg, hsl(243 40% 12%) 0%, hsl(220 30% 8%) 50%, hsl(187 30% 10%) 100%)" }}>
          <div className="absolute inset-0">
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px]" style={{ background: "radial-gradient(circle, rgba(56,49,250,0.15) 0%, rgba(56,49,250,0) 70%)" }} />
            <div className="absolute bottom-[-20%] left-[-5%] w-[500px] h-[500px]" style={{ background: "radial-gradient(circle, rgba(62,168,174,0.1) 0%, rgba(62,168,174,0) 70%)" }} />
          </div>
          <div className="container px-4 md:px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center max-w-3xl mx-auto"
            >
              <Badge variant="secondary" className="mb-6 glass-button text-white/90 border-white/15" data-testid="badge-pricing">
                Pricing
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight" data-testid="heading-pricing">
                Simple, transparent{" "}
                <span className="gradient-text">pricing</span>
              </h1>
              <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-8">
                Choose the plan that fits your organisation. Scale from listening
                to full continuous performance — all powered by AI.
              </p>

              <div className="flex items-center justify-center gap-3" data-testid="billing-toggle">
                <span className={`text-sm font-medium transition-colors ${!isAnnual ? "text-white" : "text-white/50"}`}>Monthly</span>
                <button
                  onClick={() => setIsAnnual(!isAnnual)}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${isAnnual ? "bg-[#3831FA]" : "bg-white/20"}`}
                  data-testid="button-billing-toggle"
                >
                  <span className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${isAnnual ? "translate-x-6" : "translate-x-1"}`} />
                </button>
                <span className={`text-sm font-medium transition-colors ${isAnnual ? "text-white" : "text-white/50"}`}>Annual</span>
                {isAnnual && (
                  <Badge className="text-xs bg-emerald-500 text-white border-0">Save 20%</Badge>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container px-4 md:px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
              {tiers.map((tier, index) => {
                const TierIcon = tier.icon;
                return (
                  <motion.div
                    key={tier.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card
                      className={`p-6 h-full flex flex-col relative hover-elevate transition-all duration-300 ${
                        tier.popular ? "border-[#3831FA] shadow-lg shadow-[#3831FA]/10" : "border-border/50"
                      }`}
                      data-testid={`pricing-card-${tier.id}`}
                    >
                      {tier.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <Badge className="bg-[#3831FA] text-white border-0 text-xs px-3">Most Popular</Badge>
                        </div>
                      )}

                      <div className="mb-4">
                        <div className={`w-10 h-10 rounded-lg ${tier.bgAccent} flex items-center justify-center mb-3`}>
                          <TierIcon className={`h-5 w-5 ${tier.accentColor}`} />
                        </div>
                        <h3 className="text-xl font-bold">{tier.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{tier.product}</p>
                      </div>

                      <p className="text-sm text-muted-foreground mb-5 flex-grow-0">{tier.description}</p>

                      <div className="mb-5">
                        {tier.id !== "enterprise" ? (
                          <>
                            <div className="flex items-baseline gap-1">
                              <span className="text-4xl font-black">${isAnnual ? tier.annualPrice : tier.monthlyPrice}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              per employee / month{isAnnual ? ", billed annually" : ""}
                            </p>
                            {isAnnual && (
                              <p className="text-xs text-muted-foreground/70 mt-0.5">
                                ${tier.monthlyPrice}/mo if billed monthly
                              </p>
                            )}
                          </>
                        ) : (
                          <>
                            <div className="flex items-baseline gap-1">
                              <span className="text-4xl font-black">${isAnnual ? tier.annualPrice : tier.monthlyPrice}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              per employee / month{isAnnual ? ", billed annually" : ""}
                            </p>
                            <p className="text-xs text-muted-foreground/70 mt-0.5">
                              Custom pricing available for 500+ users
                            </p>
                          </>
                        )}
                      </div>

                      <div className="flex-grow" />

                      <Link href={tier.id === "enterprise" ? "/demo" : "/demo"} onClick={() => posthog.capture("cta_clicked", { cta_name: tier.id, location: "pricing_card" })}>
                        <Button
                          className={`w-full gap-2 ${tier.popular ? "bg-[#3831FA] hover:bg-[#3831FA]/90" : ""}`}
                          variant={tier.popular ? "default" : "outline"}
                          data-testid={`button-${tier.id}-cta`}
                        >
                          {tier.cta}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center mt-6"
            >
              <p className="text-sm text-muted-foreground">
                All prices in AUD, excluding GST. Minimum 10 users.{" "}
                <a href="#builder" className="text-[#3831FA] hover:underline font-medium">
                  Build your custom quote below →
                </a>
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight" data-testid="heading-user-pricing">
                User Role{" "}
                <span className="gradient-text">Pricing</span>
              </h2>
              <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
                Each plan includes three user tiers with different access levels.
                Pricing scales based on the role and plan selected.
              </p>
            </motion.div>

            <div className="overflow-x-auto">
              <table className="w-full max-w-4xl mx-auto" data-testid="user-pricing-table">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-4 px-4 font-medium text-sm">User Role</th>
                    <th className="text-center py-4 px-4 font-medium text-sm">Core</th>
                    <th className="text-center py-4 px-4 font-medium text-sm">
                      <span className="flex items-center justify-center gap-1">Pro <Badge className="text-[9px] px-1 py-0 bg-[#3831FA]">Popular</Badge></span>
                    </th>
                    <th className="text-center py-4 px-4 font-medium text-sm">Pro Plus</th>
                    <th className="text-center py-4 px-4 font-medium text-sm">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/30">
                    <td className="py-3 px-4">
                      <div className="text-sm font-medium">Admin</div>
                      <div className="text-xs text-muted-foreground">Full platform access & configuration</div>
                    </td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$80</td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$80</td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$80</td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$80</td>
                  </tr>
                  <tr className="border-b border-border/30">
                    <td className="py-3 px-4">
                      <div className="text-sm font-medium">Member (Manager)</div>
                      <div className="text-xs text-muted-foreground">Team management & response tools</div>
                    </td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$40</td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$40</td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$60</td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$80</td>
                  </tr>
                  <tr className="border-b border-border/30">
                    <td className="py-3 px-4">
                      <div className="text-sm font-medium">User (Employee)</div>
                      <div className="text-xs text-muted-foreground">Feedback participation & personal insights</div>
                    </td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$2–$5</td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$10</td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$20</td>
                    <td className="py-3 px-4 text-center text-sm font-bold">$30</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-center text-xs text-muted-foreground/70 mt-4 max-w-2xl mx-auto">
              Prices are per user per month. Most organisations use the blended per-employee rate shown on the plan cards above.
              Role-specific pricing applies for custom configurations.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight" data-testid="heading-comparison">
                Compare all{" "}
                <span className="gradient-text">features</span>
              </h2>
              <p className="text-muted-foreground text-sm">
                See exactly what&apos;s included in each plan
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto">
              <div className="hidden md:grid grid-cols-5 gap-0 border-b border-border/50 pb-3 mb-2 sticky top-0 bg-background z-10">
                <div className="px-4 text-sm font-medium text-muted-foreground">Feature</div>
                {tiers.map((tier) => (
                  <div key={tier.id} className="text-center text-sm font-bold">
                    {tier.name}
                  </div>
                ))}
              </div>

              {featureCategories.map((cat) => {
                const CatIcon = cat.icon;
                const catFeatures = comparisonFeatures.filter((f) => f.category === cat.id);
                const isExpanded = expandedCategories.has(cat.id);

                return (
                  <div key={cat.id} className="border-b border-border/30" data-testid={`feature-cat-${cat.id}`}>
                    <button
                      onClick={() => toggleCategory(cat.id)}
                      className="w-full flex items-center justify-between py-3 px-4 hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <CatIcon className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-bold">{cat.label}</span>
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{catFeatures.length}</Badge>
                      </div>
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          {catFeatures.map((row) => (
                            <div key={row.feature} className="grid grid-cols-2 md:grid-cols-5 gap-0 py-2.5 px-4 hover:bg-muted/20 transition-colors items-center">
                              <div className="text-sm col-span-2 md:col-span-1 mb-1 md:mb-0">{row.feature}</div>
                              {(["core", "pro", "proplus", "enterprise"] as const).map((tierId) => (
                                <div key={tierId} className="text-center text-sm">
                                  <span className="md:hidden text-xs text-muted-foreground mr-1">{tiers.find((t) => t.id === tierId)?.name}:</span>
                                  {typeof row[tierId] === "boolean" ? (
                                    row[tierId] ? (
                                      <CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto inline-block" />
                                    ) : (
                                      <X className="h-4 w-4 text-muted-foreground/30 mx-auto inline-block" />
                                    )
                                  ) : (
                                    <span className="text-xs font-medium text-amber-600 dark:text-amber-400">{row[tierId]}</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="text-center mt-4">
                <button
                  onClick={() => {
                    const allIds = featureCategories.map((c) => c.id);
                    const allExpanded = allIds.every((id) => expandedCategories.has(id));
                    setExpandedCategories(allExpanded ? new Set() : new Set(allIds));
                  }}
                  className="text-sm text-[#3831FA] hover:underline font-medium"
                  data-testid="button-toggle-all-features"
                >
                  {featureCategories.every((c) => expandedCategories.has(c.id)) ? "Collapse All" : "Expand All Categories"}
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight" data-testid="heading-addons">
                Add-ons &{" "}
                <span className="gradient-text">Services</span>
              </h2>
              <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
                Extend your platform with additional capabilities. Available as Price Per User (PPU) or Price Per Service (PPS) options.
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Price Per User (PPU)
                </h3>
                <div className="space-y-3">
                  {ppuAddons.map((addon) => (
                    <Card key={addon.id} className="p-4 border-border/50 hover-elevate transition-all duration-300" data-testid={`addon-${addon.id}`}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-sm font-bold">{addon.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{addon.description}</p>
                        </div>
                        <div className="text-right flex-shrink-0 ml-4">
                          <div className="text-sm font-bold">{addon.price}</div>
                          <div className="text-[10px] text-muted-foreground">{addon.priceType}</div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Price Per Service (PPS)
                </h3>
                <div className="space-y-3">
                  {ppsAddons.map((addon) => (
                    <Card key={addon.id} className="p-4 border-border/50 hover-elevate transition-all duration-300" data-testid={`addon-${addon.id}`}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-sm font-bold">{addon.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{addon.description}</p>
                        </div>
                        <div className="text-right flex-shrink-0 ml-4">
                          <div className="text-sm font-bold">{addon.price}</div>
                          {addon.altPrice && <div className="text-[10px] text-muted-foreground">or {addon.altPrice}</div>}
                          <div className="text-[10px] text-muted-foreground">{addon.priceType}</div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20" id="builder">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <PriceBuilder />
            </motion.div>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-muted/20">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <HelpCircle className="h-5 w-5 text-[#3831FA]" />
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight" data-testid="heading-faq">
                  Frequently asked questions
                </h2>
              </div>
              <p className="text-muted-foreground text-sm">
                Everything you need to know about our pricing
              </p>
            </motion.div>

            <div className="max-w-2xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger className="text-left text-sm" data-testid={`faq-trigger-${index}`}>
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden border-0 shadow-xl">
                <div className="relative p-8 md:p-12 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(243 95% 59%) 0%, hsl(187 92% 42%) 100%)" }}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_60%)]" />
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                    <div className="text-center md:text-left">
                      <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight" data-testid="heading-cta">
                        Ready to see Everperform{" "}
                        <span className="text-white/80">in action?</span>
                      </h2>
                      <p className="text-white/70 max-w-xl leading-relaxed text-sm">
                        Book a personalised demo and we&apos;ll show you exactly how Everperform
                        can work for your organisation, team size, and industry.
                      </p>
                    </div>
                    <div className="flex flex-col gap-3 flex-shrink-0">
                      <Button
                        asChild
                        size="lg"
                        className="bg-white text-[#3831FA] hover:bg-white/90 font-bold"
                      >
                        <Link href="/demo" data-testid="link-pricing-demo" onClick={() => posthog.capture("cta_clicked", { cta_name: "book_demo", location: "pricing_bottom_cta" })}>
                          Book a Demo
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="border-white/30 text-white hover:bg-white/10"
                      >
                        <Link href="/discover" data-testid="link-pricing-discover">
                          Explore the Platform
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
