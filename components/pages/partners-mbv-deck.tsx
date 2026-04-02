"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { SlidePlayer } from "@/components/slide-player";
import { mbvDeckSlides } from "@/data/slides-mbv-deck";
import {
  Shield,
  Heart,
  AlertTriangle,
  Target,
  Users,
  TrendingUp,
  CheckCircle,
  BarChart3,
  ShieldCheck,
  FileCheck,
  Building2,
  Layers,
  MessageSquare,
  HardHat,
  Eye,
  Play,
  Download,
  ExternalLink,
  FileText,
  Phone,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const mbvLogo = "/assets/mbv-logo.png";
const everperformLogo = "/assets/Everperform_Logo_White_&_Trans_1774342713551.png";
const hardhatImg = "/assets/construction-hardhat.jpg";

export default function PartnersMBVDeck() {
  const [presenting, setPresenting] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCanva = () => {
    window.open("https://www.canva.com/design/create", "_blank");
  };

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      <div className="no-print">
        <Navigation />
      </div>

      <div className="no-print sticky top-16 z-40 bg-[#0a0e17]/90 backdrop-blur-md border-b border-white/[0.06]">
        <div className="max-w-[1100px] mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/partners/masterbuilders-vic">
              <span className="text-sm text-white/40 hover:text-white/70 cursor-pointer transition-colors" data-testid="link-back-mbv">
                MBV Proposal
              </span>
            </Link>
            <span className="text-white/20">/</span>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-amber-400" />
              <span className="text-sm font-semibold text-white">Presentation Deck</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={() => setPresenting(true)}
              className="gap-1.5 text-xs bg-amber-500 hover:bg-amber-600 text-black"
              data-testid="button-present"
            >
              <Play className="h-3.5 w-3.5" />
              Presentation
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrint}
              className="gap-1.5 text-xs border-white/10 text-white/60 hover:text-white hover:bg-white/5"
              data-testid="button-download-pdf"
            >
              <Download className="h-3.5 w-3.5" />
              Create PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCanva}
              className="gap-1.5 text-xs border-white/10 text-white/60 hover:text-white hover:bg-white/5"
              data-testid="button-open-canva"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Edit in Canva
            </Button>
          </div>
        </div>
      </div>

      <SlidePlayer slides={mbvDeckSlides} deckTitle="MBV × Everperform" isOpen={presenting} onClose={() => setPresenting(false)} />

      <div id="deck-content" className="mbv-deck-print-area py-8 px-4">
        <div className="max-w-[1100px] mx-auto space-y-6">

          <div className="mbv-slide bg-gradient-to-br from-[#0f1520] to-[#0a0e17] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14 flex flex-col md:flex-row items-center gap-10 h-full">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-6">
                  <img src={mbvLogo} alt="MBV" className="h-12 w-auto" />
                  <span className="text-white/20 text-2xl font-light">×</span>
                  <img src={everperformLogo} alt="Everperform" className="h-6 w-auto" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4" data-testid="text-deck-title">
                  Protecting the People<br />Who Build Our State
                </h1>
                <p className="text-base text-white/45 leading-relaxed max-w-xl">
                  A workforce intelligence partnership to extend physical safety into psychological wellbeing — giving MBV members the tools to detect risk early, act decisively, and build a defensible system of record.
                </p>
              </div>
              <div className="shrink-0 w-[280px]">
                <div className="rounded-xl overflow-hidden border border-white/[0.08]">
                  <img src={hardhatImg} alt="Construction hard hat" className="w-full h-auto" />
                </div>
              </div>
            </div>
          </div>

          <div className="mbv-slide bg-[#0f1520] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-red-400" />
                <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-red-400">The Crisis Facing Construction</p>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">An Industry in Silent Crisis</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { value: "190", label: "Workers lost to suicide annually", color: "text-red-400", border: "border-red-500/20" },
                  { value: "$502K", label: "Average cost per MH claim", color: "text-amber-400", border: "border-amber-500/20" },
                  { value: "6×", label: "More likely to die from suicide than workplace accident", color: "text-red-400", border: "border-red-500/20" },
                  { value: "32 wks", label: "Average paid time off per MH claim", color: "text-amber-400", border: "border-amber-500/20" },
                ].map((stat) => (
                  <div key={stat.value} className={`bg-white/[0.03] border ${stat.border} rounded-xl p-5 text-center`}>
                    <p className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</p>
                    <p className="text-[11px] text-white/40 leading-relaxed">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mbv-slide bg-[#0f1520] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14">
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-violet-400 mb-2">Strategic Alignment</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">MBV Strategic Priorities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { icon: Users, title: "Workforce Capacity", desc: "Understand the capacity of the workforce to deliver on Victorian construction needs", color: "text-blue-400", bg: "bg-blue-500/10" },
                  { icon: Heart, title: "Wellbeing & Retention", desc: "Support and intervene with the wellbeing and retention of the construction workforce", color: "text-rose-400", bg: "bg-rose-500/10" },
                  { icon: AlertTriangle, title: "Suicide Prevention", desc: "Prevent suicide, substance abuse, domestic violence, and other critical risks", color: "text-red-400", bg: "bg-red-500/10" },
                  { icon: BarChart3, title: "Workforce Intelligence", desc: "Capture data about how people work, what issues they face, and the risks they present", color: "text-violet-400", bg: "bg-violet-500/10" },
                  { icon: FileCheck, title: "Program Effectiveness", desc: "Evidence how programs have improved circumstances and mitigated psychosocial risks", color: "text-emerald-400", bg: "bg-emerald-500/10" },
                  { icon: Shield, title: "PCBU & Director Risk", desc: "Reduce PCBU and director liability under WorkSafe psychosocial safety regulations", color: "text-amber-400", bg: "bg-amber-500/10" },
                ].map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                      <div className={`w-9 h-9 rounded-lg ${p.bg} flex items-center justify-center mb-3`}>
                        <Icon className={`h-4 w-4 ${p.color}`} />
                      </div>
                      <h3 className="text-sm font-bold text-white mb-1">{p.title}</h3>
                      <p className="text-[11px] text-white/40 leading-relaxed">{p.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mbv-slide bg-[#0f1520] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14">
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-amber-400 mb-2">How It Works</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">The Everperform Solution</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/[0.03] border border-amber-500/15 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-amber-400" />
                    </div>
                    <h3 className="text-base font-bold text-white">SMS-First Delivery</h3>
                  </div>
                  <ul className="space-y-2">
                    {[
                      "No app download — works with any web-enabled phone",
                      "30-second pulse surveys via text message",
                      "Reaches workers on site, in transit, or on break",
                      "Response rates via SMS higher for blue collar workforce",
                      "Construction-calibrated language, multilingual",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-white/50">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white/[0.03] border border-red-500/15 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                      <Eye className="h-5 w-5 text-red-400" />
                    </div>
                    <h3 className="text-base font-bold text-white">Early Warning System</h3>
                  </div>
                  <ul className="space-y-2">
                    {[
                      "AI-driven analysis across all 17 psychosocial hazards",
                      "Individual and team-level risk signals",
                      "Mental health crisis indicators detected early",
                      "Substance use and DV exposure patterns surfaced",
                      "Coercive management detection",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-white/50">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mbv-slide bg-[#0f1520] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14">
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-cyan-400 mb-2">Reporting</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Three-Tier Reporting Architecture</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    icon: Building2, title: "Business Owners", tier: "Tier 1", color: "text-amber-400", border: "border-amber-500/20", bg: "bg-amber-500/10",
                    features: ["Monthly workforce risk reports", "Actionable insights per team or site", "System of record for consultations", "WorkSafe compliance evidence pack"],
                  },
                  {
                    icon: Layers, title: "MBV (Aggregate)", tier: "Tier 2", color: "text-violet-400", border: "border-violet-500/20", bg: "bg-violet-500/10",
                    features: ["Deidentified cross-cohort analytics", "Industry-wide threat pattern analysis", "Regional and trade-specific benchmarks", "Program effectiveness evidence"],
                  },
                  {
                    icon: ShieldCheck, title: "Insurance Partners", tier: "Tier 3", color: "text-cyan-400", border: "border-cyan-500/20", bg: "bg-cyan-500/10",
                    features: ["Deidentified risk assessment lens", "Claims frequency trend analysis", "Proactive risk mitigation evidence", "Premium reduction justification"],
                  },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <div key={t.title} className={`bg-white/[0.03] border ${t.border} rounded-xl p-5`}>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded-lg ${t.bg} flex items-center justify-center`}>
                          <Icon className={`h-5 w-5 ${t.color}`} />
                        </div>
                        <span className={`text-[10px] font-bold tracking-wider uppercase ${t.color}`}>{t.tier}</span>
                      </div>
                      <h3 className="text-sm font-bold text-white mb-3">{t.title}</h3>
                      <ul className="space-y-1.5">
                        {t.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <CheckCircle className={`h-3.5 w-3.5 ${t.color} shrink-0 mt-0.5`} />
                            <span className="text-[11px] text-white/45">{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mbv-slide bg-[#0f1520] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14">
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-emerald-400 mb-2">12-Month Program</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Pilot Timeline</h2>
              <p className="text-sm text-white/40 mb-8">20 businesses · ~300 workers · Phased rollout</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { icon: HardHat, week: "Week 1–2", phase: "DEPLOY", title: "Onboarding & Baseline", desc: "Automated setup across 20 pilot businesses. SMS-first pulse deployment. Baseline risk assessment.", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/15" },
                  { icon: AlertTriangle, week: "Month 1", phase: "DETECT", title: "Early Warning Signals", desc: "Continuous listening via construction-specific pulses. Early warning signals for MH, substance use, DV.", color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/15" },
                  { icon: MessageSquare, week: "Month 2–3", phase: "DIRECT", title: "Manager Enablement", desc: "Monthly risk reports and guided conversation frameworks. System of record for compliance.", color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/15" },
                  { icon: Heart, week: "Month 3–6", phase: "ACT", title: "Intervention & Support", desc: "Targeted support pathways activated. Connection to EAP, mental health services.", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/15" },
                  { icon: BarChart3, week: "Month 6", phase: "REPORT", title: "MBV Industry Intelligence", desc: "Deidentified aggregate insights delivered to MBV. Threat pattern analysis across trades.", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/15" },
                  { icon: TrendingUp, week: "Month 7–12", phase: "SCALE", title: "Expansion & Optimisation", desc: "Co-investment phase begins. Pilot learnings inform broader rollout to 6,000+ members.", color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/15" },
                ].map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.phase} className={`bg-white/[0.03] border ${step.border} rounded-xl p-4`}>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-8 h-8 rounded-lg ${step.bg} flex items-center justify-center`}>
                          <Icon className={`h-4 w-4 ${step.color}`} />
                        </div>
                        <span className={`text-[10px] font-bold tracking-wider ${step.color}`}>{step.week}</span>
                      </div>
                      <p className={`text-[10px] font-bold tracking-wider uppercase ${step.color} mb-1`}>{step.phase}</p>
                      <h3 className="text-xs font-bold text-white mb-1.5">{step.title}</h3>
                      <p className="text-[10px] text-white/40 leading-relaxed">{step.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mbv-slide bg-[#0f1520] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14">
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-amber-400 mb-2">Regulatory Compliance</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">WorkSafe Compliance Loop</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {[
                  { step: "01", title: "Identify", desc: "Continuous pulse surveys detect psychosocial hazards across all 17 Comcare dimensions", color: "text-amber-400", border: "border-amber-500/20", bg: "bg-amber-500/10" },
                  { step: "02", title: "Assess", desc: "AI-driven analysis evaluates risk severity, patterns, and combinations at every level", color: "text-red-400", border: "border-red-500/20", bg: "bg-red-500/10" },
                  { step: "03", title: "Control", desc: "Guided manager interventions with conversation frameworks and escalation protocols", color: "text-violet-400", border: "border-violet-500/20", bg: "bg-violet-500/10" },
                  { step: "04", title: "Record", desc: "Complete system of record — every signal, conversation, and action documented for defensibility", color: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-500/10" },
                ].map((node) => (
                  <div key={node.step} className={`bg-white/[0.03] border ${node.border} rounded-xl p-5 text-center`}>
                    <p className={`text-3xl font-bold ${node.color} mb-2`}>{node.step}</p>
                    <h3 className="text-sm font-bold text-white mb-2">{node.title}</h3>
                    <p className="text-[11px] text-white/40 leading-relaxed">{node.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mbv-slide bg-gradient-to-r from-cyan-500/5 via-[#0f1520] to-violet-500/5 border border-cyan-500/10 rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14 flex items-center justify-center min-h-[300px]">
              <div className="text-center max-w-2xl">
                <ShieldCheck className="h-10 w-10 text-cyan-400 mx-auto mb-5" />
                <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-cyan-400 mb-4">WorkSafe Aligned · Australian Sovereign</p>
                <p className="text-sm md:text-base text-white/55 leading-relaxed">
                  Everperform is fully aligned with WorkSafe Victoria's psychosocial safety framework. All workforce data is hosted on sovereign Australian infrastructure — never offshore. The platform is built with privacy-first architecture, enterprise-grade encryption, and full individual consent controls. Private. Secure. Compliant.
                </p>
              </div>
            </div>
          </div>

          <div className="mbv-slide bg-[#0f1520] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14">
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-emerald-400 mb-2">Beyond The Pilot</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Strategic Scale Value</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {[
                  { title: "6,000+ Member Businesses", desc: "MBV's membership base represents scale opportunity for industry-wide transformation", color: "text-amber-400", bg: "bg-amber-500/10" },
                  { title: "Industry Benchmarking", desc: "Aggregate data creates construction-sector benchmarks unavailable anywhere else", color: "text-violet-400", bg: "bg-violet-500/10" },
                  { title: "Insurance Partnerships", desc: "Risk mitigation evidence supports premium reduction conversations with insurers", color: "text-cyan-400", bg: "bg-cyan-500/10" },
                  { title: "Regulatory Leadership", desc: "Position MBV as the leader in psychosocial safety compliance for construction", color: "text-emerald-400", bg: "bg-emerald-500/10" },
                ].map((item) => (
                  <div key={item.title} className={`bg-white/[0.03] border border-white/[0.06] rounded-xl p-5`}>
                    <div className={`w-2 h-2 rounded-full ${item.bg} mb-3`} />
                    <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-[11px] text-white/40 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mbv-slide bg-[#0f1520] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14 flex items-center justify-center min-h-[300px]">
              <div className="text-center max-w-2xl">
                <p className="text-2xl md:text-3xl font-bold text-white/80 italic leading-relaxed mb-6">
                  "From physical safety to psychological safety — protecting the people who build our state."
                </p>
                <div className="flex items-center justify-center gap-4">
                  <img src={mbvLogo} alt="MBV" className="h-8 w-auto opacity-50" />
                  <span className="text-white/15 text-xl">×</span>
                  <img src={everperformLogo} alt="Everperform" className="h-4 w-auto opacity-50" />
                </div>
              </div>
            </div>
          </div>

          <div className="mbv-slide bg-gradient-to-br from-amber-500/5 via-[#0f1520] to-[#0f1520] border border-amber-500/15 rounded-2xl overflow-hidden">
            <div className="p-10 md:p-14">
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-amber-400 mb-2">Next Steps</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
                Let's Protect Victoria's Construction Workforce
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
                {[
                  { name: "Matt Von der Muhll", email: "matt.vondermuhll@everperform.com", phone: "+61 409 133 561" },
                  { name: "Simon Thomson", email: "simon.thomson@everperform.com", phone: "+61 409 355 508" },
                ].map((contact) => (
                  <div key={contact.name} className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-5">
                    <h3 className="text-sm font-bold text-white mb-3">{contact.name}</h3>
                    <div className="space-y-2">
                      <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-xs text-white/45 hover:text-amber-400 transition-colors">
                        <Mail className="h-3.5 w-3.5" />
                        {contact.email}
                      </a>
                      <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-xs text-white/45 hover:text-amber-400 transition-colors">
                        <Phone className="h-3.5 w-3.5" />
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }

          body, html {
            background: #0a0e17 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          @page {
            size: A4 landscape;
            margin: 10mm;
          }

          .mbv-deck-print-area {
            padding: 0 !important;
          }

          .mbv-slide {
            page-break-after: always;
            break-after: page;
            page-break-inside: avoid;
            break-inside: avoid;
            border-radius: 0 !important;
            border: none !important;
            margin: 0 !important;
          }

          .mbv-slide:last-child {
            page-break-after: auto;
            break-after: auto;
          }
        }
      `}</style>
    </div>
  );
}
