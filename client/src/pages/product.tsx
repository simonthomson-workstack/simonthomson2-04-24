import { useState, useEffect, useRef, useCallback } from "react";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Map,
  HeartPulse,
  LineChart,
  Inbox,
  BarChart3,
  ArrowRight,
  Play,
  Clock,
  DollarSign,
  Target,
  Users,
  Building2,
  Brain,
  ChevronRight,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";

const sections = [
  {
    id: "heatmap",
    label: "Heatmap",
    icon: Map,
    layout: "text-left" as const,
    accentColor: "text-emerald-600 dark:text-emerald-400",
    accentBg: "bg-emerald-500/10",
    accentBorder: "border-emerald-500/20",
    dotColor: "bg-emerald-500 dark:bg-emerald-400",
    gradient: "from-emerald-100/60 dark:from-emerald-950/50",
    title: "See your entire organisation at a glance",
    description:
      "The Heatmap gives you an instant, colour-coded view of performance, wellbeing, and compliance across every team and individual. Spot trends before they become problems, identify high performers, and understand where support is needed most.",
    bullets: [
      "Individual and team-level heatmap views",
      "Colour-coded EP Scores across all three pillars",
      "Drill down from organisation to individual level",
      "Real-time data updates as new information flows in",
    ],
    mediaLabel: "Video: Heatmap Demo",
    mediaDescription: "Interactive heatmap showing team performance across departments",
  },
  {
    id: "pulse",
    label: "Pulse",
    icon: HeartPulse,
    layout: "text-right" as const,
    accentColor: "text-violet-600 dark:text-violet-400",
    accentBg: "bg-violet-500/10",
    accentBorder: "border-violet-500/20",
    dotColor: "bg-violet-500 dark:bg-violet-400",
    gradient: "from-violet-100/60 dark:from-violet-950/50",
    title: "Capture the voice of your workforce",
    description:
      "Pulse surveys are short, targeted check-ins that give you a real-time read on how your people are feeling. Select from pre-built pulse templates or create your own, then watch the insights flow into rich, actionable reports.",
    bullets: [
      "Pre-built and custom pulse survey templates",
      "Smart scheduling with adaptive frequency",
      "Rich pulse reports with trend analysis",
      "Anonymous and attributed response options",
    ],
    mediaLabel: "Video: Pulse Survey Experience",
    mediaDescription: "Pulse selection interface and resulting report dashboard",
  },
  {
    id: "insights",
    label: "Insights",
    icon: LineChart,
    layout: "text-left" as const,
    accentColor: "text-sky-600 dark:text-sky-400",
    accentBg: "bg-sky-500/10",
    accentBorder: "border-sky-500/20",
    dotColor: "bg-sky-500 dark:bg-sky-400",
    gradient: "from-sky-100/60 dark:from-sky-950/50",
    title: "Discover what the data is really telling you",
    description:
      "Scroll through intelligent reports that surface the insights that matter. Our AI analyses patterns across performance, wellbeing, and compliance data to deliver recommendations you can act on immediately.",
    bullets: [
      "AI-generated insight summaries",
      "Cross-pillar correlation discovery",
      "Trend forecasting and early warnings",
      "Exportable reports for stakeholders",
    ],
    mediaLabel: "Image: Insights Dashboard",
    mediaDescription: "Scrollable insights feed with AI-powered recommendations",
  },
  {
    id: "inbox",
    label: "Inbox",
    icon: Inbox,
    layout: "text-right" as const,
    accentColor: "text-amber-600 dark:text-amber-400",
    accentBg: "bg-amber-500/10",
    accentBorder: "border-amber-500/20",
    dotColor: "bg-amber-500 dark:bg-amber-400",
    gradient: "from-amber-100/60 dark:from-amber-950/50",
    title: "Your command centre for action",
    description:
      "The Inbox brings together everything that needs your attention. Review action items, add issues, track follow-ups, and let the AI guide you through prioritised next steps. Nothing falls through the cracks.",
    bullets: [
      "Prioritised action items and tasks",
      "Issue tracking and escalation workflows",
      "AI-guided recommendations for next steps",
      "Team collaboration and assignment tools",
    ],
    mediaLabel: "Video: Inbox & Actions Demo",
    mediaDescription: "Action items feed with AI guide and issue management",
  },
  {
    id: "performance",
    label: "Performance",
    icon: BarChart3,
    layout: "full" as const,
    accentColor: "text-blue-600 dark:text-blue-400",
    accentBg: "bg-blue-500/10",
    accentBorder: "border-blue-500/20",
    dotColor: "bg-blue-500 dark:bg-blue-400",
    gradient: "from-blue-100/60 dark:from-blue-950/50",
    title: "Where subjective meets objective",
    description:
      "This is where Everperform truly differentiates. Combine how your people feel (pulse data) with hard facts (time, billing, targets, and employee data) to build the complete picture of workforce performance.",
    bullets: [],
    mediaLabel: "",
    mediaDescription: "",
  },
];

const performanceDataSources = [
  {
    icon: Clock,
    title: "Time Data",
    items: ["Productive time", "Downtime", "Focus hours", "Meeting load"],
    color: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    dotBg: "bg-cyan-500 dark:bg-cyan-400",
  },
  {
    icon: DollarSign,
    title: "Billing Data",
    items: ["Revenue-earning hours", "Internal cost centre", "Client allocation", "Utilisation rate"],
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    dotBg: "bg-emerald-500 dark:bg-emerald-400",
  },
  {
    icon: Target,
    title: "Targets Data",
    items: ["Expected output metrics", "e.g. 1,300/1,700 hrs/yr", "Goal completion rate", "Quota attainment"],
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    dotBg: "bg-amber-500 dark:bg-amber-400",
  },
  {
    icon: Users,
    title: "Employee Data",
    items: ["Availability & FTE", "Sick leave & holidays", "Hours worked", "Overtime tracking"],
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    dotBg: "bg-violet-500 dark:bg-violet-400",
  },
];

const orgMetrics = [
  { left: "Billed Hours", right: "EP Score", trend: "+12%" },
  { left: "% Target Achieved", right: "Wellbeing Index", trend: "+8%" },
  { left: "Overtime Hours", right: "Burnout Risk", trend: "-23%" },
  { left: "Utilisation Rate", right: "Engagement Score", trend: "+15%" },
  { left: "Sick Leave Days", right: "Compliance Score", trend: "+5%" },
];

export default function Product() {
  usePageMeta({
    title: "Product Tour | Everperform - Workforce Intelligence Platform",
    description:
      "Explore the Everperform platform: Heatmap, Pulse surveys, AI Insights, Inbox actions, and Performance intelligence that combines subjective and objective data.",
  });

  const [activeSection, setActiveSection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const setSectionRef = useCallback((el: HTMLDivElement | null, index: number) => {
    sectionRefs.current[index] = el;
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setActiveSection(index);
            }
          }
        });
      },
      { threshold: 0.6 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (index: number) => {
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navigation />

      {/* Sticky Progress Bar */}
      <div className="fixed top-16 left-0 right-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-white/[0.06]" data-testid="product-progress-bar">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-1 md:gap-2 py-2.5 overflow-x-auto scrollbar-hide">
            {sections.map((section, index) => {
              const isActive = activeSection === index;
              const isPast = activeSection > index;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(index)}
                  className="flex items-center gap-1.5 md:gap-2 flex-shrink-0 group"
                  data-testid={`progress-step-${section.id}`}
                >
                  <div
                    className={`flex items-center gap-1.5 px-2.5 md:px-3.5 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? `${section.accentBg} ${section.accentColor} ${section.accentBorder} border`
                        : isPast
                          ? "text-slate-500 dark:text-white/60 bg-slate-100 dark:bg-white/[0.04]"
                          : "text-slate-300 dark:text-white/30 bg-transparent"
                    }`}
                  >
                    <section.icon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{section.label}</span>
                  </div>
                  {index < sections.length - 1 && (
                    <ChevronRight className={`h-3 w-3 flex-shrink-0 ${isPast ? "text-slate-300 dark:text-white/30" : "text-slate-200 dark:text-white/10"}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll Container */}
      <div ref={containerRef} className="pt-[7rem]" data-testid="product-scroll-container">
        {sections.map((section, index) => (
          <div
            key={section.id}
            ref={(el) => setSectionRef(el, index)}
            className="min-h-screen flex items-center relative scroll-mt-[7rem]"
            data-testid={`section-${section.id}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${section.gradient} via-transparent to-transparent opacity-40`} />

            <div className="relative w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-0">
              {section.layout === "full" ? (
                <PerformanceSection section={section} />
              ) : (
                <StandardSection section={section} index={index} />
              )}
            </div>
          </div>
        ))}

        {/* Final CTA */}
        <div className="min-h-[50vh] flex items-center justify-center relative">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-100 dark:from-slate-950 via-slate-50/50 dark:via-slate-900/50 to-transparent" />
          <div className="relative text-center px-4 max-w-2xl mx-auto">
            <Badge variant="secondary" className="mb-4 bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white border-slate-200 dark:border-white/20" data-testid="badge-product-cta">
              Ready to see it live?
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4" data-testid="text-product-cta-title">
              Experience the full platform
            </h2>
            <p className="text-base md:text-lg text-slate-500 dark:text-white/50 mb-8">
              Book a personalised demo and see how Everperform can transform your workforce intelligence.
            </p>
            <Link href="/demo">
              <Button size="lg" className="gap-2" data-testid="button-product-book-demo">
                Book a Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function StandardSection({
  section,
  index,
}: {
  section: (typeof sections)[0];
  index: number;
}) {
  const isTextLeft = section.layout === "text-left";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
      {/* Text Side */}
      <motion.div
        initial={{ opacity: 0, x: isTextLeft ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className={isTextLeft ? "lg:order-1" : "lg:order-2"}
      >
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${section.accentBg} ${section.accentBorder} border mb-5`}>
          <section.icon className={`h-3.5 w-3.5 ${section.accentColor}`} />
          <span className={`text-xs font-medium ${section.accentColor}`}>{section.label}</span>
        </div>

        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 md:mb-6 leading-[1.1]" data-testid={`text-title-${section.id}`}>
          {section.title}
        </h2>

        <p className="text-sm md:text-base lg:text-lg text-slate-500 dark:text-white/55 mb-6 md:mb-8 leading-relaxed max-w-xl">
          {section.description}
        </p>

        <ul className="space-y-3 mb-6 md:mb-8">
          {section.bullets.map((bullet, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 * i }}
              className="flex items-start gap-3"
            >
              <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${section.dotColor} flex-shrink-0`} />
              <span className="text-sm text-slate-600 dark:text-white/70">{bullet}</span>
            </motion.li>
          ))}
        </ul>

        <Link href="/demo">
          <Button variant="outline" className="gap-2 backdrop-blur-md bg-slate-50/60 dark:bg-white/[0.06]" data-testid={`button-demo-${section.id}`}>
            See {section.label} in action
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </motion.div>

      {/* Media Side */}
      <motion.div
        initial={{ opacity: 0, x: isTextLeft ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className={isTextLeft ? "lg:order-2" : "lg:order-1"}
      >
        <div className={`relative aspect-[4/3] rounded-xl border ${section.accentBorder} bg-slate-50 dark:bg-white/[0.03] backdrop-blur-sm overflow-hidden`}>
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-8 text-center">
            <div className={`p-4 rounded-xl ${section.accentBg} mb-4`}>
              <Play className={`h-8 w-8 ${section.accentColor}`} />
            </div>
            <p className={`text-sm font-semibold ${section.accentColor} mb-1`} data-testid={`text-media-label-${section.id}`}>
              {section.mediaLabel}
            </p>
            <p className="text-xs text-slate-400 dark:text-white/40 max-w-xs">
              {section.mediaDescription}
            </p>
          </div>
          <div className={`absolute inset-0 bg-gradient-to-br ${section.gradient} via-transparent to-transparent opacity-20 pointer-events-none`} />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent" />
        </div>
      </motion.div>
    </div>
  );
}

function PerformanceSection({ section }: { section: (typeof sections)[4] }) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 md:mb-14"
      >
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${section.accentBg} ${section.accentBorder} border mb-5`}>
          <section.icon className={`h-3.5 w-3.5 ${section.accentColor}`} />
          <span className={`text-xs font-medium ${section.accentColor}`}>{section.label}</span>
        </div>

        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 md:mb-6 leading-[1.1]" data-testid="text-title-performance">
          {section.title}
        </h2>
        <p className="text-sm md:text-base lg:text-lg text-slate-500 dark:text-white/55 max-w-2xl mx-auto leading-relaxed">
          {section.description}
        </p>
      </motion.div>

      {/* Data Source Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-12">
        {performanceDataSources.map((source, i) => (
          <motion.div
            key={source.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 * i }}
          >
            <div className={`p-4 md:p-5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border ${source.border}`} data-testid={`card-data-${source.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <div className="flex items-center gap-2.5 mb-3">
                <div className={`p-2 rounded-lg ${source.bg}`}>
                  <source.icon className={`h-4 w-4 ${source.color}`} />
                </div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{source.title}</h4>
              </div>
              <ul className="space-y-1.5">
                {source.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-slate-500 dark:text-white/50">
                    <div className={`w-1 h-1 rounded-full ${source.dotBg} flex-shrink-0`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Centre Convergence */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex items-center justify-center gap-3 mb-8 md:mb-12"
      >
        <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-slate-200 dark:to-white/20" />
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10">
          <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span className="text-xs font-medium text-slate-600 dark:text-white/70">Combined into</span>
        </div>
        <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-slate-200 dark:to-white/20" />
      </motion.div>

      {/* Organisation Metrics Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-blue-500/20 overflow-hidden max-w-3xl mx-auto" data-testid="card-org-metrics">
          <div className="px-4 md:px-6 py-3 md:py-4 border-b border-slate-200 dark:border-white/[0.06] flex items-center gap-3 flex-wrap">
            <Building2 className="h-4 w-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Organisation Metrics Table</h4>
            <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20 text-[10px]">
              Custom Combinations
            </Badge>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-white/[0.04]">
            <div className="grid grid-cols-3 px-4 md:px-6 py-2.5 text-[10px] md:text-xs text-slate-400 dark:text-white/40 uppercase tracking-wider font-medium">
              <span>Objective Metric</span>
              <span className="text-center">vs</span>
              <span className="text-right">Subjective Metric</span>
            </div>
            {orgMetrics.map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.05 * i }}
                className="grid grid-cols-3 items-center px-4 md:px-6 py-3 md:py-3.5"
              >
                <span className="text-xs md:text-sm text-slate-600 dark:text-white/70">{metric.left}</span>
                <div className="flex items-center justify-center">
                  <Brain className="h-3 w-3 text-blue-400/50" />
                </div>
                <div className="flex items-center justify-end gap-2 flex-wrap">
                  <span className="text-xs md:text-sm text-slate-600 dark:text-white/70">{metric.right}</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">{metric.trend}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
