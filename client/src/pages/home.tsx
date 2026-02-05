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

export default function Home() {
  usePageMeta({
    title: "Everperform | AI-Powered Performance, Wellbeing & Compliance Intelligence",
    description: "Everperform unites performance, wellbeing, and compliance data into one AI-driven platform. Create the best signals to improve organisational trust.",
    canonical: "https://everperform.com",
    ogTitle: "Everperform | AI-Powered Workforce Intelligence",
    ogDescription: "The AI platform uniting Performance, Wellbeing and Compliance. Transform complex human data into adaptive, actionable intelligence.",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <ThreePillarsSection />
        <HowItWorksSection />
        <StatsSection />
        <PlatformSection />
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
