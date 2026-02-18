import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Clock,
  DollarSign,
  Brain,
  ArrowRight,
  Activity,
  UserMinus,
  BarChart3,
  ExternalLink,
} from "lucide-react";
import { Link } from "wouter";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const heroStats = [
  {
    value: "$17B",
    label: "Annual absenteeism cost",
    sublabel: "to Australian businesses",
    source: "AIHW, 2024",
    icon: Clock,
  },
  {
    value: "$59B",
    label: "Annual presenteeism cost",
    sublabel: "lost productivity",
    source: "Unmind research 2024, Intellect research 2024",
    icon: Activity,
  },
  {
    value: "81%",
    label: "Workers facing burnout",
    sublabel: "across Australia",
    source: "GoodHabitz, 2023",
    icon: Brain,
  },
  {
    value: "10.8%",
    label: "National turnover rate",
    sublabel: "down from 21.4% in 2022",
    source: "Mercer, 2024",
    icon: UserMinus,
  },
];

const burnoutByDemographic = [
  { group: "Gen Z (18-25)", percentage: 85, color: "bg-destructive" },
  { group: "Millennials (26-41)", percentage: 81, color: "bg-destructive/80" },
  { group: "Gen X (42-57)", percentage: 75, color: "bg-primary" },
  { group: "Baby Boomers (58+)", percentage: 61, color: "bg-primary/70" },
];

const burnoutSources = [
  {
    source: "Robert Half",
    finding: "81-85% of Australians experiencing burnout",
  },
  {
    source: "GoodHabitz (2023)",
    finding: "81% of workforce battling stress/burnout",
  },
  { source: "UiPath", finding: "82% of knowledge workers feel burnt out" },
  { source: "Gartner", finding: "~75% experiencing burnout to some extent" },
  { source: "Foremind", finding: "61% of Australian workers reported burnout" },
];

const absenteeismData = {
  avgDays: 8.4,
  costPerDay: 340,
  costPerEmployee: 4025,
  nationalCost: 17000000000,
  sources: [
    { source: "DHS (2023)", finding: "$3,500 - $4,025 per employee per year" },
    {
      source: "Safe Work Australia",
      finding: "9+ days of unplanned absence per annum",
    },
    { source: "ABS (2020)", finding: "8.4 days average absence" },
    { source: "Bodycare / DHS", finding: "~$340 per day cost per absence" },
  ],
};

const presenteeismData = {
  multiplier: 3,
  nationalCost: 59000000000,
  perEmployee: 12000,
  sources: [
    {
      source: "Intellect Report (2024)",
      finding: "Presenteeism costs 3.1× more than absenteeism",
    },
    { source: "PwC Australia", finding: "Up to 3× more than absenteeism" },
    {
      source: "Unmind research 2024, Intellect research 2024",
      finding: "$59 billion per year nationally",
    },
  ],
};

const regrettableDepartureCosts = [
  {
    category: "Recruitment & hiring",
    range: "15-25%",
    avgPct: 20,
    description: "Job postings, agency fees, interviews, assessments",
  },
  {
    category: "Onboarding & training",
    range: "20-30%",
    avgPct: 25,
    description: "Training programs, mentorship, documentation",
  },
  {
    category: "Lost productivity",
    range: "25-40%",
    avgPct: 32,
    description: "Ramp-up time, team disruption, project delays",
  },
  {
    category: "Knowledge loss",
    range: "10-20%",
    avgPct: 15,
    description: "Institutional knowledge, client relationships, processes",
  },
];

const industryBenchmarks = [
  {
    industry: "Technology",
    absenteeism: 2800,
    presenteeism: 8500,
    burnout: 7500,
    departures: 22000,
    unfilled: 14000,
    total: 55300,
    turnoverRate: "15%",
    highlight: "Skills shortages, high burnout (≥60% of IT professionals)",
  },
  {
    industry: "Professional Services",
    absenteeism: 3000,
    presenteeism: 9000,
    burnout: 7500,
    departures: 21000,
    unfilled: 12000,
    total: 52500,
    turnoverRate: "12%",
    highlight: "High billable time value, senior departures costly",
  },
  {
    industry: "Financial Services",
    absenteeism: 3000,
    presenteeism: 9000,
    burnout: 6500,
    departures: 21000,
    unfilled: 13000,
    total: 52500,
    turnoverRate: "11%",
    highlight: "Regulatory burden, compliance bottlenecks",
  },
  {
    industry: "Healthcare",
    absenteeism: 2800,
    presenteeism: 8500,
    burnout: 6500,
    departures: 17000,
    unfilled: 11000,
    total: 46300,
    turnoverRate: "12%",
    highlight: "Chronic staff shortages, high emotional load",
  },
  {
    industry: "Education",
    absenteeism: 3000,
    presenteeism: 9000,
    burnout: 6500,
    departures: 14000,
    unfilled: 9000,
    total: 42500,
    turnoverRate: "10%",
    highlight: "Teacher stress, limited career progression",
  },
  {
    industry: "Manufacturing",
    absenteeism: 2500,
    presenteeism: 7500,
    burnout: 5000,
    departures: 16000,
    unfilled: 10000,
    total: 41000,
    turnoverRate: "10%",
    highlight: "Physical demands, shift work challenges",
  },
  {
    industry: "Government",
    absenteeism: 2500,
    presenteeism: 7500,
    burnout: 4000,
    departures: 9000,
    unfilled: 7000,
    total: 31000,
    turnoverRate: "8%",
    highlight: "Job security buffer reduces turnover",
  },
  {
    industry: "Retail & Transport",
    absenteeism: 2000,
    presenteeism: 6000,
    burnout: 3000,
    departures: 11000,
    unfilled: 6000,
    total: 28000,
    turnoverRate: "20%",
    highlight: "High turnover, lower replacement costs",
  },
];

const salaryBands = [
  { industry: "Mining", weekly: 3175, annual: 165100 },
  { industry: "Information Media & Telecom", weekly: 2561, annual: 133172 },
  { industry: "Financial & Insurance Services", weekly: 2324, annual: 120848 },
  {
    industry: "Professional, Scientific & Technical",
    weekly: 2328,
    annual: 121056,
  },
  { industry: "Public Administration", weekly: 2103, annual: 109356 },
  { industry: "Education & Training", weekly: 2098, annual: 109096 },
  { industry: "Healthcare & Social Assistance", weekly: 1979, annual: 102908 },
  { industry: "Construction", weekly: 1958, annual: 101816 },
  { industry: "Manufacturing", weekly: 1789, annual: 93028 },
  { industry: "Retail Trade", weekly: 1504, annual: 78208 },
  { industry: "Accommodation & Food", weekly: 1460, annual: 75920 },
];

function ProgressBar({
  percentage,
  color,
  delay = 0,
}: {
  percentage: number;
  color: string;
  delay?: number;
}) {
  return (
    <div className="h-3 bg-muted/30 rounded-full overflow-hidden">
      <motion.div
        className={`h-full rounded-full ${color}`}
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
      />
    </div>
  );
}

function StatCard({
  stat,
  index,
}: {
  stat: (typeof heroStats)[0];
  index: number;
}) {
  const Icon = stat.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        className="p-6 text-center h-full bg-gradient-to-br from-primary/5 via-transparent to-accent/5 border-primary/20"
        data-testid={`hero-stat-${index}`}
      >
        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <p className="text-3xl md:text-4xl font-bold text-primary mb-1">
          {stat.value}
        </p>
        <p className="text-sm font-medium">{stat.label}</p>
        <p className="text-xs text-muted-foreground">{stat.sublabel}</p>
        <p className="text-[10px] text-muted-foreground/60 mt-2">
          {stat.source}
        </p>
      </Card>
    </motion.div>
  );
}

export default function WorkforceInsights() {
  usePageMeta({
    title: "Workforce Insights | Everperform",
    description:
      "Explore workforce insights and industry data powered by Everperform's AI-driven performance intelligence platform.",
    canonical: "https://everperform.com/workforce-insights",
  });

  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const filteredBenchmarks =
    selectedIndustry === "all"
      ? industryBenchmarks
      : industryBenchmarks.filter((b) =>
          b.industry.toLowerCase().includes(selectedIndustry.toLowerCase()),
        );

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-primary/5 via-transparent to-transparent">
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{ y: backgroundY }}
          >
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
          </motion.div>

          <div className="container px-4 md:px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Badge variant="secondary" className="mb-4">
                Research-Backed Insights
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                The True Cost of{" "}
                <span className="gradient-text">Workforce Challenges</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                Australian businesses lose billions annually to absenteeism,
                presenteeism, burnout, and turnover. Understanding these costs
                is the first step to transforming them into opportunities.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {heroStats.map((stat, index) => (
                <StatCard key={index} stat={stat} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Burnout Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <Brain className="h-5 w-5 text-destructive" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold">
                    Burnout Crisis
                  </h2>
                </div>

                <p className="text-lg text-muted-foreground mb-8">
                  Burnout has reached epidemic levels in Australia, with younger
                  workers hit hardest. The impact extends beyond individual
                  wellbeing to productivity, engagement, and retention.
                </p>

                <div className="space-y-5">
                  {burnoutByDemographic.map((demo, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{demo.group}</span>
                        <span className="font-semibold text-destructive">
                          {demo.percentage}%
                        </span>
                      </div>
                      <ProgressBar
                        percentage={demo.percentage}
                        color={demo.color}
                        delay={index * 0.15}
                      />
                    </div>
                  ))}
                </div>

                <p className="text-xs text-muted-foreground mt-6">
                  Source: Robert Half, GoodHabitz, UiPath research (2023-2024)
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="p-6 bg-gradient-to-br from-destructive/5 via-transparent to-destructive/3 border-destructive/20">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-destructive" />
                    Research Findings
                  </h3>
                  <div className="space-y-4">
                    {burnoutSources.map((item, index) => (
                      <div
                        key={index}
                        className="p-3 rounded-lg bg-background/50 border border-border/50"
                      >
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                          {item.source}
                        </p>
                        <p className="text-sm font-medium">{item.finding}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-sm">
                      <span className="font-semibold">Key Insight:</span>{" "}
                      Burnout is highest in Technology and Professional
                      Services, while Government roles show lower rates due to
                      job security buffers.
                    </p>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Absenteeism & Presenteeism Section */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                The Hidden Productivity Drain
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Presenteeism costs 3× more than absenteeism, yet remains largely
                invisible to most organisations.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Absenteeism */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-6 h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Absenteeism</h3>
                      <p className="text-sm text-muted-foreground">
                        When employees are away
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 rounded-lg bg-primary/5 text-center">
                      <p className="text-3xl font-bold text-primary">
                        {absenteeismData.avgDays}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Avg. days absent/year
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-primary/5 text-center">
                      <p className="text-3xl font-bold text-primary">
                        ${absenteeismData.costPerDay}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Cost per day
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 mb-6">
                    <div className="text-center">
                      <p className="text-4xl font-bold text-primary">
                        {formatCurrency(absenteeismData.costPerEmployee)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Average cost per employee per year
                      </p>
                      <p className="text-[10px] text-muted-foreground/60 mt-1">
                        DHS Absence Management Report, 2023
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {absenteeismData.sources.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between text-sm py-2 border-b border-border/30 last:border-0"
                      >
                        <span className="text-muted-foreground">
                          {item.source}
                        </span>
                        <span className="font-medium text-right">
                          {item.finding}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Presenteeism */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                <Card className="p-6 h-full bg-gradient-to-br from-primary/5 via-transparent to-primary/3 border-primary/20">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Activity className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Presenteeism</h3>
                      <p className="text-sm text-muted-foreground">
                        When employees work while unwell
                      </p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="relative h-32 flex items-center justify-center">
                      <div className="absolute inset-0 flex items-end justify-center gap-8 px-4">
                        <motion.div
                          className="w-24 bg-primary/30 rounded-t-lg flex items-end justify-center pb-2"
                          initial={{ height: 0 }}
                          whileInView={{ height: "40%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8 }}
                        >
                          <span className="text-xs font-medium">1×</span>
                        </motion.div>
                        <motion.div
                          className="w-24 bg-primary rounded-t-lg flex items-end justify-center pb-2"
                          initial={{ height: 0 }}
                          whileInView={{ height: "100%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.3 }}
                        >
                          <span className="text-xs font-semibold text-white">
                            3×
                          </span>
                        </motion.div>
                      </div>
                    </div>
                    <div className="flex justify-center gap-8 text-xs text-muted-foreground mt-2">
                      <span>Absenteeism</span>
                      <span>Presenteeism</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 mb-6">
                    <div className="text-center">
                      <p className="text-4xl font-bold text-primary">
                        $59 Billion
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Annual national cost
                      </p>
                      <p className="text-[10px] text-muted-foreground/60 mt-1">
                        Unmind research 2024, Intellect research 2024
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {presenteeismData.sources.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between text-sm py-2 border-b border-border/30 last:border-0"
                      >
                        <span className="text-muted-foreground">
                          {item.source}
                        </span>
                        <span className="font-medium text-right">
                          {item.finding}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Regrettable Departures Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-accent/5 via-transparent to-accent/3">
          <div className="container px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <UserMinus className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  The Cost of Losing Key Talent
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Replacing an employee costs{" "}
                  <span className="font-semibold text-accent">50-200%</span> of
                  their annual salary, with senior roles at the higher end.
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Source: Gallup, SHRM, Australian HR Institute
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {regrettableDepartureCosts.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="p-5 h-full text-center">
                      <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-accent">
                          {item.avgPct}%
                        </span>
                      </div>
                      <h4 className="font-semibold mb-1">{item.category}</h4>
                      <p className="text-sm text-accent font-medium mb-2">
                        {item.range}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 md:p-8">
                  <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-accent" />
                    Replacement Cost by Role Level
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="p-4 rounded-lg bg-muted/30 text-center">
                      <p className="text-sm text-muted-foreground mb-2">
                        Entry Level
                      </p>
                      <p className="text-2xl font-bold text-accent">33-50%</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        of annual salary
                      </p>
                      <p className="text-lg font-semibold mt-2">
                        {formatCurrency(70000 * 0.4)}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Based on $70k salary
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-accent/10 border border-accent/20 text-center">
                      <p className="text-sm text-muted-foreground mb-2">
                        Mid-Level
                      </p>
                      <p className="text-2xl font-bold text-accent">75-100%</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        of annual salary
                      </p>
                      <p className="text-lg font-semibold mt-2">
                        {formatCurrency(100000 * 0.875)}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Based on $100k salary
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/30 text-center">
                      <p className="text-sm text-muted-foreground mb-2">
                        Senior/Executive
                      </p>
                      <p className="text-2xl font-bold text-accent">150-213%</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        of annual salary
                      </p>
                      <p className="text-lg font-semibold mt-2">
                        {formatCurrency(150000 * 1.8)}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Based on $150k salary
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Source: ClearlyRated (33% average, up to 213% for
                    executives), Edwards HR (2025), Harrison HR
                  </p>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Industry Comparison Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <Badge variant="secondary" className="mb-4">
                Industry Benchmarks
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Cost Comparison by Industry
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
                Annual workforce costs per employee (200-499 employee band)
              </p>

              <div className="flex justify-center gap-4 flex-wrap">
                <Select
                  value={selectedIndustry}
                  onValueChange={setSelectedIndustry}
                >
                  <SelectTrigger
                    className="w-[200px]"
                    data-testid="select-filter-industry"
                  >
                    <SelectValue placeholder="Filter by industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Industries</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="professional">
                      Professional Services
                    </SelectItem>
                    <SelectItem value="financial">
                      Financial Services
                    </SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="government">Government</SelectItem>
                    <SelectItem value="retail">Retail & Transport</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </motion.div>

            <div className="max-w-6xl mx-auto overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-3 font-semibold">Industry</th>
                    <th className="text-right p-3 font-semibold text-primary">
                      Absenteeism
                    </th>
                    <th className="text-right p-3 font-semibold text-primary">
                      Presenteeism
                    </th>
                    <th className="text-right p-3 font-semibold text-destructive">
                      Burnout
                    </th>
                    <th className="text-right p-3 font-semibold text-accent">
                      Departures
                    </th>
                    <th className="text-right p-3 font-semibold text-[hsl(var(--chart-3))]">
                      Unfilled
                    </th>
                    <th className="text-right p-3 font-semibold">Total/FTE</th>
                    <th className="text-center p-3 font-semibold">Turnover</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBenchmarks.map((row, index) => (
                    <motion.tr
                      key={row.industry}
                      className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <td className="p-3">
                        <div>
                          <p className="font-medium">{row.industry}</p>
                          <p className="text-xs text-muted-foreground">
                            {row.highlight}
                          </p>
                        </div>
                      </td>
                      <td className="text-right p-3 tabular-nums text-primary">
                        {formatCurrency(row.absenteeism)}
                      </td>
                      <td className="text-right p-3 tabular-nums text-primary">
                        {formatCurrency(row.presenteeism)}
                      </td>
                      <td className="text-right p-3 tabular-nums text-destructive">
                        {formatCurrency(row.burnout)}
                      </td>
                      <td className="text-right p-3 tabular-nums text-accent">
                        {formatCurrency(row.departures)}
                      </td>
                      <td className="text-right p-3 tabular-nums text-[hsl(var(--chart-3))]">
                        {formatCurrency(row.unfilled)}
                      </td>
                      <td className="text-right p-3 tabular-nums font-semibold">
                        {formatCurrency(row.total)}
                      </td>
                      <td className="text-center p-3">
                        <Badge variant="secondary">{row.turnoverRate}</Badge>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-6">
              Source: ABS Employee Earnings and Hours, ABS turnover/vacancy
              rates, Medibank, Foremind, Allianz studies
            </p>
          </div>
        </section>

        {/* Salary Bands Reference */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Average Earnings by Industry
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Full-time adult ordinary earnings (ABS, May 2025)
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-3">
                {salaryBands.map((band, index) => {
                  const maxSalary = salaryBands[0].annual;
                  const percentage = (band.annual / maxSalary) * 100;

                  return (
                    <motion.div
                      key={index}
                      className="flex items-center gap-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <span className="w-56 text-sm truncate">
                        {band.industry}
                      </span>
                      <div className="flex-1 h-6 bg-muted/30 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: index * 0.05 }}
                        />
                      </div>
                      <span className="w-24 text-right text-sm font-medium tabular-nums">
                        {formatCurrency(band.annual)}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Calculate Your Organisation's Impact
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Use our ROI calculator to see how these costs affect your
                organisation and how Everperform can help transform them into
                measurable returns.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/#roi-calculator">
                  <Button
                    size="lg"
                    className="gap-2"
                    data-testid="button-calculate-roi"
                  >
                    Calculate Your ROI
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2"
                    data-testid="button-schedule-demo"
                  >
                    Schedule a Demo
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
