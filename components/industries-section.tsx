"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const healthcareImg = "/assets/stock_images/healthcare.jpg";
const financialImg = "/assets/stock_images/financial-services.jpg";
const manufacturingImg = "/assets/stock_images/manufacturing.jpg";
const technologyImg = "/assets/stock_images/technology.jpg";
const governmentImg = "/assets/stock_images/government.jpg";
const professionalImg = "/assets/stock_images/professional-services.jpg";
const retailImg = "/assets/stock_images/retail.jpg";
const educationImg = "/assets/stock_images/education.jpg";

const industries = [
  {
    name: "Healthcare",
    tagline: "Protecting those who protect us",
    image: healthcareImg,
    accent: "#E53E5E",
  },
  {
    name: "Financial Services",
    tagline: "Trust through transparency",
    image: financialImg,
    accent: "#6C47FF",
  },
  {
    name: "Manufacturing",
    tagline: "Safety meets productivity",
    image: manufacturingImg,
    accent: "#E8734A",
  },
  {
    name: "Technology",
    tagline: "Innovation without burnout",
    image: technologyImg,
    accent: "#5B8DEF",
  },
  {
    name: "Government",
    tagline: "Public trust, private wellbeing",
    image: governmentImg,
    accent: "#1DB4A2",
  },
  {
    name: "Professional Services",
    tagline: "Excellence through balance",
    image: professionalImg,
    accent: "#8B5CF6",
  },
  {
    name: "Retail",
    tagline: "Engaged teams, happy customers",
    image: retailImg,
    accent: "#F5A623",
  },
  {
    name: "Education",
    tagline: "Nurturing those who nurture",
    image: educationImg,
    accent: "#10B981",
  },
];

const topRow = industries.slice(0, 4);
const bottomRow = industries.slice(4);

function IndustryCard({ industry, testId }: { industry: typeof industries[0]; testId: string }) {
  return (
    <Link href="/industries">
      <div
        className="group flex-shrink-0 w-72 h-44 rounded-2xl overflow-hidden relative cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        data-testid={testId}
      >
        <img
          src={industry.image}
          alt={industry.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.1) 100%)`
        }} />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="w-8 h-1 rounded-full mb-3 transition-all duration-300 group-hover:w-12" style={{ background: industry.accent }} />
          <h3 className="text-white font-bold text-[15px] mb-1 leading-tight">{industry.name}</h3>
          <p className="text-white/70 text-[13px] leading-snug">{industry.tagline}</p>
        </div>
      </div>
    </Link>
  );
}

export function IndustriesSection() {
  return (
    <section
      className="py-16 md:py-20 relative overflow-hidden"
      id="industries"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <Badge
            variant="outline"
            className="mb-4 border-primary/30"
            data-testid="badge-industries"
          >
            Industry Solutions
          </Badge>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4 gradient-text"
            data-testid="text-industries-heading"
          >
            Trusted across industries
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Because the signal problem is universal. Tailored workforce intelligence for every sector.
          </p>
        </motion.div>
      </div>

      <div className="relative space-y-4">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, var(--scroll-bg, hsl(var(--background))), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, var(--scroll-bg, hsl(var(--background))), transparent)' }} />

        <motion.div
          className="flex gap-5 py-2"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {[...topRow, ...topRow, ...topRow, ...topRow].map(
            (industry, index) => (
              <IndustryCard
                key={`top-${industry.name}-${index}`}
                industry={industry}
                testId={`industry-card-${industry.name.toLowerCase().replace(/\s+/g, "-")}-${index}`}
              />
            ),
          )}
        </motion.div>

        <motion.div
          className="flex gap-5 py-2"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {[...bottomRow, ...bottomRow, ...bottomRow, ...bottomRow].map(
            (industry, index) => (
              <IndustryCard
                key={`bottom-${industry.name}-${index}`}
                industry={industry}
                testId={`industry-card-${industry.name.toLowerCase().replace(/\s+/g, "-")}-bottom-${index}`}
              />
            ),
          )}
        </motion.div>
      </div>

      <div className="container px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <Button asChild variant="outline" data-testid="button-view-industries">
            <Link href="/industry">
              Explore all industries
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
