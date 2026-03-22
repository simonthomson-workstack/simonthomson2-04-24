import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Scale, Compass, Heart, HardHat, Calculator } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";

import legalImg from "@assets/stock_images/legal_industry.jpg";
import engineeringImg from "@assets/ricardo-gomez-angel-sYK-jN0sKBY-unsplash_1774158812750.jpg";
import healthImg from "@assets/jonathan-borba-yQZkB9rbK7o-unsplash_1774159360124.jpg";
import constructionImg from "@assets/wes-hicks-GlIoShgt2PQ-unsplash_1774160032428.jpg";
import accountingImg from "@assets/jakub-zerdzicki-LNnmSumlwO4-unsplash_1774159478961.jpg";

const industries = [
  {
    slug: "legal",
    name: "Legal",
    icon: Scale,
    image: legalImg,
    color: "#1B2A4A",
    tagline: "Protect your people. Protect the firm.",
    description: "High-performing legal teams demand precision, resilience, and compliance. Everperform gives managing partners and HR leaders a real-time view of psychosocial risk, burnout indicators, and team performance — so your firm stays competitive, compliant, and human.",
    stats: [
      { value: "63%", label: "of lawyers report burnout" },
      { value: "$9.1B", label: "industry attrition cost per year" },
    ],
  },
  {
    slug: "engineering",
    name: "Engineering",
    icon: Compass,
    image: engineeringImg,
    color: "#3EA8AE",
    tagline: "Engineer better outcomes for your people.",
    description: "Engineering organisations are data-native — yet people decisions are still made on gut feel. Everperform brings the same rigour you apply to systems design to your workforce: predictive analytics, psychosocial risk dashboards, and compliance automation.",
    stats: [
      { value: "41%", label: "of engineers feel overworked" },
      { value: "2.3x", label: "higher retention with wellbeing programs" },
    ],
  },
  {
    slug: "health",
    name: "Health & Aged Care",
    icon: Heart,
    image: healthImg,
    color: "#8144EC",
    tagline: "Care for those who care for others.",
    description: "Healthcare and aged care workers face the highest rates of psychological injury in Australia. Everperform provides early-warning wellbeing signals, WHS compliance automation, and manager enablement tools purpose-built for the care sector.",
    stats: [
      { value: "#1", label: "sector for mental health claims" },
      { value: "73%", label: "of care workers report high stress" },
    ],
  },
  {
    slug: "construction",
    name: "Construction",
    icon: HardHat,
    image: constructionImg,
    color: "#1B2A4A",
    tagline: "Build safer sites. Build stronger teams.",
    description: "Physical safety is built into every construction site — but psychosocial hazards remain largely invisible. Everperform extends your safety framework to cover psychological risk, compliance gaps, and team wellbeing across every project.",
    stats: [
      { value: "6x", label: "higher suicide rate than average" },
      { value: "47%", label: "of workers report mental health issues" },
    ],
  },
  {
    slug: "accounting",
    name: "Accounting",
    icon: Calculator,
    image: accountingImg,
    color: "#635BFF",
    tagline: "Retain your talent. Elevate your culture.",
    description: "Peak-season burnout, grad attrition, and the talent crisis are reshaping accounting. Everperform gives firms real-time visibility into workload balance, psychosocial risk, and team engagement — turning compliance into competitive advantage.",
    stats: [
      { value: "52%", label: "graduate turnover within 3 years" },
      { value: "38%", label: "of accountants considering leaving" },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function IndustryLanding() {
  usePageMeta({
    title: "Industries | Everperform",
    description: "Everperform delivers workforce intelligence tailored to your industry — Legal, Engineering, Healthcare, Construction, and Accounting.",
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-background" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />

        <div className="container relative z-10 px-4 md:px-6 text-center max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
              <span className="text-sm font-medium text-white/70 tracking-wide uppercase">Industry Solutions</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.08] tracking-tight" data-testid="text-hero-headline">
              Workforce intelligence,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6B8DD6] to-[#8144EC]">
                tailored to your industry
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
              Every industry has unique workforce challenges. Everperform combines compliance automation, wellbeing analytics, and performance intelligence — configured for the risks and regulations your people face every day.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="rounded-full px-8 text-base font-semibold gap-2" data-testid="button-hero-demo">
                <Link href="/demo">
                  <Calendar className="h-4 w-4" /> Book a Demo
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8 text-base font-semibold border-white/20 text-white hover:bg-white/10 gap-2" data-testid="button-hero-explore">
                <a href="#industries">
                  Explore Industries <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="industries" className="py-20">
        <div className="container px-4 md:px-6 max-w-6xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-24"
          >
            {industries.map((industry, idx) => {
              const Icon = industry.icon;
              const isEven = idx % 2 === 0;

              return (
                <motion.div key={industry.slug} variants={itemVariants}>
                  <div className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 lg:gap-16 items-center`}>
                    <div className="w-full lg:w-1/2">
                      <div className="relative rounded-2xl overflow-hidden group">
                        <img
                          src={industry.image}
                          alt={`${industry.name} professionals`}
                          className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                          data-testid={`img-industry-${industry.slug}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 flex items-center gap-2">
                          <div className="p-2 rounded-lg bg-white/10 backdrop-blur-md">
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          <span className="text-white font-semibold text-lg">{industry.name}</span>
                        </div>
                      </div>
                    </div>

                    <div className="w-full lg:w-1/2 space-y-5">
                      <p
                        className="text-sm font-semibold tracking-widest uppercase"
                        style={{ color: industry.color }}
                      >
                        {industry.name}
                      </p>

                      <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight" data-testid={`text-tagline-${industry.slug}`}>
                        {industry.tagline}
                      </h2>

                      <p className="text-muted-foreground leading-relaxed">
                        {industry.description}
                      </p>

                      <div className="flex gap-6 pt-2">
                        {industry.stats.map((stat) => (
                          <div key={stat.label} className="text-center">
                            <div className="text-2xl font-black text-foreground">{stat.value}</div>
                            <div className="text-xs text-muted-foreground mt-1 max-w-[120px]">{stat.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4">
                        <Button asChild variant="outline" className="rounded-full gap-2 group/btn" data-testid={`button-explore-${industry.slug}`}>
                          <Link href={`/industry/${industry.slug}`}>
                            Explore {industry.name} Solutions
                            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-950 text-white">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-cta-headline">
              Don't see your industry?
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Everperform's platform is configurable for any workforce — from government and education to retail and professional services. Talk to our team about your sector.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="rounded-full px-8 text-base font-semibold gap-2" data-testid="button-cta-demo">
                <Link href="/demo">
                  <Calendar className="h-4 w-4" /> Book a Demo
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8 text-base font-semibold border-white/20 text-white hover:bg-white/10 gap-2" data-testid="button-cta-product">
                <Link href="/product">
                  See How It Works <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
