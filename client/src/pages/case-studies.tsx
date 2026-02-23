import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  ArrowRight,
  Shield,
  BarChart3,
  Users,
  FileCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const caseStudies = [
  {
    slug: "/case-studies/pshassessment1",
    eyebrow: "Consulting Partner Case Study",
    category: "Psychosocial Safety",
    title: "From risk exposure to targeted action in weeks",
    desc: "How a trusted consulting partner used Everperform to deliver a complete psychosocial safety assessment for a 189-employee Australian manufacturer across 5 states — producing individual-level insights and a compliance-ready roadmap in a single assessment cycle.",
    tags: ["189 Employees", "5 States", "Named-Response", "16 Hazard Dimensions"],
    stats: [
      { value: "75%", label: "Response rate" },
      { value: "32", label: "At-risk individuals identified" },
      { value: "48hrs", label: "To prioritised action" },
    ],
    color: "violet",
  },
];

export default function CaseStudies() {
  usePageMeta({
    title: "Case Studies | Everperform",
    description: "See how organisations use Everperform to transform workforce intelligence into measurable outcomes across performance, wellbeing, and compliance.",
    ogTitle: "Case Studies | Everperform",
    ogDescription: "Real results from real organisations using the Everperform platform.",
    noIndex: true,
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeIn}>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-px bg-violet-400" />
                <span className="text-[11px] font-bold text-violet-400 uppercase tracking-[0.12em]" data-testid="text-cs-eyebrow">
                  Case Studies
                </span>
              </div>
            </motion.div>

            <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-[800px]" data-testid="text-cs-hero-heading">
              Real results from{" "}
              <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                real organisations.
              </span>
            </motion.h1>

            <motion.p variants={fadeIn} className="text-base md:text-lg text-white/60 max-w-[600px] leading-relaxed" data-testid="text-cs-hero-sub">
              Explore how organisations and consulting partners use Everperform to transform workforce intelligence into measurable outcomes across performance, wellbeing, and compliance.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24" data-testid="section-cs-list">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 gap-8">
            {caseStudies.map((cs, i) => (
              <motion.div
                key={cs.slug}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={cs.slug}>
                  <Card className="p-0 overflow-hidden border border-border hover:shadow-lg transition-shadow cursor-pointer group" data-testid={`card-case-study-${i}`}>
                    <div className="grid grid-cols-1 lg:grid-cols-5">
                      <div className="lg:col-span-3 p-8 md:p-10">
                        <div className="flex items-center gap-2 mb-4">
                          <Badge variant="outline" className="text-[11px] no-default-active-elevate" data-testid={`badge-cs-category-${i}`}>
                            {cs.eyebrow}
                          </Badge>
                          <Badge className="text-[11px] bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300 no-default-active-elevate">
                            {cs.category}
                          </Badge>
                        </div>

                        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors" data-testid={`text-cs-title-${i}`}>
                          {cs.title}
                        </h2>

                        <p className="text-base text-muted-foreground leading-relaxed mb-6 max-w-[560px]" data-testid={`text-cs-desc-${i}`}>
                          {cs.desc}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-6">
                          {cs.tags.map((tag) => (
                            <span key={tag} className="text-xs px-3 py-1.5 rounded-full bg-muted text-muted-foreground font-medium">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 text-sm font-semibold text-violet-600 dark:text-violet-400 group-hover:gap-3 transition-all">
                          Read case study <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>

                      <div className="lg:col-span-2 bg-gradient-to-br from-violet-50 via-indigo-50 to-sky-50 dark:from-violet-950/30 dark:via-indigo-950/30 dark:to-sky-950/30 p-8 md:p-10 flex flex-col justify-center border-l border-border">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-6">Key Results</p>
                        <div className="space-y-6">
                          {cs.stats.map((stat) => (
                            <div key={stat.label} data-testid={`text-cs-stat-${stat.value.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>
                              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                              <p className="text-sm text-muted-foreground">{stat.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-600 py-16 md:py-20" data-testid="section-cs-cta">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-[700px] mx-auto px-6 text-center">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-testid="text-cs-cta-heading">
              Deliver this for your clients.
            </h2>
            <p className="text-base text-white/70 leading-relaxed mb-8 max-w-[520px] mx-auto">
              Become an Everperform consulting partner and bring individual-level workforce intelligence to every engagement.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/demo">
                <Button size="lg" className="gap-2 bg-white text-violet-700" data-testid="button-cs-get-demo">
                  Get a Demo <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/partners">
                <Button size="lg" variant="outline" className="gap-2 text-white border-white/30" data-testid="button-cs-partner">
                  Partner Programme
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}