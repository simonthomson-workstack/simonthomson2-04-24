import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, TrendingUp, Target, ArrowRight, CheckCircle2, Clock, Shield, Sparkles } from "lucide-react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertPshLeadSchema, type InsertPshLead } from "@shared/schema";
import logoIcon from "@assets/image_1770743595788.png";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1500;
    const steps = 60;
    const inc = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += inc;
      if (current >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

function LeadForm({ id, compact = false }: { id: string; compact?: boolean }) {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<InsertPshLead>({
    resolver: zodResolver(insertPshLeadSchema),
    defaultValues: { firstName: "", email: "", source: "PSHaccounting" },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertPshLead) => {
      const res = await apiRequest("POST", "/api/psh-lead", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({ title: "Thank you!", description: "We'll be in touch within 24 hours." });
    },
    onError: () => {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    },
  });

  if (submitted) {
    return (
      <div className={`flex flex-col items-center justify-center gap-4 ${compact ? "py-8" : "py-12"} text-center`}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(108,71,255,0.1)" }}>
          <CheckCircle2 className="h-8 w-8" style={{ color: "#6C47FF" }} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Thank you!</h3>
        <p className="text-gray-600 max-w-sm">We'll be in touch within 24 hours with your free PSH risk assessment details.</p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
      <div>
        <label htmlFor={`${id}-firstname`} className="sr-only">First name</label>
        <input
          {...form.register("firstName")}
          id={`${id}-firstname`}
          placeholder="First name"
          aria-invalid={!!form.formState.errors.firstName}
          aria-describedby={form.formState.errors.firstName ? `${id}-firstname-error` : undefined}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6C47FF]/30 focus:border-[#6C47FF] transition"
          data-testid={`input-${id}-firstname`}
        />
        {form.formState.errors.firstName && (
          <p id={`${id}-firstname-error`} className="text-sm text-red-500 mt-1" role="alert">{form.formState.errors.firstName.message}</p>
        )}
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="sr-only">Work email</label>
        <input
          {...form.register("email")}
          id={`${id}-email`}
          type="email"
          placeholder="Work email"
          aria-invalid={!!form.formState.errors.email}
          aria-describedby={form.formState.errors.email ? `${id}-email-error` : undefined}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6C47FF]/30 focus:border-[#6C47FF] transition"
          data-testid={`input-${id}-email`}
        />
        {form.formState.errors.email && (
          <p id={`${id}-email-error`} className="text-sm text-red-500 mt-1" role="alert">{form.formState.errors.email.message}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={mutation.isPending}
        className="w-full px-6 py-3.5 rounded-lg text-white font-semibold text-[15px] transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        style={{ background: "#6C47FF" }}
        data-testid={`button-${id}-submit`}
      >
        {mutation.isPending ? "Submitting..." : "Get My Free Assessment"}
        {!mutation.isPending && <ArrowRight className="h-4 w-4" />}
      </button>
    </form>
  );
}

const insightCards = [
  {
    icon: AlertTriangle,
    title: "High Performers at Risk",
    description: "Identify your top performers who are struggling to sustain their outputs — before they burn out and leave. Catch the warning signs weeks earlier than traditional methods.",
  },
  {
    icon: TrendingUp,
    title: "Peak Period Impact",
    description: "See exactly how tax time, audit season, and major projects are impacting your team's wellbeing and capacity — in real time, not in hindsight.",
  },
  {
    icon: Target,
    title: "Underperformers Who Need Guidance",
    description: "Spot team members who feel fine but aren't hitting targets — so you can coach them before the gap becomes a performance issue.",
  },
];

const statsData = [
  { value: 19, prefix: "", suffix: "x", label: "ROI (Productivity)", descriptor: "Conservative to accounting methodology" },
  { value: 23, prefix: "", suffix: "%", label: "Productivity Gain", descriptor: "Average across clients" },
  { value: 40, prefix: "~", suffix: "%", label: "Less Regrettable Losses", descriptor: "Retention improvement" },
  { value: 25, prefix: "", suffix: "%", label: "Reduced Absenteeism", descriptor: "Attendance improvement" },
  { value: 30, prefix: "", suffix: "%", label: "Reduced Presenteeism", descriptor: "Performance recovery" },
  { value: 41, prefix: "", suffix: "%", label: "Burnout Prevention", descriptor: "Early detection" },
  { value: 100, prefix: "", suffix: "%", label: "PSH Compliance Ready", descriptor: "Psychosocial safety" },
  { value: 3, prefix: "", suffix: " Weeks", label: "Earlier Risk Detection", descriptor: "Enabling intervention" },
];

const steps = [
  {
    num: "01",
    title: "Assess",
    icon: Shield,
    description: "We run a comprehensive 17-factor PSH risk assessment across your firm — free of charge. You receive a full risk register and detailed report identifying your specific psychosocial hazards and priority areas.",
  },
  {
    num: "02",
    title: "Activate",
    icon: Sparkles,
    description: "Onboard your team onto the Everperform platform. Compliance monitoring, wellbeing tracking, and performance insights are unified in one dashboard — giving leaders real-time visibility into the health and productivity of their teams.",
  },
  {
    num: "03",
    title: "Accelerate",
    icon: TrendingUp,
    description: "Move beyond compliance to a genuinely high-performing, sustainable culture. Identify risks earlier, intervene faster, retain your best people, and unlock the productivity gains that transform your bottom line.",
  },
];

export default function OfferPshAccounting() {
  usePageMeta({
    title: "PSH Compliance for Accounting Firms | Everperform",
    description: "Australia's new psychosocial safety laws apply to every employer. Everperform gives accounting firms the fastest path to compliance, productivity gains, and talent retention.",
    canonical: "https://everperform.com/offer/PSHaccounting/",
    ogTitle: "PSH Compliance for Accounting Firms | Everperform",
    ogDescription: "Get your free 17-factor PSH risk assessment. Compliance, wellbeing & performance — one platform, sorted.",
  });

  const scrollToForm = () => {
    document.getElementById("hero-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#FAFBFE" }}>
      <header className="sticky top-0 z-50 border-b border-gray-100" style={{ background: "rgba(250,251,254,0.92)", backdropFilter: "blur(12px)" }}>
        <div className="container px-4 md:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" data-testid="link-psh-logo">
            <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
            <span className="text-xs font-normal tracking-[0.2em] text-gray-900 uppercase">Everperform</span>
          </Link>
          <button
            onClick={scrollToForm}
            className="px-5 py-2 rounded-lg text-white text-sm font-medium transition-all hover:-translate-y-0.5"
            style={{ background: "#6C47FF" }}
            data-testid="button-header-cta"
          >
            Get Free Assessment
          </button>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse 60% 50% at 10% 20%, rgba(108,71,255,0.08) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 90% 80%, rgba(0,184,173,0.06) 0%, transparent 60%)"
          }} />
          <div className="container px-4 md:px-6 relative">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-medium tracking-[0.1em] uppercase mb-6"
                  style={{ fontFamily: "'DM Mono', monospace", color: "#fff", background: "#6C47FF" }}
                  data-testid="badge-psh-hero"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  For Accounting Firms
                </span>
                <h1 className="text-[36px] md:text-[48px] lg:text-[56px] font-black tracking-[-0.03em] leading-[1.1] text-gray-900 mb-6" data-testid="hero-heading-psh">
                  Compliance, Wellbeing<br className="hidden md:block" /> & Performance.<br />
                  <span style={{ color: "#6C47FF" }}>One Platform. Sorted.</span>
                </h1>
                <p className="text-[17px] md:text-[19px] text-gray-600 leading-relaxed max-w-[540px] mb-4" data-testid="hero-subheadline-psh">
                  Australia's new psychosocial safety laws apply to every employer — including yours.
                  Everperform gives accounting firms the fastest path to compliance, while unlocking
                  the productivity and retention gains that actually move the bottom line.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="rounded-2xl p-6 md:p-8 border border-gray-100"
                style={{ background: "rgba(255,255,255,0.9)", boxShadow: "0 8px 40px rgba(108,71,255,0.08), 0 2px 8px rgba(0,0,0,0.04)" }}
              >
                <p className="text-sm font-semibold text-gray-900 mb-1">Get your free PSH risk assessment</p>
                <p className="text-xs text-gray-500 mb-5">No obligation</p>
                <LeadForm id="hero-form" />
                <p className="text-[11px] text-gray-400 mt-4 leading-relaxed">
                  Free 17-factor PSH risk assessment and risk register included.
                  New customers also qualify for a discounted first 12-month subscription.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24" style={{ background: "#fff" }}>
          <div className="container px-4 md:px-6 max-w-3xl">
            <motion.div {...fadeInUp}>
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.02em] text-gray-900 mb-8" data-testid="heading-problem">
                Your Clients Are Compliant. <span style={{ color: "#6C47FF" }}>Are You?</span>
              </h2>
              <div className="space-y-5 text-[17px] text-gray-600 leading-relaxed">
                <p>
                  Australia's national psychosocial safety regulations now require every employer to
                  identify, assess, and control psychosocial hazards in the workplace. The obligations
                  are clear, the penalties are significant, and accounting firms — with their high-pressure
                  deadlines, long hours, and seasonal workload spikes — sit squarely in the high-risk category.
                </p>
                <p>
                  Most accounting firms we speak to advise their clients on compliance every day, but
                  haven't started on their own PSH obligations. The gap between knowing what's required
                  and actually doing it is where the risk lives — regulatory, reputational, and in the
                  talent you're quietly losing.
                </p>
                <p>
                  This isn't just about avoiding fines. Burnout, presenteeism, and regrettable departures
                  are costing Australian accounting firms millions in lost productivity and replacement costs
                  every year. The firms that act first will have a measurable advantage — in compliance,
                  culture, and commercial performance.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 md:py-24" style={{ background: "#F4F5FA" }}>
          <div className="container px-4 md:px-6">
            <motion.div {...fadeInUp} className="text-center mb-12">
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.02em] text-gray-900 mb-4" data-testid="heading-difference">
                See What Other Platforms <span style={{ color: "#6C47FF" }}>Can't Show You</span>
              </h2>
              <p className="text-[17px] text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Most compliance tools tick a box. Most wellbeing tools measure sentiment. Everperform
                does something neither can do alone — it shows you the relationship between how your
                people are performing and how they're actually doing.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {insightCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-2xl p-6 md:p-8 border border-gray-100"
                  style={{ background: "#fff" }}
                  data-testid={`card-insight-${i}`}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "rgba(108,71,255,0.08)" }}>
                    <card.icon className="h-6 w-6" style={{ color: "#6C47FF" }} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{card.title}</h3>
                  <p className="text-[15px] text-gray-600 leading-relaxed">{card.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              {...fadeInUp}
              className="rounded-2xl p-8 md:p-10 text-center border"
              style={{ background: "linear-gradient(135deg, rgba(108,71,255,0.04), rgba(0,184,173,0.04))", borderColor: "rgba(108,71,255,0.12)" }}
            >
              <p className="text-[18px] md:text-[20px] text-gray-700 leading-relaxed italic max-w-3xl mx-auto" data-testid="text-quote">
                "This unique lens has enabled major accounting firms to find millions of dollars
                worth of hidden productivity and profitability — all whilst ensuring the wellbeing
                and retention of their people."
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-16 md:py-24" style={{ background: "#fff" }}>
          <div className="container px-4 md:px-6">
            <motion.div {...fadeInUp} className="text-center mb-12">
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.02em] text-gray-900 mb-3" data-testid="heading-stats">
                The Numbers Behind <span style={{ color: "#6C47FF" }}>the Platform</span>
              </h2>
              <p className="text-[17px] text-gray-600">Real outcomes from real organisations. Not projections — proof.</p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
              {statsData.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="rounded-2xl p-5 md:p-6 border border-gray-100 text-center"
                  style={{ background: "#FAFBFE" }}
                  data-testid={`stat-psh-${i}`}
                >
                  <div className="text-[32px] md:text-[40px] font-black mb-1" style={{ color: "#6C47FF" }}>
                    <AnimatedNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">{stat.label}</p>
                  <p className="text-xs text-gray-500">{stat.descriptor}</p>
                </motion.div>
              ))}
            </div>

            <motion.p {...fadeInUp} className="text-center text-[16px] text-gray-600 max-w-3xl mx-auto leading-relaxed" data-testid="text-stats-callout">
              19x return on productivity alone — that's before you factor in the cost savings
              from reduced burnout, fewer regrettable departures, lower absenteeism, and recovered
              presenteeism. For a mid-size accounting firm, the impact runs into the millions.
            </motion.p>
          </div>
        </section>

        <section className="py-16 md:py-24" style={{ background: "#F4F5FA" }}>
          <div className="container px-4 md:px-6">
            <motion.div {...fadeInUp} className="text-center mb-14">
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.02em] text-gray-900" data-testid="heading-how-it-works">
                From Compliance Gap to High-Performance Culture <span style={{ color: "#6C47FF" }}>in Three Steps</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative rounded-2xl p-6 md:p-8 border border-gray-100"
                  style={{ background: "#fff" }}
                  data-testid={`step-${step.num}`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-[13px] font-bold tracking-wider uppercase" style={{ color: "#6C47FF" }}>{step.num}</span>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "rgba(108,71,255,0.08)" }}>
                      <step.icon className="h-5 w-5" style={{ color: "#6C47FF" }} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-[15px] text-gray-600 leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24" style={{ background: "#fff" }}>
          <div className="container px-4 md:px-6">
            <motion.div {...fadeInUp} className="text-center mb-12">
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.02em] text-gray-900" data-testid="heading-offer">
                Launch Offer for <span style={{ color: "#6C47FF" }}>Accounting Firms</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl p-6 md:p-8 border border-gray-100 relative overflow-hidden"
                style={{ background: "#FAFBFE" }}
                data-testid="card-offer-free"
              >
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-white mb-5" style={{ background: "#10B981" }}>
                  Free
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-4">PSH Risk Assessment & Report</h3>
                <ul className="space-y-3 mb-8">
                  {[
                    "Full 17-factor psychosocial hazard assessment",
                    "Complete risk register for your firm",
                    "Detailed report with prioritised recommendations",
                    "No obligation, no cost",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] text-gray-600">
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "#10B981" }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={scrollToForm}
                  className="w-full px-6 py-3 rounded-lg text-white font-semibold text-[15px] transition-all hover:-translate-y-0.5 hover:shadow-lg flex items-center justify-center gap-2"
                  style={{ background: "#6C47FF" }}
                  data-testid="button-offer-free"
                >
                  Get Started Free <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl p-6 md:p-8 border relative overflow-hidden"
                style={{ background: "#fff", borderColor: "rgba(108,71,255,0.2)" }}
                data-testid="card-offer-limited"
              >
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-white mb-5" style={{ background: "#6C47FF" }}>
                  Limited
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-4">First 12 Months — Discounted</h3>
                <ul className="space-y-3 mb-8">
                  {[
                    "Full platform access: compliance, wellbeing & performance",
                    "Ongoing PSH compliance monitoring & reporting",
                    "Burnout prevention & early risk detection",
                    "Performance and productivity insights",
                    "Exclusive reduced pricing for new customers",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] text-gray-600">
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "#6C47FF" }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={scrollToForm}
                  className="w-full px-6 py-3 rounded-lg font-semibold text-[15px] transition-all hover:-translate-y-0.5 hover:shadow-lg flex items-center justify-center gap-2 border"
                  style={{ color: "#6C47FF", borderColor: "#6C47FF" }}
                  data-testid="button-offer-limited"
                >
                  Get Started Free <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 relative overflow-hidden" style={{ background: "#0f0d1a" }}>
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(108,71,255,0.15) 0%, transparent 70%)"
          }} />
          <div className="container px-4 md:px-6 relative">
            <motion.div {...fadeInUp} className="text-center mb-10">
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.02em] text-white mb-4" data-testid="heading-final-cta">
                The Firms That Move First Will Lead
              </h2>
              <p className="text-[17px] text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Psychosocial safety compliance is mandatory. The productivity and culture gains
                are a bonus. Start with a free assessment and see what Everperform can do for your firm.
              </p>
            </motion.div>

            <motion.div
              {...fadeInUp}
              className="max-w-md mx-auto rounded-2xl p-6 md:p-8"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <LeadForm id="footer-form" compact />
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-100 py-8" style={{ background: "#FAFBFE" }}>
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2">
              <img src={logoIcon} alt="Everperform" className="h-5 w-5" />
              <span className="text-xs text-gray-500">© 2026 Everperform. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <a href="https://everperform.com/privacy" className="hover:text-gray-600 transition-colors" data-testid="link-privacy">Privacy Policy</a>
              <span>·</span>
              <a href="https://everperform.com/terms" className="hover:text-gray-600 transition-colors" data-testid="link-terms">Terms of Service</a>
              <span>·</span>
              <a href="mailto:sales@everperform.com" className="hover:text-gray-600 transition-colors" data-testid="link-contact-footer">Contact</a>
            </div>
          </div>
          <p className="text-[11px] text-gray-400 mt-4">
            Everperform acknowledges the Traditional Custodians of the lands on which we work.
          </p>
        </div>
      </footer>
    </div>
  );
}
