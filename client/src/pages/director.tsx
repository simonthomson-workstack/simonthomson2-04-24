import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  ArrowRight,
  ArrowDown,
  TrendingUp,
  Users,
  MessageSquare,
  BarChart3,
  Brain,
  Target,
  Sparkles,
  CheckCircle2,
  DollarSign,
  Heart,
  Shield,
  Zap,
  Calculator,
  FileText,
  Calendar,
  ChevronRight,
  Eye,
  Signal,
  Network,
  Lightbulb,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import { useRef, useEffect, useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 2,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (inView) {
      const startTime = Date.now();
      const animate = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / (duration * 1000), 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.floor(value * easeOut));
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplayValue(value);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const heroStats = [
  { value: "21%", label: "Global engagement rate" },
  { value: "70%", label: "Driven by managers" },
  { value: "$438B", label: "Lost productivity globally" },
  { value: "1:1", label: "One relationship at a time" },
];

const traditionalApproach = [
  { icon: BarChart3, label: "Aggregate Scores", desc: "Company-wide averages that mask individual reality" },
  { icon: Eye, label: "Static Dashboards", desc: "Backward-looking snapshots with no forward signal" },
  { icon: FileText, label: "Action Plans", desc: "Generic programs that sit on shelves" },
];

const signalApproach = [
  { icon: MessageSquare, label: "Real Conversations", desc: "Manager-initiated dialogue guided by individual signals" },
  { icon: Network, label: "Genuine Connections", desc: "Trust built through consistent, personalised check-ins" },
  { icon: Target, label: "Measurable Outcomes", desc: "Visible shifts in engagement, retention, and performance" },
];

const proofPoints = [
  { metric: "$3.05M", label: "Revenue uplift", detail: "275-person professional services firm" },
  { metric: "16.46x", label: "Return on investment", detail: "Measured over 12-month engagement" },
  { metric: "34%", label: "Turnover reduction", detail: "Within first 6 months of deployment" },
  { metric: "2.8x", label: "Manager effectiveness", detail: "Improvement in team conversation quality" },
];

const howItWorksSteps = [
  {
    step: 1,
    title: "Individual Signals",
    desc: "The platform captures real-time signals from each person — not surveys, not scores. Authentic data points that reveal what is actually happening beneath the surface of your organisation.",
    icon: Signal,
    color: "bg-violet-600",
  },
  {
    step: 2,
    title: "Manager Intelligence",
    desc: "Signals are translated into actionable intelligence for each manager. They see who needs attention, what kind of support matters, and when to act — before disengagement becomes departure.",
    icon: Brain,
    color: "bg-emerald-600",
  },
  {
    step: 3,
    title: "Enabled Conversations",
    desc: "Managers are equipped to have the conversations that matter. Not scripted check-ins, but genuine dialogue informed by real signals. This is where engagement is built — one relationship at a time.",
    icon: MessageSquare,
    color: "bg-blue-600",
  },
];

export default function Director() {
  usePageMeta({
    title: "Performance Operating System for Leaders | Everperform",
    description:
      "Turn engagement from a measurement exercise into a performance operating system. Everperform builds culture through individual signals, manager intelligence, and enabled conversations.",
    noIndex: true,
  });

  const [employees, setEmployees] = useState(275);
  const [revenuePerEmployee, setRevenuePerEmployee] = useState(150000);
  const [turnoverRate, setTurnoverRate] = useState(15);

  const turnoverReduction = 0.34;
  const productivityGain = 0.05;
  const regrettableDepartureCost = revenuePerEmployee * 0.75;
  const currentTurnoverCost = employees * (turnoverRate / 100) * regrettableDepartureCost;
  const savedTurnoverCost = currentTurnoverCost * turnoverReduction;
  const productivityUplift = employees * revenuePerEmployee * productivityGain;
  const totalImpact = savedTurnoverCost + productivityUplift;
  const investmentCost = employees * 420;
  const roi = investmentCost > 0 ? totalImpact / investmentCost : 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">

        <section className="py-20 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-10 right-1/4 w-96 h-96 bg-violet-600/30 rounded-full blur-[120px]" />
            <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-emerald-600/20 rounded-full blur-[100px]" />
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              <Badge className="mb-6 bg-violet-600/20 text-violet-300 border-violet-500/30 hover:bg-violet-600/30">
                <Sparkles className="h-3 w-3 mr-1" />
                For CxOs & Managing Directors
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 text-white leading-tight">
                Your engagement survey measures culture.{" "}
                <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
                  Everperform builds it.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                The shift from aggregate measurement to individual signal intelligence.
                Stop measuring what already happened. Start enabling what happens next.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {heroStats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4"
                  >
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1" data-testid={`stat-hero-value-${i}`}>
                      {stat.value}
                    </div>
                    <div className="text-xs md:text-sm text-slate-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  size="lg"
                  className="gap-2 bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-600/25"
                  onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                  data-testid="button-director-see-how"
                >
                  See how it works
                  <ArrowDown className="h-4 w-4" />
                </Button>
                <Link href="/demo">
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 border-white/20 text-white hover:bg-white/10"
                    data-testid="button-director-talk"
                  >
                    Talk to us
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28 relative overflow-hidden bg-background">
          <div className="container px-4 md:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="max-w-6xl mx-auto"
            >
              <motion.div variants={fadeIn} className="text-center mb-16">
                <Badge variant="secondary" className="mb-4">
                  <Target className="h-3 w-3 mr-1" />
                  The Problem
                </Badge>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  Top-Down vs{" "}
                  <span className="bg-gradient-to-r from-violet-600 to-emerald-500 bg-clip-text text-transparent">
                    Bottom-Up
                  </span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Best-practice organisations achieve 70% engagement. The global average is 21%.
                  The difference is not the survey. It is the system.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                <motion.div variants={fadeIn}>
                  <div className="mb-6">
                    <Badge variant="outline" className="text-red-600 border-red-200 dark:border-red-800 dark:text-red-400">
                      Traditional Approach
                    </Badge>
                  </div>
                  <div className="space-y-4">
                    {traditionalApproach.map((item, i) => (
                      <Card key={i} className="p-5 border-red-100 dark:border-red-900/30 bg-red-50/50 dark:bg-red-950/20">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/40 flex items-center justify-center shrink-0">
                            <item.icon className="h-5 w-5 text-red-600 dark:text-red-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">{item.label}</h4>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                  <div className="mt-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30">
                    <p className="text-sm text-red-700 dark:text-red-300 text-center font-medium">
                      Surveys produce scores. Scores produce dashboards. Dashboards sit on shelves.
                    </p>
                  </div>
                </motion.div>

                <motion.div variants={fadeIn}>
                  <div className="mb-6">
                    <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-200">
                      Signal Intelligence
                    </Badge>
                  </div>
                  <div className="space-y-4">
                    {signalApproach.map((item, i) => (
                      <Card key={i} className="p-5 border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/50 dark:bg-emerald-950/20">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center shrink-0">
                            <item.icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">{item.label}</h4>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                  <div className="mt-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30">
                    <p className="text-sm text-emerald-700 dark:text-emerald-300 text-center font-medium">
                      Signals produce conversations. Conversations build trust. Trust drives performance.
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28 relative overflow-hidden bg-slate-950">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-1/3 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-20 right-1/3 w-80 h-80 bg-emerald-600/20 rounded-full blur-[100px]" />
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="max-w-6xl mx-auto"
            >
              <motion.div variants={fadeIn} className="text-center mb-16">
                <Badge className="mb-4 bg-emerald-600/20 text-emerald-300 border-emerald-500/30 hover:bg-emerald-600/30">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  The Proof
                </Badge>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">
                  Measurable Impact,{" "}
                  <span className="bg-gradient-to-r from-emerald-400 to-violet-400 bg-clip-text text-transparent">
                    Proven ROI
                  </span>
                </h2>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                  Real results from real organisations. Not projections — evidence.
                </p>
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                {proofPoints.map((point, i) => (
                  <motion.div
                    key={i}
                    variants={fadeIn}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center"
                  >
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2" data-testid={`stat-proof-value-${i}`}>
                      {point.metric}
                    </div>
                    <div className="text-sm font-medium text-emerald-400 mb-1">{point.label}</div>
                    <div className="text-xs text-slate-500">{point.detail}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={fadeIn}>
                <Card className="bg-white/5 backdrop-blur-sm border-white/10 p-8 md:p-10">
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-600/20 border border-violet-500/30 mb-4">
                      <Calculator className="h-4 w-4 text-violet-300" />
                      <span className="text-sm font-medium text-violet-300">ROI Calculator</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      Calculate Your Potential Impact
                    </h3>
                    <p className="text-slate-400 max-w-xl mx-auto">
                      Input your organisation's numbers to see what Everperform could mean for your bottom line.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <Label className="text-slate-300 mb-2 block">
                          Number of Employees: <span className="text-white font-bold">{employees}</span>
                        </Label>
                        <Slider
                          value={[employees]}
                          onValueChange={(v) => setEmployees(v[0])}
                          min={50}
                          max={5000}
                          step={25}
                          className="mt-2"
                          data-testid="slider-employees"
                        />
                      </div>
                      <div>
                        <Label className="text-slate-300 mb-2 block">
                          Average Revenue per Employee: <span className="text-white font-bold">{formatCurrency(revenuePerEmployee)}</span>
                        </Label>
                        <Slider
                          value={[revenuePerEmployee]}
                          onValueChange={(v) => setRevenuePerEmployee(v[0])}
                          min={50000}
                          max={500000}
                          step={5000}
                          className="mt-2"
                          data-testid="slider-revenue"
                        />
                      </div>
                      <div>
                        <Label className="text-slate-300 mb-2 block">
                          Current Turnover Rate: <span className="text-white font-bold">{turnoverRate}%</span>
                        </Label>
                        <Slider
                          value={[turnoverRate]}
                          onValueChange={(v) => setTurnoverRate(v[0])}
                          min={5}
                          max={40}
                          step={1}
                          className="mt-2"
                          data-testid="slider-turnover"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-emerald-600/10 border border-emerald-500/20 rounded-xl p-5">
                        <div className="text-sm text-emerald-400 mb-1">Total Annual Impact</div>
                        <div className="text-3xl md:text-4xl font-bold text-white" data-testid="text-roi-total-impact">
                          {formatCurrency(totalImpact)}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                          <div className="text-xs text-slate-400 mb-1">Turnover Savings</div>
                          <div className="text-lg font-bold text-white" data-testid="text-roi-turnover">
                            {formatCurrency(savedTurnoverCost)}
                          </div>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                          <div className="text-xs text-slate-400 mb-1">Productivity Uplift</div>
                          <div className="text-lg font-bold text-white" data-testid="text-roi-productivity">
                            {formatCurrency(productivityUplift)}
                          </div>
                        </div>
                      </div>
                      <div className="bg-violet-600/10 border border-violet-500/20 rounded-xl p-5 text-center">
                        <div className="text-sm text-violet-400 mb-1">Estimated ROI</div>
                        <div className="text-4xl font-bold text-white" data-testid="text-roi-multiplier">
                          {roi.toFixed(1)}x
                        </div>
                        <div className="text-xs text-slate-500 mt-1">return on platform investment</div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="how-it-works" className="py-20 md:py-28 relative overflow-hidden bg-background">
          <div className="container px-4 md:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="max-w-5xl mx-auto"
            >
              <motion.div variants={fadeIn} className="text-center mb-16">
                <Badge variant="secondary" className="mb-4">
                  <Zap className="h-3 w-3 mr-1" />
                  How It Works
                </Badge>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  From Signal to{" "}
                  <span className="bg-gradient-to-r from-violet-600 to-emerald-500 bg-clip-text text-transparent">
                    Conversation
                  </span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  What a manager sees when they receive a signal about a team member.
                  Not admin setup — the manager experience.
                </p>
              </motion.div>

              <div className="relative">
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-600/0 via-violet-600/40 to-emerald-600/0 transform -translate-x-1/2" />

                {howItWorksSteps.map((step, i) => (
                  <motion.div
                    key={i}
                    variants={fadeIn}
                    className={`relative flex items-center gap-8 mb-12 last:mb-0 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                  >
                    <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 z-10">
                      <div className={`w-14 h-14 rounded-full ${step.color} flex items-center justify-center shadow-lg`}>
                        <step.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    <div className={`flex-1 ${i % 2 === 1 ? "md:text-right" : ""}`}>
                      <Card className="p-6 md:p-8 relative overflow-hidden">
                        <div className="flex md:hidden items-center gap-3 mb-4">
                          <div className={`w-10 h-10 rounded-full ${step.color} flex items-center justify-center`}>
                            <step.icon className="h-5 w-5 text-white" />
                          </div>
                          <span className="text-sm font-medium text-muted-foreground">Step {step.step}</span>
                        </div>
                        <div className="hidden md:block text-sm font-medium text-muted-foreground mb-2">Step {step.step}</div>
                        <h3 className="text-xl md:text-2xl font-bold mb-3">{step.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                      </Card>
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28 relative overflow-hidden bg-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="max-w-5xl mx-auto"
            >
              <motion.div variants={fadeIn} className="text-center mb-12">
                <Badge variant="secondary" className="mb-4">
                  <Lightbulb className="h-3 w-3 mr-1" />
                  The Full Picture
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Performance is only one third of the story.
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Everperform unites three pillars into a single intelligence platform.
                  Share these with your HR leader or board member.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-6">
                <motion.div variants={fadeIn}>
                  <Link href="/solutions/hr">
                    <Card className="group p-8 border-2 border-transparent hover:border-pink-300 dark:hover:border-pink-700 transition-all duration-300 cursor-pointer h-full">
                      <div className="w-12 h-12 rounded-xl bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center mb-4">
                        <Heart className="h-6 w-6 text-pink-600 dark:text-pink-400" />
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                        Wellbeing Intelligence
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Monitor psychosocial risk, prevent burnout, and build a culture where people thrive.
                        The wellbeing signals that predict performance outcomes.
                      </p>
                      <div className="flex items-center gap-1 text-sm font-medium text-pink-600 dark:text-pink-400">
                        Explore wellbeing
                        <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Card>
                  </Link>
                </motion.div>

                <motion.div variants={fadeIn}>
                  <Link href="/product">
                    <Card className="group p-8 border-2 border-transparent hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-300 cursor-pointer h-full">
                      <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mb-4">
                        <Shield className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                        Compliance Assurance
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Automated WHS compliance, psychosocial hazard management, and audit-ready evidence.
                        Reduce personal liability for directors and officers.
                      </p>
                      <div className="flex items-center gap-1 text-sm font-medium text-amber-600 dark:text-amber-400">
                        Explore compliance
                        <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-background to-emerald-600/10" />
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl" />
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.div variants={fadeIn}>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  Ready to build a{" "}
                  <span className="bg-gradient-to-r from-violet-600 to-emerald-500 bg-clip-text text-transparent">
                    performance operating system
                  </span>?
                </h2>
                <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
                  Not a demo. Not a sales call. A 20-minute strategic briefing on how
                  signal intelligence transforms engagement from measurement to action.
                </p>
              </motion.div>

              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
                <Link href="/demo">
                  <Button
                    size="lg"
                    className="gap-2 bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-600/25 w-full sm:w-auto"
                    data-testid="button-director-cta-briefing"
                  >
                    <Calendar className="h-4 w-4" />
                    Book a 20-Minute Strategic Briefing
                  </Button>
                </Link>
                <Link href="/case-studies">
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 w-full sm:w-auto"
                    data-testid="button-director-cta-results"
                  >
                    <BarChart3 className="h-4 w-4" />
                    See Our Latest Client Results
                  </Button>
                </Link>
              </motion.div>

              <motion.div variants={fadeIn}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                  <div className="flex items-center gap-2 justify-center text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    No commitment required
                  </div>
                  <div className="flex items-center gap-2 justify-center text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    CxO-level conversation
                  </div>
                  <div className="flex items-center gap-2 justify-center text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    Custom ROI analysis
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
