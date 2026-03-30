"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ArrowRight,
  TrendingUp,
  Shield,
  Heart,
  Award,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  DollarSign,
  Users,
  BarChart3,
  Scale,
  Building2,
  Brain,
  Flame,
  Clock,
  UserMinus,
  FileWarning,
  ExternalLink,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

const pillars = [
  {
    id: "engagement",
    pillarNum: "01",
    title: "Wellbeing & Engagement",
    roiValue: "21×",
    roiLabel: "Return on Investment",
    color: "from-violet-600 to-blue-500",
    bgLight: "bg-violet-50 dark:bg-violet-950/30",
    borderColor: "border-violet-500",
    textColor: "text-violet-600 dark:text-violet-400",
    badgeColor: "bg-violet-600",
    statColor: "text-violet-600 dark:text-violet-400",
    icon: Heart,
    description:
      "Burnout, absenteeism, presenteeism, and the domino effect of regrettable departures represent the most significant — and most preventable — drains on organisational performance.",
    insight:
      "Research consistently shows that when valued colleagues leave, remaining team members reassess their own commitment — creating cycles of attrition that are far harder to reverse once underway. Everperform surfaces these early warning signals before the cycle begins.",
    insightSource: "Work Institute / Gallup",
    stats: [
      {
        value: "52%",
        description:
          "Of employees globally reported feeling burned out in 2024. Women reported even higher rates at 59%, compared to 46% for men.",
        source: "Gallup / Teamout, 2024",
      },
      {
        value: "41%",
        description:
          "Of workers worldwide say they feel 'a lot of stress' each day — a foundational driver of burnout and disengagement.",
        source: "Gallup, State of the Global Workplace 2024",
      },
      {
        value: "18–20%",
        description:
          "Lower productivity recorded in teams with high burnout rates, alongside markedly reduced discretionary effort and innovation.",
        source: "Multiple sources, 2024",
      },
      {
        value: "63%",
        description:
          "More likely to take a sick day if an employee is experiencing burnout. They are also 23% more likely to visit an emergency room.",
        source: "Gallup research synthesis",
      },
      {
        value: "$1.5T",
        description:
          "The estimated annual cost of presenteeism to the US economy alone. Proportionally, the cost to Australian productivity runs into the tens of billions.",
        source: "Wellhub / Multiple sources, 2024",
      },
      {
        value: "42%",
        description:
          "Of employee turnover is preventable — meaning nearly half of all departures could be avoided with better management visibility.",
        source: "Gallup, 2025",
      },
    ],
    contextStats: [
      {
        value: "100–150%",
        description:
          "Of annual salary: the average cost to replace a departing employee when recruitment, onboarding, and lost knowledge are fully accounted for.",
        source: "Scalesuite.com.au / Foremind.com.au, 2024",
      },
      {
        value: "3–4×",
        description:
          "Total replacement cost as a salary multiple when cultural disruption, team morale decline, and time-to-productivity are included.",
        source: "Gallup / HR industry research",
      },
      {
        value: "$5M+",
        description:
          "Estimated annual cost to a 1,000-person organisation from combined absenteeism, turnover, and lost productivity linked to disengagement.",
        source: "Industry research synthesis, 2024",
      },
    ],
    mentalHealthStats: [
      {
        value: "17,600",
        description:
          "Psychological injury compensation claims in Australia in 2023–24 — representing 12% of all serious claims but 38% of total claim costs.",
        source: "Safe Work Australia, 2024",
      },
      {
        value: "$288,542",
        description:
          "Average cost of a psychological injury claim in 2024–25, up from $146,000 in 2019–20 — a near-doubling in five years.",
        source: "Safe Work Australia / InCheq, 2025",
      },
      {
        value: "40%",
        description:
          "Of workers with psychological injuries remain separated from their workplace after one year, vs. physical injury claimants who return within 13 weeks.",
        source: "Safe Work Australia",
      },
    ],
  },
  {
    id: "performance",
    pillarNum: "02",
    title: "Productivity & Performance",
    roiValue: "19×",
    roiLabel: "Return on Investment",
    color: "from-emerald-600 to-teal-500",
    bgLight: "bg-emerald-50 dark:bg-emerald-950/30",
    borderColor: "border-emerald-500",
    textColor: "text-emerald-600 dark:text-emerald-400",
    badgeColor: "bg-emerald-600",
    statColor: "text-emerald-600 dark:text-emerald-400",
    icon: TrendingUp,
    description:
      "Better performance management is not about pressure — it is about precision. When organisations have a clear, real-time view of productivity alongside wellbeing signals, they can motivate, sustain, and deploy their people where the greatest value is created.",
    insight:
      "For law, accounting, consulting, and engineering firms where time is tracked to six-minute increments, Everperform's integration of productivity data, leave, availability, and wellbeing signals creates an unmatched view of sustainable productive capacity — enabling smarter allocation and protecting revenue without burning out the people who generate it.",
    insightSource: "Professional Services Research",
    stats: [
      {
        value: "23%",
        description:
          "Higher profitability reported by organisations implementing data-driven performance strategies, compared to those that do not.",
        source: "Industry research synthesis, 2024",
      },
      {
        value: "Only 45%",
        description:
          "Of organisations use consistent performance tools across their business — the majority can't benchmark, compare, or act equitably.",
        source: "HBR Analytic Services / Quantum Workplace, 2024",
      },
      {
        value: "40%",
        description:
          "Of managers say they do not have access to the data they need to understand what motivates and engages their employees.",
        source: "HBR Analytic Services, 2024",
      },
      {
        value: "68.9%",
        description:
          "Average billable utilisation rate in professional services firms in 2024, down from 73.2% in 2021. Each percentage point lost represents significant revenue foregone.",
        source: "Deltek Professional Services Benchmarks, 2025",
      },
      {
        value: "73.4%",
        description:
          "On-time project delivery rate in 2024, down from 80.2% in 2021 — directly linked to poor visibility over resource capacity.",
        source: "SPI Benchmark Report, 2025",
      },
      {
        value: "13×",
        description:
          "ROI demonstrated by workforce management software solutions, saving organisations over $14 million across a three-year period at scale.",
        source: "Legion.co Workforce Management ROI Research, 2024",
      },
    ],
  },
  {
    id: "compliance",
    pillarNum: "03",
    title: "Compliance & Regulatory",
    roiValue: "Risk Mitigated",
    roiLabel: "Proactive Duty of Care",
    color: "from-amber-500 to-orange-500",
    bgLight: "bg-amber-50 dark:bg-amber-950/30",
    borderColor: "border-amber-500",
    textColor: "text-amber-600 dark:text-amber-400",
    badgeColor: "bg-amber-600",
    statColor: "text-amber-600 dark:text-amber-400",
    icon: Shield,
    description:
      "The regulatory landscape for Australian employers has never been more demanding. Penalties for non-compliance have escalated sharply, criminal liability now applies, and the volume of claims is at a ten-year high.",
    insight:
      "Everperform's continuous monitoring of wellbeing signals — combined with structured records of management check-ins, support interventions, and workload adjustments — creates the documented evidence of proactive duty of care that regulators, insurers, and legal counsel need to see. Prevention is always cheaper than consequence.",
    insightSource: "Safe Work Australia / Fair Work Ombudsman",
    stats: [
      {
        value: "$469,500",
        description:
          "Maximum civil penalty for underpayments and sham contracting, following a five-fold increase from 27 February 2024.",
        source: "Fair Work Ombudsman / Madison Marcus, 2024",
      },
      {
        value: "$7.825M",
        description:
          "Maximum fine for intentional underpayment of wages, effective 1 January 2025. Intentional wage theft is now a criminal offence.",
        source: "Fair Work Ombudsman, 2025",
      },
      {
        value: "+27%",
        description:
          "Increase in total employee claims against employers in the 2024 financial year — the highest since 2010.",
        source: "Fair Work Ombudsman enforcement data, 2024",
      },
      {
        value: "17,600",
        description:
          "Psychological injury claims lodged in Australia in 2023–24 — representing 12% of all claims but 38% of total costs.",
        source: "Safe Work Australia, 2024",
      },
      {
        value: "5× more",
        description:
          "Mental health claims cost up to five times more than equivalent physical injury claims — and result in significantly longer absences.",
        source: "Scratchie.com.au / Safe Work Australia",
      },
      {
        value: "All States",
        description:
          "Updated psychosocial hazard WHS regulations now require all Australian employers to proactively identify and control risks.",
        source: "Safe Work Australia / Lexology, 2024",
      },
    ],
  },
  {
    id: "reputation",
    pillarNum: "04",
    title: "Reputation Protection",
    roiValue: "Incalculable",
    roiLabel: "Protect What Can't Be Recovered",
    color: "from-blue-600 to-indigo-600",
    bgLight: "bg-blue-50 dark:bg-blue-950/30",
    borderColor: "border-blue-500",
    textColor: "text-blue-600 dark:text-blue-400",
    badgeColor: "bg-blue-600",
    statColor: "text-blue-600 dark:text-blue-400",
    icon: Award,
    description:
      "Reputation determines which contracts an organisation wins, which investors back it, which talent chooses to join it, and which regulators treat it favourably. Everperform helps organisations protect, demonstrate, and strengthen their reputation as responsible, well-managed employers.",
    insight:
      "Everperform provides the structured, auditable evidence of proactive people leadership — wellbeing monitoring, performance engagement, psychosocial risk management, leadership accountability — that procurement assessors, investors, and strategic partners now look for as standard. This is not just risk avoidance. It is a competitive differentiator.",
    insightSource: "WTW / ESG Research, 2023–2025",
    stats: [
      {
        value: "55%",
        description:
          "Of companies now rank reputation as a top-five risk. 26% consider it a top-three risk — ahead of many traditional business risks.",
        source: "WTW, Counting the True Cost of Reputation Risk, 2023",
      },
      {
        value: "95%",
        description:
          "Of companies have allocated specific budget to managing reputational damage — reflecting how mainstream this risk has become.",
        source: "WTW, 2023",
      },
      {
        value: "Higher CoE",
        description:
          "Research demonstrates a direct positive relationship between reputational risk from employee/governance misconduct and the cost of equity capital.",
        source: "ScienceDirect / British Journal of Management, 2023–24",
      },
      {
        value: "$7.5M+",
        description:
          "Government construction contracts now require demonstrable ESG compliance, including people governance (from July 2024). ICT and professional services from July 2025.",
        source: "Dept of Finance, Sustainable Procurement Policy",
      },
      {
        value: "Jan 2025",
        description:
          "Mandatory climate-related and sustainability reporting for large Australian companies commenced, with supply chain expectations flowing to smaller organisations.",
        source: "Guthrie Legal / K&L Gates, 2024",
      },
      {
        value: "Defence & Gov",
        description:
          "Security clearances, government panel approvals, and large commercial tenders increasingly assess leadership conduct, workplace culture, and people governance.",
        source: "Felix.net / Clayton Utz, 2025",
      },
    ],
  },
];

const landscapeStats = [
  {
    value: "21%",
    label: "Global employee engagement rate in 2024 — down year-on-year",
    source: "Gallup, 2024",
    icon: Users,
  },
  {
    value: "$1B+",
    label:
      "Mental injury claims in Australia crossed $1 billion in 2024–25 — five years ahead of projections",
    source: "Safe Work Australia / InCheq",
    icon: AlertTriangle,
  },
  {
    value: "51%",
    label:
      "Of US employees are actively watching for or seeking a new job — the highest since 2015",
    source: "Gallup, 2025",
    icon: UserMinus,
  },
  {
    value: "+27%",
    label:
      "Rise in total employee claims against Australian employers in 2024 — the highest since 2010",
    source: "Fair Work Ombudsman",
    icon: FileWarning,
  },
];

const connections = [
  {
    title: "Wellbeing drives Performance",
    description:
      "Employees who are psychologically safe and engaged consistently outperform those who aren't. Addressing wellbeing first protects productive capacity at the source.",
    icon: Heart,
  },
  {
    title: "Performance data flags People Risk",
    description:
      "Sustained decline in output — especially when combined with attendance and workload signals — is often the earliest detectable sign of a psychosocial hazard emerging.",
    icon: BarChart3,
  },
  {
    title: "Safety compliance protects Reputation",
    description:
      "Organisations that proactively manage psychosocial risk and document their interventions are more resilient to adverse events — and more trusted by clients, partners, and regulators.",
    icon: Shield,
  },
];

const researchSources = [
  {
    name: "Gallup",
    role: "State of the Global Workplace — the definitive annual benchmark on engagement, burnout, and performance",
  },
  {
    name: "Safe Work Australia",
    role: "Official data on psychological injury claims, WHS obligations, and psychosocial hazard regulation",
  },
  {
    name: "Harvard Business Review",
    role: "HBR Analytic Services research on performance management ROI, data gaps, and engagement outcomes",
  },
  {
    name: "Gartner",
    role: "HR technology research, workforce analytics market sizing, and people platform business value",
  },
  {
    name: "Deltek / SPI Research",
    role: "Annual benchmarks on utilisation, productivity, and delivery performance in professional services",
  },
  {
    name: "WTW",
    role: "Quantification of reputational risk, ESG risk management, and the financial cost of governance failures",
  },
  {
    name: "K&L Gates / Guthrie Legal",
    role: "Australian ESG regulatory developments and evolving psychosocial compliance requirements",
  },
  {
    name: "Dept of Finance (AU)",
    role: "Federal sustainable procurement policy, contract requirements, and government supplier standards",
  },
];

function StatCard({
  stat,
  index,
  accentColor,
  statColor,
}: {
  stat: { value: string; description: string; source: string };
  index: number;
  accentColor: string;
  statColor: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="group"
      data-testid={`stat-card-${index}`}
    >
      <Card className="relative overflow-hidden h-full p-6 hover-elevate transition-all duration-300 border-border/50 hover:border-border">
        <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${accentColor} opacity-70 group-hover:opacity-100 transition-opacity`} />
        <div className={`text-3xl md:text-4xl font-black mb-3 tracking-tight ${statColor}`}>
          {stat.value}
        </div>
        <p className="text-sm text-foreground/90 leading-relaxed mb-3">
          {stat.description}
        </p>
        <p className="text-xs text-muted-foreground/70 italic">
          {stat.source}
        </p>
      </Card>
    </motion.div>
  );
}

function PillarSection({
  pillar,
  index,
  isExpanded,
  onToggle,
}: {
  pillar: (typeof pillars)[0];
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const Icon = pillar.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      id={`pillar-${pillar.id}`}
      data-testid={`pillar-section-${pillar.id}`}
    >
      <Card className="overflow-hidden border-border/50 hover:border-border/80 transition-colors">
        <div
          className={`relative bg-gradient-to-r ${pillar.color} p-5 sm:p-8 md:p-10 cursor-pointer`}
          onClick={onToggle}
          data-testid={`pillar-header-${pillar.id}`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_70%)]" />
          <div className="relative z-10">
            <div className="flex items-start gap-4 sm:gap-5 mb-4 sm:mb-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-bold uppercase tracking-[3px] text-white/60 block mb-1.5">
                  Dimension {pillar.pillarNum}
                </span>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-white/70 text-sm sm:text-base max-w-xl leading-relaxed hidden md:block">
                  {pillar.description}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 sm:absolute sm:top-0 sm:right-0">
              <div className="bg-black/20 backdrop-blur-sm rounded-xl px-4 py-3 sm:px-5 sm:py-4 text-center">
                <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white block leading-tight">
                  {pillar.roiValue}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">
                  {pillar.roiLabel}
                </span>
              </div>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                {isExpanded ? (
                  <ChevronUp className="h-6 w-6 md:h-7 md:w-7 text-white" />
                ) : (
                  <ChevronDown className="h-6 w-6 md:h-7 md:w-7 text-white" />
                )}
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <div className="p-6 sm:p-8 md:p-10 space-y-8">
                <p className="text-base text-muted-foreground leading-relaxed md:hidden">
                  {pillar.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pillar.stats.map((stat, i) => (
                    <StatCard
                      key={i}
                      stat={stat}
                      index={i}
                      accentColor={pillar.color}
                      statColor={pillar.statColor}
                    />
                  ))}
                </div>

                {pillar.id === "engagement" && pillar.contextStats && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      The True Cost of Turnover
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {pillar.contextStats.map((stat, i) => (
                        <StatCard
                          key={i}
                          stat={stat}
                          index={i}
                          accentColor={pillar.color}
                          statColor={pillar.statColor}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {pillar.id === "engagement" && pillar.mentalHealthStats && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      Australian Mental Health at Work
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {pillar.mentalHealthStats.map((stat, i) => (
                        <StatCard
                          key={i}
                          stat={stat}
                          index={i}
                          accentColor={pillar.color}
                          statColor={pillar.statColor}
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div
                  className={`${pillar.bgLight} rounded-xl p-6 border-l-4 ${pillar.borderColor}`}
                >
                  <p className="text-sm italic leading-relaxed text-foreground/80">
                    <strong>Key insight:</strong> {pillar.insight}{" "}
                    <span className="text-muted-foreground text-xs">
                      ({pillar.insightSource})
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}

export default function ROIPage() {

  const [expandedPillars, setExpandedPillars] = useState<Set<string>>(
    new Set(["engagement"])
  );

  const togglePillar = (id: string) => {
    setExpandedPillars((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => {
    setExpandedPillars(new Set(pillars.map((p) => p.id)));
  };

  const collapseAll = () => {
    setExpandedPillars(new Set());
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      <main className="flex-1">
        <section className="relative overflow-hidden py-20 md:py-28" style={{ background: "linear-gradient(135deg, hsl(243 40% 12%) 0%, hsl(220 30% 8%) 50%, hsl(187 30% 10%) 100%)" }}>
          <div className="absolute inset-0">
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px]" style={{ background: "radial-gradient(circle, rgba(56,49,250,0.15) 0%, rgba(56,49,250,0) 70%)" }} />
            <div className="absolute bottom-[-20%] left-[-5%] w-[500px] h-[500px]" style={{ background: "radial-gradient(circle, rgba(62,168,174,0.1) 0%, rgba(62,168,174,0) 70%)" }} />
            <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px]" style={{ background: "radial-gradient(circle, rgba(108,71,255,0.08) 0%, rgba(108,71,255,0) 70%)" }} />
            <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center max-w-4xl mx-auto"
            >
              <Badge
                variant="secondary"
                className="mb-6 glass-button text-white/90 border-white/15"
                data-testid="badge-roi-hero"
              >
                <Sparkles className="h-3 w-3 mr-1" />
                Evidence-Based People Performance
              </Badge>
              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight"
                data-testid="heading-roi-hero"
              >
                Sustainable Performance.{" "}
                <span className="gradient-text">
                  Real, Measurable Returns.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed mb-10">
                Everperform&apos;s framework is built around four interconnected
                dimensions, each grounded in independent research from the world&apos;s
                leading authorities on work, performance, and human potential.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-3xl mx-auto">
                {pillars.map((pillar, i) => (
                  <motion.a
                    key={pillar.id}
                    href={`#pillar-${pillar.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    className="group"
                    data-testid={`pillar-nav-${pillar.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(`pillar-${pillar.id}`)?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <div className={`bg-gradient-to-br ${pillar.color} rounded-xl p-4 text-center hover:scale-[1.03] transition-all duration-300 h-full flex flex-col justify-between backdrop-blur-sm border border-white/10`}>
                      <div>
                        <div className="text-[10px] uppercase tracking-[2px] text-white/60 font-bold mb-1">
                          Dimension {pillar.pillarNum}
                        </div>
                        <div className="text-xl md:text-2xl font-black text-white mb-1">
                          {pillar.roiValue}
                        </div>
                      </div>
                      <div className="text-[11px] text-white/80 font-medium leading-tight mt-auto">
                        {pillar.title}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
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
              <Badge variant="outline" className="mb-4" data-testid="badge-landscape">
                <AlertTriangle className="h-3 w-3 mr-1" />
                The Australian Workplace Landscape
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight" data-testid="heading-landscape">
                Why This Matters{" "}
                <span className="gradient-text">Now</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                The stakes for Australian organisations have rarely been higher.
                Understanding the current environment is the first step to
                protecting your people and your organisation.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {landscapeStats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    data-testid={`landscape-stat-${i}`}
                  >
                    <Card className="p-5 h-full hover-elevate transition-all duration-300 border-border/50">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                        </div>
                        <span className="text-2xl font-black text-foreground tracking-tight">
                          {stat.value}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {stat.label}
                      </p>
                      <p className="text-[10px] text-muted-foreground/70 mt-2 italic">
                        {stat.source}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center text-sm text-muted-foreground mt-8 max-w-2xl mx-auto"
            >
              Against this backdrop, Everperform provides organisations with the
              early-warning intelligence, performance insight, and compliance
              confidence to stay ahead of these pressures — not react to them.
            </motion.p>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container px-4 md:px-6">
            <div className="flex items-center justify-between mb-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight" data-testid="heading-pillars">
                  Four Dimensions of{" "}
                  <span className="gradient-text">Measurable ROI</span>
                </h2>
                <p className="text-muted-foreground mt-2 text-sm">
                  Click each dimension to explore the research and evidence
                </p>
              </motion.div>
              <div className="hidden md:flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={expandAll}
                  className="hover-elevate"
                  data-testid="button-expand-all"
                >
                  Expand All
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={collapseAll}
                  className="hover-elevate"
                  data-testid="button-collapse-all"
                >
                  Collapse All
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {pillars.map((pillar, i) => (
                <PillarSection
                  key={pillar.id}
                  pillar={pillar}
                  index={i}
                  isExpanded={expandedPillars.has(pillar.id)}
                  onToggle={() => togglePillar(pillar.id)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-14 md:py-20 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(243 40% 12%) 0%, hsl(220 30% 8%) 50%, hsl(187 30% 10%) 100%)" }}>
          <div className="absolute inset-0">
            <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px]" style={{ background: "radial-gradient(circle, rgba(56,49,250,0.1) 0%, rgba(56,49,250,0) 70%)" }} />
            <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px]" style={{ background: "radial-gradient(circle, rgba(62,168,174,0.08) 0%, rgba(62,168,174,0) 70%)" }} />
          </div>
          <div className="container px-4 md:px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight" data-testid="heading-connections">
                How the Dimensions{" "}
                <span className="gradient-text">
                  Reinforce Each Other
                </span>
              </h2>
              <p className="text-white/60 max-w-xl mx-auto text-sm">
                The four dimensions of organisational performance are not
                independent — they compound and amplify each other.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {connections.map((conn, i) => {
                const ConnIcon = conn.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.15 }}
                    viewport={{ once: true }}
                    data-testid={`connection-card-${i}`}
                  >
                    <div className="rounded-xl p-6 h-full border border-white/10 bg-white/[0.06] backdrop-blur-md">
                      <div className="w-10 h-10 rounded-lg bg-[#3EA8AE]/15 flex items-center justify-center mb-4">
                        <ConnIcon className="h-5 w-5 text-[#3EA8AE]" />
                      </div>
                      <h3 className="text-white font-bold text-sm mb-2">
                        {conn.title}
                      </h3>
                      <p className="text-white/80 text-sm leading-relaxed">
                        {conn.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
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
              <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight" data-testid="heading-sources">
                Research Authorities
              </h2>
              <p className="text-muted-foreground text-sm max-w-xl mx-auto">
                Grounded in independent research from the world&apos;s most respected
                organisations on work, business, and human potential.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
              {researchSources.map((source, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  viewport={{ once: true }}
                  data-testid={`source-card-${i}`}
                >
                  <Card className="p-4 h-full text-center hover-elevate transition-all duration-300 border-border/50">
                    <h4 className="font-bold text-sm mb-1">{source.name}</h4>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      {source.role}
                    </p>
                  </Card>
                </motion.div>
              ))}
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
                        The organisations that lead don&apos;t just work their people
                        harder.{" "}
                        <span className="text-white/80">
                          They understand them better.
                        </span>
                      </h2>
                      <p className="text-white/70 max-w-xl leading-relaxed text-sm">
                        Everperform provides the intelligence, the evidence, and
                        the integrated platform to sustainably optimise
                        performance, protect wellbeing, manage psychosocial risk,
                        and strengthen organisational reputation — all in one
                        place.
                      </p>
                    </div>
                    <div className="flex flex-col gap-3 flex-shrink-0">
                      <Button
                        asChild
                        size="lg"
                        className="bg-white text-[#3831FA] hover:bg-white/90 font-bold"
                      >
                        <Link href="/demo" data-testid="link-roi-demo">
                          Get a Demo
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="border-white/30 text-white hover:bg-white/10"
                      >
                        <Link href="/discover" data-testid="link-roi-discover">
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

        <div className="container px-4 md:px-6 pb-12">
          <p className="text-center text-[11px] text-muted-foreground/70">
            Research sourced from: Gallup (2024–25) · Safe Work Australia
            (2024–25) · Harvard Business Review Analytic Services (2024) ·
            Deltek / SPI Research (2025) · WTW (2023) · K&L Gates / Guthrie
            Legal (2024) · Australian Department of Finance (2024) · InCheq
            (2025) · Wellhub (2024) · Teamout (2025)
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
