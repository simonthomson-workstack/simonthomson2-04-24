"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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
  ChevronLeft,
  Layers,
  ClipboardCheck,
  Maximize2,
  X,
  LayoutDashboard,
  Smartphone,
  Wifi,
  Shield,
  RefreshCw,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import posthog from 'posthog-js';
import { DashboardHeroGraphic } from "@/components/dashboard-hero-graphic";
const videoTopLeft = "/assets/video_top_left_1770560098663.mp4";
const videoTopRight = "/assets/video_top_right_1770560098663.mp4";
const videoBottomLeft = "/assets/video_bottom_left_1770560098662.mp4";
const videoBottomRight = "/assets/video_bottom_right_1770560098663.mp4";
const demoHeatmap = "/assets/Product_-_Heatmap_1770754917662.mp4";
const demoPulses = "/assets/Product_-_Pulse_1770755298052.mp4";
const demoInsights = "/assets/Product_-_Pulse_-_Insight_1770754917662.mp4";
const demoInbox = "/assets/Product_-_Inbox_1770754917662.mp4";
const demoReview = "/assets/Product_-_Review__1770934901584.mp4";

const sections = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    layout: "dashboard" as const,
    accentColor: "text-primary",
    accentBg: "bg-primary/10",
    accentBorder: "border-primary/20",
    dotColor: "bg-primary",
    gradientLight: "from-violet-100/60 via-pink-50/40 to-transparent",
    gradientDark: "from-primary/15 via-primary/5 to-transparent",
    title: "Your workforce intelligence command centre",
    description:
      "The Everperform dashboard brings together every signal — performance, wellbeing, compliance, and risk — into a single, real-time view. See what matters at a glance and act before small issues become big problems.",
    bullets: [
      "Real-time EP Scores across performance, wellbeing, and compliance",
      "Active risk signals and psychosocial hazard alerts",
      "Pulse participation and engagement tracking",
      "Action progress with done vs overdue visibility",
    ],
    mediaLabel: "",
    mediaDescription: "",
    backgroundVideo: videoTopRight,
    demoVideo: undefined as string | undefined,
    demoPath: "/demo",
  },
  {
    id: "heatmap",
    label: "Heatmap",
    icon: Map,
    layout: "text-left" as const,
    accentColor: "text-accent",
    accentBg: "bg-accent/10",
    accentBorder: "border-accent/20",
    dotColor: "bg-accent",
    gradientLight: "from-accent/20 via-accent/10 to-transparent",
    gradientDark: "from-accent/15 via-accent/5 to-transparent",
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
    backgroundVideo: videoTopLeft,
    demoVideo: demoHeatmap,
    demoPath: "/demo?view=reports/heatmap",
  },
  {
    id: "pulse-experience",
    label: "Pulse",
    icon: Smartphone,
    layout: "pulse-walkthrough" as const,
    accentColor: "text-primary",
    accentBg: "bg-primary/10",
    accentBorder: "border-primary/20",
    dotColor: "bg-primary",
    gradientLight: "from-primary/20 via-primary/10 to-transparent",
    gradientDark: "from-primary/15 via-primary/5 to-transparent",
    title: "Quick, meaningful check-ins from any device",
    description: "Pulse surveys typically take just 1\u20133 minutes depending on the theme. Designed to cover many different topics \u2014 or a mixture.",
    bullets: [],
    mediaLabel: "",
    mediaDescription: "",
    backgroundVideo: "",
    demoVideo: "",
    demoPath: "",
  },
  {
    id: "pulse",
    label: "Pulse Report",
    icon: HeartPulse,
    layout: "text-right" as const,
    accentColor: "text-primary",
    accentBg: "bg-primary/10",
    accentBorder: "border-primary/20",
    dotColor: "bg-primary",
    gradientLight: "from-primary/20 via-primary/10 to-transparent",
    gradientDark: "from-primary/15 via-primary/5 to-transparent",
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
    backgroundVideo: videoTopRight,
    demoVideo: demoPulses,
    demoPath: "/demo?view=reports/pulses",
  },
  {
    id: "insights",
    label: "Insights",
    icon: LineChart,
    layout: "text-left" as const,
    accentColor: "text-accent",
    accentBg: "bg-accent/10",
    accentBorder: "border-accent/20",
    dotColor: "bg-accent",
    gradientLight: "from-accent/20 via-accent/10 to-transparent",
    gradientDark: "from-accent/15 via-accent/5 to-transparent",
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
    backgroundVideo: videoBottomLeft,
    demoVideo: demoInsights,
    demoPath: "/demo?view=reports/pulses",
  },
  {
    id: "inbox",
    label: "Inbox",
    icon: Inbox,
    layout: "text-right" as const,
    accentColor: "text-primary",
    accentBg: "bg-primary/10",
    accentBorder: "border-primary/20",
    dotColor: "bg-primary",
    gradientLight: "from-primary/20 via-primary/10 to-transparent",
    gradientDark: "from-primary/15 via-primary/5 to-transparent",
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
    backgroundVideo: videoBottomRight,
    demoVideo: demoInbox,
    demoPath: "/demo?view=inbox",
  },
  {
    id: "review",
    label: "Review",
    icon: ClipboardCheck,
    layout: "text-left" as const,
    accentColor: "text-accent",
    accentBg: "bg-accent/10",
    accentBorder: "border-accent/20",
    dotColor: "bg-accent",
    gradientLight: "from-accent/20 via-accent/10 to-transparent",
    gradientDark: "from-accent/15 via-accent/5 to-transparent",
    title: "Performance conversations that actually matter",
    description: "Performance reviews needn't start from a blank page. Everperform automatically surfaces the insights that matter most — drawing from pulse data, goal alignment, target performance, and wellbeing trends — so every conversation is grounded in real evidence, not gut feel.",
    bullets: [
      "Trigger reviews for individuals or teams in seconds",
      "AI-generated discussion items built from live performance data",
      "Manager cues across wellbeing, goals, and key metrics",
      "Structured templates that adapt to each person's data",
      "Documented, shared and stored for future access and fully auditable",
    ],
    mediaLabel: "Video: Review Demo",
    mediaDescription: "Review workflow and approval process",
    backgroundVideo: videoTopLeft,
    demoVideo: demoReview,
    demoPath: "/demo?view=review",
  },
  {
    id: "performance",
    label: "Performance",
    icon: BarChart3,
    layout: "full" as const,
    accentColor: "text-primary",
    accentBg: "bg-primary/10",
    accentBorder: "border-primary/20",
    dotColor: "bg-primary",
    gradientLight: "from-primary/15 via-primary/5 to-transparent",
    gradientDark: "from-primary/15 via-primary/5 to-transparent",
    title: "Where subjective meets objective",
    description:
      "This is where Everperform truly differentiates. Combine how your people feel (pulse data) with hard facts (time, billing, targets, and employee data) to build the complete picture of workforce performance.",
    bullets: [],
    mediaLabel: "",
    mediaDescription: "",
    backgroundVideo: undefined as string | undefined,
    demoVideo: undefined as string | undefined,
    demoPath: "/demo",
  },
];

const performanceDataSources = [
  {
    icon: Clock,
    title: "Time Data",
    items: ["Productive time", "Downtime", "Focus hours", "Meeting load"],
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
    dotBg: "bg-accent",
  },
  {
    icon: DollarSign,
    title: "Billing Data",
    items: ["Revenue-earning hours", "Internal cost centre", "Client allocation", "Utilisation rate"],
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
    dotBg: "bg-accent",
  },
  {
    icon: Target,
    title: "Targets Data",
    items: ["Expected output metrics", "e.g. 1,300/1,700 hrs/yr", "Goal completion rate", "Quota attainment"],
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
    dotBg: "bg-primary",
  },
  {
    icon: Users,
    title: "Employee Data",
    items: ["Availability & FTE", "Sick leave & holidays", "Hours worked", "Overtime tracking"],
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
    dotBg: "bg-primary",
  },
];

const orgMetrics = [
  { left: "Billed Hours", right: "EP Score", trend: "+12%", positive: true, icon: Clock },
  { left: "% Target Achieved", right: "Wellbeing Index", trend: "+8%", positive: true, icon: Target },
  { left: "Overtime Hours", right: "Burnout Risk", trend: "-23%", positive: true, icon: Clock },
  { left: "Utilisation Rate", right: "Engagement Score", trend: "+15%", positive: true, icon: BarChart3 },
  { left: "Sick Leave Days", right: "Compliance Score", trend: "+5%", positive: true, icon: Users },
];

export default function Product() {
  const [activeSection, setActiveSection] = useState(0);
  const [expandedVideoSectionId, setExpandedVideoSectionId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const setSectionRef = useCallback((el: HTMLDivElement | null, index: number) => {
    sectionRefs.current[index] = el;
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setActiveSection(index);
              posthog.capture('product_section_viewed', { section: sections[index].id });
            }
          }
        });
      },
      { root: container, threshold: 0.6 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (index: number) => {
    posthog.capture('product_section_clicked', { section: sections[index].id });
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fixed inset-0 bg-background flex flex-col">
      <Navigation />

      {/* Sticky Progress Bar */}
      <div className="fixed top-16 left-0 right-0 z-40 glass-nav border-b border-border" data-testid="product-progress-bar">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-0.5 md:gap-1 py-2 justify-center flex-wrap">
            {sections.map((section, index) => {
              const isActive = activeSection === index;
              const isPast = activeSection > index;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(index)}
                  className="flex items-center gap-0.5 md:gap-1 group"
                  data-testid={`progress-step-${section.id}`}
                >
                  <div
                    className={`flex items-center gap-1 px-2 md:px-2.5 py-1 md:py-1.5 rounded-full text-[11px] md:text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                      isActive
                        ? `${section.accentBg} ${section.accentColor} ${section.accentBorder} border`
                        : isPast
                          ? "text-muted-foreground bg-muted"
                          : "text-muted-foreground/50 bg-transparent"
                    }`}
                  >
                    <section.icon className="h-3 w-3" />
                    <span className="hidden sm:inline">{section.label}</span>
                  </div>
                  {index < sections.length - 1 && (
                    <ChevronRight className={`h-2.5 w-2.5 flex-shrink-0 ${isPast ? "text-muted-foreground/50" : "text-border"}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll Container */}
      <div ref={containerRef} className="mt-[7rem] flex-1 snap-y snap-mandatory overflow-y-auto" data-testid="product-scroll-container">
        {sections.map((section, index) => (
          <div
            key={section.id}
            ref={(el) => setSectionRef(el, index)}
            className={`h-[calc(100vh-7rem)] flex relative snap-start snap-always ${section.layout === "full" ? "items-stretch" : "items-center"}`}
            data-testid={`section-${section.id}`}
          >
            {section.backgroundVideo && (
              <SectionVideo src={section.backgroundVideo} sectionIndex={index} activeSection={activeSection} />
            )}
            <div className={`absolute inset-0 bg-gradient-to-br ${section.gradientLight} opacity-60 dark:hidden`} />
            <div className={`absolute inset-0 bg-gradient-to-br ${section.gradientDark} opacity-40 hidden dark:block`} />

            <div className={`relative w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-12 ${section.layout === "full" ? "h-full overflow-y-auto py-6" : "py-12 md:py-0"}`}>
              {section.layout === "full" ? (
                <PerformanceSection section={section} />
              ) : section.layout === "dashboard" ? (
                <DashboardProductSection section={section} />
              ) : section.layout === "pulse-walkthrough" ? (
                <PulseWalkthroughSection />
              ) : (
                <StandardSection
                  section={section}
                  index={index}
                  onExpandVideo={() => setExpandedVideoSectionId(section.id)}
                />
              )}
            </div>
          </div>
        ))}

        {/* Final CTA */}
        <div className="h-[calc(100vh-7rem)] flex items-center justify-center relative snap-start snap-always">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.12] via-primary/10 to-transparent dark:from-primary/15 dark:via-primary/[0.08] dark:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-muted/60 via-transparent to-transparent" />
          <div className="relative text-center px-4 max-w-2xl mx-auto">
            <Badge variant="secondary" className="mb-4" data-testid="badge-product-cta">
              Ready to see it live?
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-product-cta-title">
              Experience the full platform
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-8">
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

      {/* Fullscreen Video Modal */}
      <ProductVideoModal
        section={expandedVideoSectionId ? sections.find((s) => s.id === expandedVideoSectionId) || null : null}
        onClose={() => setExpandedVideoSectionId(null)}
      />
    </div>
  );
}

function SectionVideo({ src, sectionIndex, activeSection }: { src: string; sectionIndex: number; activeSection: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (activeSection === sectionIndex && !started.current) {
      started.current = true;
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  }, [activeSection, sectionIndex]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover blur-sm opacity-15 dark:opacity-10"
        src={src}
      />
    </div>
  );
}

function DemoVideo({ src, testId }: { src: string; testId: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const show = () => setReady(true);

    const tryPlay = () => {
      video.play().then(() => {}).catch(() => {
        show();
      });
    };

    const onPlaying = () => show();

    const onCanPlay = () => {
      if (video.paused) tryPlay();
    };

    const onError = () => show();

    video.addEventListener("playing", onPlaying);
    video.addEventListener("canplay", onCanPlay);
    video.addEventListener("error", onError);

    if (!video.paused) {
      show();
    } else if (video.readyState >= 3) {
      tryPlay();
    }

    const fallback = setTimeout(show, 6000);

    return () => {
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("error", onError);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-label="Product feature demonstration"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
        src={src}
        data-testid={testId}
      />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center bg-card">
          <div className="w-8 h-8 border-2 border-muted-foreground/30 border-t-muted-foreground/80 rounded-full animate-spin" />
        </div>
      )}
    </>
  );
}

function DashboardMediaContainer({ accentBorder }: { accentBorder: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setScale(rect.width / 1080);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-xl border ${accentBorder} bg-card backdrop-blur-sm overflow-hidden shadow-lg`}
      style={{ aspectRatio: "1080 / 756" }}
      data-testid="dashboard-media-container"
    >
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div style={{ width: 1080, height: 756, transform: `scale(${scale})`, transformOrigin: "center center", flexShrink: 0 }}>
          <DashboardHeroGraphic />
        </div>
      </div>
    </div>
  );
}

function DashboardProductSection({ section }: { section: (typeof sections)[0] }) {
  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center h-full py-8 lg:py-12" data-testid="section-dashboard-content">
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="lg:w-[30%] flex-shrink-0 lg:order-2"
      >
        <div className="space-y-4">
          <Card className="p-5 md:p-6 backdrop-blur-sm bg-card/80">
            <div className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-background/90 backdrop-blur-sm ${section.accentBorder} border-2 mb-4 shadow-sm`}>
              <LayoutDashboard className={`h-4 w-4 ${section.accentColor}`} />
              <span className={`text-sm font-semibold ${section.accentColor}`}>{section.label}</span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 leading-[1.1]" data-testid="text-dashboard-title">
              {section.title}
            </h2>

            <p className="text-sm text-muted-foreground leading-relaxed" data-testid="text-dashboard-description">
              {section.description}
            </p>
          </Card>

          <Card className="p-5 md:p-6 backdrop-blur-sm bg-card/80">
            <ul className="space-y-2.5 mb-5" data-testid="list-dashboard-bullets">
              {section.bullets.map((bullet, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 * i }}
                  className="flex items-start gap-2.5"
                >
                  <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${section.dotColor} flex-shrink-0`} />
                  <span className="text-sm text-foreground/70">{bullet}</span>
                </motion.li>
              ))}
            </ul>

            <Link href="/demo">
              <Button variant="outline" className="gap-2 w-full" data-testid="button-dashboard-demo">
                See Dashboard in action
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Card>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="lg:order-1 flex-1 min-w-0 flex items-center"
      >
        <DashboardMediaContainer accentBorder={section.accentBorder} />
      </motion.div>
    </div>
  );
}

function StandardSection({
  section,
  index,
  onExpandVideo,
}: {
  section: (typeof sections)[0];
  index: number;
  onExpandVideo: () => void;
}) {
  const isTextLeft = section.layout === "text-left";

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center h-full py-8 lg:py-12">
      {/* Text Side — Card */}
      <motion.div
        initial={{ opacity: 0, x: isTextLeft ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className={`lg:w-[30%] flex-shrink-0 ${isTextLeft ? "lg:order-1" : "lg:order-2"}`}
      >
        <div className="space-y-4">
          <Card className="p-5 md:p-6 backdrop-blur-sm bg-card/80">
            <div className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-background/90 backdrop-blur-sm ${section.accentBorder} border-2 mb-4 shadow-sm`}>
              <section.icon className={`h-4 w-4 ${section.accentColor}`} />
              <span className={`text-sm font-semibold ${section.accentColor}`}>{section.label}</span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 leading-[1.1]" data-testid={`text-title-${section.id}`}>
              {section.title}
            </h2>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {section.description}
            </p>
          </Card>

          <Card className="p-5 md:p-6 backdrop-blur-sm bg-card/80">
            <ul className="space-y-2.5 mb-5">
              {section.bullets.map((bullet, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 * i }}
                  className="flex items-start gap-2.5"
                >
                  <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${section.dotColor} flex-shrink-0`} />
                  <span className="text-sm text-foreground/70">{bullet}</span>
                </motion.li>
              ))}
            </ul>

            <Link href={section.demoPath}>
              <Button variant="outline" className="gap-2 w-full" data-testid={`button-demo-${section.id}`}>
                See {section.label} in action
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Card>
        </div>
      </motion.div>

      {/* Media Side */}
      <motion.div
        initial={{ opacity: 0, x: isTextLeft ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className={`${isTextLeft ? "lg:order-2" : "lg:order-1"} flex-1 min-w-0 flex items-center`}
      >
        <div className={`relative w-full rounded-xl border ${section.accentBorder} bg-card backdrop-blur-sm overflow-hidden shadow-lg group`} style={{ aspectRatio: "16 / 10" }}>
          {section.demoVideo ? (
            <>
              <DemoVideo src={section.demoVideo} testId={`video-demo-${section.id}`} />
              <button
                onClick={onExpandVideo}
                className="absolute top-3 right-3 p-2 rounded-lg bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/70 z-10"
                aria-label="View fullscreen"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-8 text-center">
              <div className={`p-4 rounded-xl ${section.accentBg} mb-4`}>
                <Play className={`h-8 w-8 ${section.accentColor}`} />
              </div>
              <p className={`text-sm font-semibold ${section.accentColor} mb-1`} data-testid={`text-media-label-${section.id}`}>
                {section.mediaLabel}
              </p>
              <p className="text-xs text-muted-foreground max-w-xs">
                {section.mediaDescription}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function ProductVideoModal({
  section,
  onClose,
}: {
  section: (typeof sections)[0] | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!section) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [section, onClose]);

  return (
    <AnimatePresence>
      {section && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-6xl mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              {/* Video */}
              <div className="relative" style={{ aspectRatio: "16 / 10" }}>
                {section.demoVideo && (
                  <video
                    src={section.demoVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="w-full h-full object-contain bg-black"
                  />
                )}

                {/* Overlay controls */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${section.accentBg} border ${section.accentBorder} backdrop-blur-sm pointer-events-auto`}>
                    <section.icon className={`h-3.5 w-3.5 ${section.accentColor}`} />
                    <span className={`text-xs font-medium ${section.accentColor}`}>{section.label}</span>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors pointer-events-auto"
                    aria-label="Close"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PerformanceSection({ section }: { section: (typeof sections)[number] }) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 md:mb-14"
      >
        <div className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-background/90 backdrop-blur-sm ${section.accentBorder} border-2 mb-5 shadow-sm`}>
          <section.icon className={`h-4 w-4 ${section.accentColor}`} />
          <span className={`text-sm font-semibold ${section.accentColor}`}>{section.label}</span>
        </div>

        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6 leading-[1.1]" data-testid="text-title-performance">
          {section.title}
        </h2>
        <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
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
            <div className={`p-4 md:p-5 rounded-lg bg-card border ${source.border}`} data-testid={`card-data-${source.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <div className="flex items-center gap-2.5 mb-3">
                <div className={`p-2 rounded-lg ${source.bg}`}>
                  <source.icon className={`h-4 w-4 ${source.color}`} />
                </div>
                <h4 className="text-sm font-semibold text-foreground">{source.title}</h4>
              </div>
              <ul className="space-y-1.5">
                {source.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-muted-foreground">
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
        <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-border" />
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border">
          <Layers className="h-4 w-4 text-primary" />
          <span className="text-xs font-medium text-muted-foreground">Combined into</span>
        </div>
        <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-border" />
      </motion.div>

      {/* Organisation Metrics Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="rounded-xl bg-card border border-primary/20 overflow-hidden max-w-3xl mx-auto" data-testid="card-org-metrics">
          <div className="px-5 md:px-6 py-4 md:py-5 border-b border-border/60 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[hsl(var(--primary)/0.1)]">
                <Building2 className="h-4 w-4 text-[hsl(var(--primary))]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">Organisation Metrics</h4>
                <p className="text-[10px] text-muted-foreground">Objective vs Subjective correlations</p>
              </div>
            </div>
            <Badge variant="secondary" className="text-[10px]">
              Custom Combinations
            </Badge>
          </div>
          <div className="px-5 md:px-6">
            <div className="grid grid-cols-[1fr,auto,1fr,auto] items-center gap-x-3 py-3 text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider font-medium border-b border-border/40">
              <span>Objective</span>
              <span />
              <span className="text-right">Subjective</span>
              <span className="text-right w-12">Impact</span>
            </div>
            {orgMetrics.map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.06 * i }}
                className={`grid grid-cols-[1fr,auto,1fr,auto] items-center gap-x-3 py-3.5 ${i < orgMetrics.length - 1 ? "border-b border-border/30" : ""}`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-md bg-muted">
                    <metric.icon className="h-3 w-3 text-muted-foreground" />
                  </div>
                  <span className="text-xs md:text-sm text-foreground">{metric.left}</span>
                </div>
                <div className="flex items-center justify-center px-2">
                  <div className="p-1 rounded-full bg-[hsl(var(--primary)/0.08)]">
                    <Brain className="h-3 w-3 text-[hsl(var(--primary)/0.6)]" />
                  </div>
                </div>
                <span className="text-xs md:text-sm text-foreground text-right">{metric.right}</span>
                <div className={`text-right w-12 text-xs font-semibold px-1.5 py-0.5 rounded-md ${metric.trend.startsWith("-") ? "text-accent bg-accent/10" : "text-accent bg-accent/10"}`}>
                  {metric.trend}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="px-5 md:px-6 py-3 border-t border-border/40 flex items-center justify-between flex-wrap gap-2">
            <span className="text-[10px] text-muted-foreground">AI-powered correlation analysis</span>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-[10px] text-muted-foreground">Live data</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const pulseScreens = [
  { src: "/assets/pulse-iphone-1.png", caption: "A personalised notification invites you to complete your pulse", step: "Welcome" },
  { src: "/assets/pulse-iphone-2.png", caption: "Rate how you feel with simple emoji-based scales and optional comments", step: "Rate & Reflect" },
  { src: "/assets/pulse-iphone-3.png", caption: "Questions adapt to cover different themes each week", step: "Goal Tracking" },
  { src: "/assets/pulse-iphone-4.png", caption: "Open-ended prompts capture achievements and qualitative insights", step: "Achievements" },
  { src: "/assets/pulse-iphone-5.png", caption: "Relationship and client satisfaction questions build a complete picture", step: "Relationships" },
  { src: "/assets/pulse-iphone-6.png", caption: "Role clarity questions help identify psychosocial risks early", step: "Role Clarity" },
  { src: "/assets/pulse-iphone-7.png", caption: "Feedback and recognition questions strengthen team culture", step: "Feedback" },
  { src: "/assets/pulse-iphone-8.png", caption: "Workload management questions flag burnout risk before it escalates", step: "Workload" },
  { src: "/assets/pulse-iphone-9.png", caption: "Work-life balance insights help managers support their teams better", step: "Balance" },
  { src: "/assets/pulse-iphone-10.png", caption: "Done! Your pulse is submitted \u2014 typically under 3 minutes", step: "Complete" },
];

const pulseThemes = [
  { label: "Psychosocial Safety", icon: Shield },
  { label: "Wellbeing", icon: HeartPulse },
  { label: "Remote & Hybrid Work", icon: Wifi },
  { label: "Team Health", icon: Users },
  { label: "Change Management", icon: RefreshCw },
  { label: "Role Clarity", icon: Target },
];

function PulseWalkthroughSection() {
  const [activeScreen, setActiveScreen] = useState(0);

  const next = () => setActiveScreen((p) => Math.min(p + 1, pulseScreens.length - 1));
  const prev = () => setActiveScreen((p) => Math.max(p - 1, 0));

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center h-full py-8 lg:py-12">
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="lg:w-[30%] flex-shrink-0 lg:order-2"
      >
        <div className="space-y-4">
          <Card className="p-5 md:p-6 backdrop-blur-sm bg-card/80">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-background/90 backdrop-blur-sm border-primary/20 border-2 mb-4 shadow-sm">
              <Smartphone className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Pulse</span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 leading-[1.1]" data-testid="text-pulse-title">
              Quick, meaningful check-ins from any device
            </h2>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Pulse surveys typically take just 1&ndash;3 minutes depending on the theme. They can be designed to cover many different topics, or a mixture. Easily completed on a mobile device, checking-in is accessible no matter where you work.
            </p>
          </Card>

          <Card className="p-5 md:p-6 backdrop-blur-sm bg-card/80">
            <div className="flex flex-wrap gap-2">
              {pulseThemes.map((theme, i) => {
                const Icon = theme.icon;
                return (
                  <span key={i} className="inline-flex items-center gap-1.5 bg-muted border border-border/50 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground" data-testid={`pulse-theme-${i}`}>
                    <Icon className="w-3 h-3" /> {theme.label}
                  </span>
                );
              })}
              <span className="inline-flex items-center gap-1.5 bg-muted border border-border/50 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground">
                + many more
              </span>
            </div>
          </Card>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="lg:order-1 flex-1 min-w-0 flex items-center justify-center"
      >
        <div className="relative w-full rounded-xl border border-primary/20 bg-card backdrop-blur-sm overflow-hidden shadow-lg" style={{ aspectRatio: "16 / 10" }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4" data-testid="pulse-phone-carousel">
            <div className="relative w-[180px] md:w-[220px] h-[260px] md:h-[320px]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={activeScreen}
                  src={pulseScreens[activeScreen].src}
                  alt={pulseScreens[activeScreen].caption}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-contain drop-shadow-2xl"
                  data-testid={`pulse-screen-${activeScreen}`}
                />
              </AnimatePresence>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={prev}
                disabled={activeScreen === 0}
                className="w-8 h-8 rounded-full bg-muted border border-border/50 flex items-center justify-center disabled:opacity-30 hover:bg-muted/80 transition-colors"
                data-testid="pulse-prev"
              >
                <ChevronLeft className="w-4 h-4 text-muted-foreground" />
              </button>
              <div className="flex gap-1.5">
                {pulseScreens.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveScreen(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === activeScreen ? "bg-[hsl(var(--primary))] w-5" : "bg-muted-foreground/25 hover:bg-muted-foreground/40"}`}
                    data-testid={`pulse-dot-${i}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                disabled={activeScreen === pulseScreens.length - 1}
                className="w-8 h-8 rounded-full bg-muted border border-border/50 flex items-center justify-center disabled:opacity-30 hover:bg-muted/80 transition-colors"
                data-testid="pulse-next"
              >
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
