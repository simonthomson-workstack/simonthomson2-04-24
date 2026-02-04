import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { JourneySection } from "@/components/journey-section";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Link } from "wouter";

export default function Landing() {
  usePageMeta({
    title: "Everperform | AI-Powered Workforce Intelligence",
    description: "Unite performance, wellbeing, and compliance into a single AI-driven platform.",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Experimental Hero Section */}
        <section className="min-h-[70vh] flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-background to-muted/30 pt-16">
          <div className="container px-4 md:px-6 py-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-4xl mx-auto"
            >
              <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary mb-6">
                Experimental Landing
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                The Future of
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Workforce Intelligence
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Explore how Everperform transforms organisations with unified performance, wellbeing, and compliance intelligence.
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="lg" className="gap-2" asChild>
                  <Link href="/demo">
                    Try Demo
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Journey Section */}
        <JourneySection />
      </main>
      <Footer />
    </div>
  );
}
