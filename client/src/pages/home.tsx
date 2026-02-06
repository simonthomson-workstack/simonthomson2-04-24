import { useState, useRef, useEffect } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { ThreePillarsSection } from "@/components/three-pillars-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { StatsSection } from "@/components/stats-section";
import { PlatformSection } from "@/components/platform-section";
import { CategorySection } from "@/components/category-section";
import { EPScoreSection } from "@/components/ep-score-section";
import { FeaturesSection } from "@/components/features-section";
import { IndustriesSection } from "@/components/industries-section";
import { ROICalculator } from "@/components/roi-calculator";
import { TestimonialsSection } from "@/components/testimonials-section";
import { IntegrationsSection } from "@/components/integrations-section";
import { CTASection } from "@/components/cta-section";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useTheme } from "@/components/theme-provider";

const tabAccentColors: Record<string, { light: string; dark: string }> = {
  performance: { light: '#DCFCE7', dark: '#052E16' },
  wellbeing:   { light: '#EDE9FE', dark: '#1E1035' },
  compliance:  { light: '#FEF3C7', dark: '#2D1B06' },
  ai:          { light: '#DBEAFE', dark: '#0C1A3A' },
};

const defaultBg = { light: '#F8FAFC', dark: '#020617' };

function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

function rgbToHex(r: number, g: number, b: number): string {
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function interpolateColor(color1: string, color2: string, factor: number): string {
  const t = Math.max(0, Math.min(1, factor));
  const [r1, g1, b1] = hexToRgb(color1);
  const [r2, g2, b2] = hexToRgb(color2);
  return rgbToHex(
    Math.round(r1 + (r2 - r1) * t),
    Math.round(g1 + (g2 - g1) * t),
    Math.round(b1 + (b2 - b1) * t),
  );
}

export default function Home() {
  usePageMeta({
    title: "Everperform | AI-Powered Performance, Wellbeing & Compliance Intelligence",
    description: "Everperform unites performance, wellbeing, and compliance data into one AI-driven platform. Create the best signals to improve organisational trust.",
    canonical: "https://everperform.com",
    ogTitle: "Everperform | AI-Powered Workforce Intelligence",
    ogDescription: "The AI platform uniting Performance, Wellbeing and Compliance. Transform complex human data into adaptive, actionable intelligence.",
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const platformRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState("performance");

  const isDark = theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  useEffect(() => {
    const container = containerRef.current;
    const platformEl = platformRef.current;
    if (!container || !platformEl) return;

    let rafId: number;
    const normal = isDark ? defaultBg.dark : defaultBg.light;
    const accent = isDark
      ? (tabAccentColors[activeTab]?.dark ?? defaultBg.dark)
      : (tabAccentColors[activeTab]?.light ?? defaultBg.light);

    const computeAndApply = () => {
      const rect = platformEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const transitionZone = vh * 0.35;

      let progress = 0;

      if (rect.bottom <= 0 || rect.top >= vh) {
        progress = 0;
      } else if (rect.top >= vh - transitionZone) {
        progress = 1 - (rect.top - (vh - transitionZone)) / transitionZone;
      } else if (rect.bottom <= transitionZone) {
        progress = rect.bottom / transitionZone;
      } else {
        progress = 1;
      }

      const smooth = progress * progress * (3 - 2 * progress);
      const color = interpolateColor(normal, accent, smooth);
      container.style.backgroundColor = color;
      container.style.setProperty('--scroll-bg', color);
    };

    computeAndApply();

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeAndApply);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [isDark, activeTab]);

  const normalBg = isDark ? defaultBg.dark : defaultBg.light;

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: normalBg,
        '--scroll-bg': normalBg,
      } as React.CSSProperties}
    >
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <ThreePillarsSection />
        <HowItWorksSection />
        <StatsSection />
        <div ref={platformRef}>
          <PlatformSection activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
        <CategorySection />
        <EPScoreSection />
        <FeaturesSection />
        <IndustriesSection />
        <ROICalculator />
        <TestimonialsSection />
        <IntegrationsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
