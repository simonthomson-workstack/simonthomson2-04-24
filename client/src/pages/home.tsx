import { useRef, useEffect, useCallback } from "react";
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

const lightColors = [
  '#F8FAFC',
  '#F3F0FF',
  '#EBF5FF',
  '#EFF6FF',
  '#F0EEFF',
  '#ECFDF5',
  '#FFF7ED',
  '#F5F3FF',
  '#ECFDF5',
  '#FFFBEB',
  '#EFF6FF',
  '#F1F5F9',
  '#EDE9FE',
];

const darkColors = [
  '#020617',
  '#0D0B20',
  '#071318',
  '#0C0A28',
  '#070E1C',
  '#041616',
  '#180E05',
  '#0A0620',
  '#04180E',
  '#181206',
  '#061020',
  '#0D0F14',
  '#080528',
];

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
  const clampedFactor = Math.max(0, Math.min(1, factor));
  const [r1, g1, b1] = hexToRgb(color1);
  const [r2, g2, b2] = hexToRgb(color2);
  const r = Math.round(r1 + (r2 - r1) * clampedFactor);
  const g = Math.round(g1 + (g2 - g1) * clampedFactor);
  const b = Math.round(b1 + (b2 - b1) * clampedFactor);
  return rgbToHex(r, g, b);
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
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { theme } = useTheme();

  const isDark = theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const setSectionRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    sectionRefs.current[index] = el;
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId: number;
    const colors = isDark ? darkColors : lightColors;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const viewportCenter = scrollTop + window.innerHeight * 0.45;
        const sections = sectionRefs.current.filter(Boolean) as HTMLDivElement[];

        if (sections.length === 0) return;

        const centers: number[] = sections.map((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top + scrollTop + rect.height / 2;
        });

        const applyColor = (color: string) => {
          container.style.backgroundColor = color;
          container.style.setProperty('--scroll-bg', color);
        };

        if (viewportCenter <= centers[0]) {
          applyColor(colors[0]);
          return;
        }
        if (viewportCenter >= centers[centers.length - 1]) {
          applyColor(colors[colors.length - 1]);
          return;
        }

        for (let i = 0; i < centers.length - 1; i++) {
          if (viewportCenter >= centers[i] && viewportCenter < centers[i + 1]) {
            const t = (viewportCenter - centers[i]) / (centers[i + 1] - centers[i]);
            const smoothT = t * t * (3 - 2 * t);
            applyColor(interpolateColor(colors[i], colors[i + 1], smoothT));
            return;
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col" style={{ backgroundColor: isDark ? darkColors[0] : lightColors[0], transition: 'none' }}>
      <Navigation />
      <main className="flex-1">
        <div ref={setSectionRef(0)}><HeroSection /></div>
        <div ref={setSectionRef(1)}><ThreePillarsSection /></div>
        <div ref={setSectionRef(2)}><HowItWorksSection /></div>
        <div ref={setSectionRef(3)}><StatsSection /></div>
        <div ref={setSectionRef(4)}><PlatformSection /></div>
        <div ref={setSectionRef(5)}><CategorySection /></div>
        <div ref={setSectionRef(6)}><EPScoreSection /></div>
        <div ref={setSectionRef(7)}><FeaturesSection /></div>
        <div ref={setSectionRef(8)}><IndustriesSection /></div>
        <div ref={setSectionRef(9)}><ROICalculator /></div>
        <div ref={setSectionRef(10)}><TestimonialsSection /></div>
        <div ref={setSectionRef(11)}><IntegrationsSection /></div>
        <div ref={setSectionRef(12)}><CTASection /></div>
      </main>
      <Footer />
    </div>
  );
}
