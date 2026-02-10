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

const tabGradients: Record<string, { from: string; via: string; to: string }> = {
  performance: { from: '#022c22', via: '#020617', to: '#020617' },
  wellbeing:   { from: '#2e1065', via: '#020617', to: '#020617' },
  compliance:  { from: '#451a03', via: '#020617', to: '#020617' },
  ai:          { from: '#172554', via: '#020617', to: '#020617' },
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
    const gradient = tabGradients[activeTab] ?? { from: normal, via: normal, to: normal };

    const computeAndApply = () => {
      const rect = platformEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const entryStart = vh * 0.50;
      const entryEnd = vh * 0.10;
      const exitThreshold = 0.92;
      const exitEnd = 1.20;
      const sectionScrollFraction = rect.height > 0 ? (vh - rect.top) / rect.height : 0;

      let progress = 0;

      if (sectionScrollFraction > exitEnd || rect.top >= vh) {
        progress = 0;
      } else if (rect.top > entryStart) {
        progress = 0;
      } else if (rect.top > entryEnd) {
        progress = 1 - (rect.top - entryEnd) / (entryStart - entryEnd);
      } else if (sectionScrollFraction > exitThreshold) {
        progress = Math.max(0, 1 - (sectionScrollFraction - exitThreshold) / (exitEnd - exitThreshold));
      } else {
        progress = 1;
      }

      const smooth = progress * progress * (3 - 2 * progress);

      if (smooth < 0.005) {
        container.style.background = normal;
        container.style.setProperty('--scroll-bg', normal);
      } else {
        const fromC = interpolateColor(normal, gradient.from, smooth);
        const viaC = interpolateColor(normal, gradient.via, smooth);
        const toC = interpolateColor(normal, gradient.to, smooth);
        container.style.background = `linear-gradient(to bottom right, ${fromC}, ${viaC}, ${toC})`;
        container.style.setProperty('--scroll-bg', viaC);
      }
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
        background: normalBg,
        '--scroll-bg': normalBg,
      } as React.CSSProperties}
    >
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <ThreePillarsSection />
        <HowItWorksSection />
        <StatsSection />
        <ROICalculator />
        <div ref={platformRef}>
          <PlatformSection activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
        <CategorySection />
        <EPScoreSection />
        <FeaturesSection />
        <IndustriesSection />
        <TestimonialsSection />
        <IntegrationsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
