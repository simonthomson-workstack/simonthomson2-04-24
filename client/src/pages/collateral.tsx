import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { usePageMeta } from "@/hooks/use-page-meta";
import { FileText, Presentation, ArrowRight, Lock, ScrollText } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const collateralItems = [
  {
    title: "2-Page Sales Overview",
    description: "A concise overview of Everperform's value proposition, the performance-wellbeing gap, EP Score, proof of impact, pricing, and next steps. Ideal for email follow-ups and quick introductions.",
    href: "/collateral/sales-deck",
    icon: FileText,
    pages: "2 pages",
    audience: "All prospects",
    color: "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/40",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Sales Pitch Deck",
    description: "The full narrative — from the market opportunity and compliance urgency, through the platform's AI-native advantage, EP Score, case studies, implementation journey, pricing, and team. For presentations and deep-dive meetings.",
    href: "/collateral/pitch-deck",
    icon: Presentation,
    pages: "8 pages",
    audience: "Sales presentations",
    color: "bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800/40",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    title: "Capability Statement",
    description: "The complete Everperform capability overview — platform pillars, AI engine, core features, assessment toolkit, proof of impact, pricing, and stakeholder value. Ideal for RFPs, partner briefings, and procurement packs.",
    href: "/collateral/capability-statement",
    icon: ScrollText,
    pages: "10 sections",
    audience: "RFPs & procurement",
    color: "bg-violet-50 dark:bg-violet-950/30 border-violet-200 dark:border-violet-800/40",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
];

export default function Collateral() {
  usePageMeta({
    title: "Collateral | Everperform",
    description: "Sales and marketing collateral for Everperform — downloadable, shareable, and editable.",
    noIndex: true,
  });

  return (
    <div className="min-h-screen bg-background dark:bg-slate-950">
      <Navigation />

      <main className="max-w-[900px] mx-auto px-6 py-20 md:py-28">
        <motion.div variants={fadeIn} initial="hidden" animate="visible">
          <div className="flex items-center gap-2 mb-2">
            <Lock className="h-4 w-4 text-muted-foreground" />
            <Badge variant="outline" className="text-xs uppercase tracking-wide">Internal</Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3" data-testid="text-collateral-heading">Collateral</h1>
          <p className="text-lg text-muted-foreground max-w-[600px] mb-12" data-testid="text-collateral-description">
            Sales and marketing materials for the Everperform platform. Each document is viewable on the web, downloadable as a formatted PDF, and can be opened in Canva for editing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collateralItems.map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 * (i + 1) }}
            >
              <Link href={item.href} data-testid={`link-collateral-${i}`}>
                <Card className={`p-6 border ${item.color} cursor-pointer hover-elevate h-full`} data-testid={`card-collateral-${i}`}>
                  <div className="flex items-start justify-between mb-4">
                    <item.icon className={`h-8 w-8 ${item.iconColor}`} />
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-[10px]">{item.pages}</Badge>
                      <Badge variant="outline" className="text-[10px]">{item.audience}</Badge>
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-foreground mb-2">{item.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.description}</p>
                  <div className="flex items-center gap-1 text-sm font-medium text-primary">
                    View document <ArrowRight className="h-4 w-4" />
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}