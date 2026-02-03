import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { TrustLogos } from "@/components/trust-logos";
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

export default function Home() {
  usePageMeta({
    title: "Everperform | AI-Powered Performance, Wellbeing & Compliance Intelligence",
    description: "Everperform unites performance, wellbeing, and compliance data into one AI-driven platform. Create the best signals to improve organisational trust.",
    canonical: "https://everperform.com",
    ogTitle: "Everperform | AI-Powered Workforce Intelligence",
    ogDescription: "The AI platform uniting Performance, Wellbeing and Compliance. Transform complex human data into adaptive, actionable intelligence.",
  });

  return (
    <div className="min-h-screen flex flex-col scroll-smooth">
      <Navigation />
      <main className="flex-1 pt-16 snap-y snap-mandatory overflow-y-auto h-[calc(100vh-4rem)]">
        <div className="snap-start">
          <HeroSection />
        </div>
        <div className="snap-start">
          <TrustLogos />
          <StatsSection />
        </div>
        <div className="snap-start">
          <PlatformSection />
        </div>
        <div className="snap-start">
          <CategorySection />
        </div>
        <div className="snap-start">
          <EPScoreSection />
        </div>
        <div className="snap-start">
          <FeaturesSection />
        </div>
        <div className="snap-start">
          <IndustriesSection />
        </div>
        <div className="snap-start">
          <ROICalculator />
        </div>
        <div className="snap-start">
          <TestimonialsSection />
        </div>
        <div className="snap-start">
          <IntegrationsSection />
        </div>
        <div className="snap-start">
          <CTASection />
          <Footer />
        </div>
      </main>
    </div>
  );
}
