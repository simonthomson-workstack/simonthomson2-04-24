import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle2,
  Heart,
  LineChart,
  Shield,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

/*
 * LANDING PAGE STRUCTURE
 * =====================
 * Section 1: Hero - Full-width bold hero with headline, subhead, CTA
 * Section 2: Trust Bar - Logo strip of trusted companies
 * Section 3: Features Grid - 3-column card grid with key features
 * Section 4: Benefits Section - Two-column layout with visual + text
 * Section 5: Stats Section - Key metrics in a row
 * Section 6: Testimonials - Social proof cards
 * Section 7: CTA Section - Final strong call-to-action
 */

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
    },
  },
  viewport: { once: true },
};

const staggerItem = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

/* ============================================
   SECTION 1: HERO
   - Full-width bold hero with scrolling people columns
   - Strong headline with gradient accent
   - Subhead with value proposition
   - Prominent CTA buttons
   - Parallax scrolling people cards on each side
   ============================================ */
function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const leftColumnY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const rightColumnY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const leftPeople = [
    { initials: "JM", color: "from-amber-400 to-orange-500" },
    { initials: "KL", color: "from-sky-400 to-blue-500" },
    { initials: "RB", color: "from-emerald-400 to-teal-500" },
    { initials: "AT", color: "from-violet-400 to-purple-500" },
    { initials: "NW", color: "from-rose-400 to-pink-500" },
    { initials: "TG", color: "from-cyan-400 to-blue-500" },
  ];

  const rightPeople = [
    { initials: "SW", color: "from-rose-400 to-pink-500" },
    { initials: "YC", color: "from-cyan-400 to-blue-500" },
    { initials: "MP", color: "from-lime-400 to-green-500" },
    { initials: "DK", color: "from-amber-400 to-yellow-500" },
    { initials: "HL", color: "from-indigo-400 to-purple-500" },
    { initials: "BJ", color: "from-teal-400 to-emerald-500" },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-muted/30"
    >
      {/* Left Scrolling Column */}
      <div className="absolute left-4 md:left-12 lg:left-24 top-0 bottom-0 w-24 md:w-32 lg:w-40 hidden md:flex items-center overflow-hidden">
        <motion.div
          style={{ y: leftColumnY }}
          className="flex flex-col gap-4 md:gap-6"
        >
          {[...leftPeople, ...leftPeople].map((person, index) => (
            <motion.div
              key={`left-${index}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-20 h-28 md:w-28 md:h-36 lg:w-32 lg:h-44 rounded-2xl shadow-lg flex items-center justify-center flex-shrink-0"
            >
              <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${person.color} shadow-lg flex items-center justify-center`}>
                <span className="text-white font-bold text-lg md:text-xl lg:text-2xl opacity-80">
                  {person.initials}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Right Scrolling Column */}
      <div className="absolute right-4 md:right-12 lg:right-24 top-0 bottom-0 w-24 md:w-32 lg:w-40 hidden md:flex items-center overflow-hidden">
        <motion.div
          style={{ y: rightColumnY }}
          className="flex flex-col gap-4 md:gap-6"
        >
          {[...rightPeople, ...rightPeople].map((person, index) => (
            <motion.div
              key={`right-${index}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-20 h-28 md:w-28 md:h-36 lg:w-32 lg:h-44 rounded-2xl shadow-lg flex items-center justify-center flex-shrink-0"
            >
              <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${person.color} shadow-lg flex items-center justify-center`}>
                <span className="text-white font-bold text-lg md:text-xl lg:text-2xl opacity-80">
                  {person.initials}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Mobile: Show static floating elements */}
      <div className="absolute inset-0 md:hidden pointer-events-none">
        <div className="absolute top-20 left-4 w-14 h-20 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg opacity-60" />
        <div className="absolute top-32 right-6 w-12 h-16 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 shadow-lg opacity-60" />
        <div className="absolute bottom-32 left-6 w-10 h-14 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 shadow-lg opacity-60" />
        <div className="absolute bottom-20 right-4 w-14 h-18 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 shadow-lg opacity-60" />
      </div>

      {/* Central Content */}
      <div className="container relative px-4 md:px-6 py-20 md:py-32">
        <div className="max-w-2xl mx-auto text-center">
          {/* Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-6 w-16 h-16 rounded-2xl bg-background shadow-lg flex items-center justify-center"
          >
            <Users className="h-8 w-8 text-primary" />
          </motion.div>

          <motion.h1
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            Unite Performance,
            <br />
            <span className="gradient-text">Wellbeing & Compliance</span>
          </motion.h1>

          <motion.p
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10"
          >
            One platform to measure, predict, and improve your workforce outcomes.
            Transform data into actionable insights that drive real results.
          </motion.p>

          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/demo">
              <Button size="lg" className="rounded-full px-8 text-base" data-testid="button-hero-demo">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/solutions">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 text-base"
                data-testid="button-hero-learn"
              >
                Learn More
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   SECTION 2: PEOPLE SOLUTIONS (Secondary Hero)
   - Scrolling people columns on each side (carousel effect)
   - Icon, heading, subtext, CTA in center
   - CoreShift-inspired layout with parallax scroll
   ============================================ */
function PeopleSolutionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftColumnY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rightColumnY = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  const leftPeople = [
    { initials: "JM", color: "from-amber-400 to-orange-500" },
    { initials: "KL", color: "from-sky-400 to-blue-500" },
    { initials: "RB", color: "from-emerald-400 to-teal-500" },
    { initials: "AT", color: "from-violet-400 to-purple-500" },
    { initials: "NW", color: "from-rose-400 to-pink-500" },
    { initials: "TG", color: "from-cyan-400 to-blue-500" },
  ];

  const rightPeople = [
    { initials: "SW", color: "from-rose-400 to-pink-500" },
    { initials: "YC", color: "from-cyan-400 to-blue-500" },
    { initials: "MP", color: "from-lime-400 to-green-500" },
    { initials: "DK", color: "from-amber-400 to-yellow-500" },
    { initials: "HL", color: "from-indigo-400 to-purple-500" },
    { initials: "BJ", color: "from-teal-400 to-emerald-500" },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 relative overflow-hidden bg-muted/30 min-h-[600px] md:min-h-[700px]"
    >
      {/* Left Scrolling Column */}
      <div className="absolute left-4 md:left-12 lg:left-24 top-0 bottom-0 w-24 md:w-32 lg:w-40 hidden md:flex items-center overflow-hidden">
        <motion.div
          style={{ y: leftColumnY }}
          className="flex flex-col gap-4 md:gap-6"
        >
          {[...leftPeople, ...leftPeople].map((person, index) => (
            <div
              key={`left-${index}`}
              className="w-20 h-28 md:w-28 md:h-36 lg:w-32 lg:h-44 rounded-2xl bg-gradient-to-br shadow-lg flex items-center justify-center flex-shrink-0"
              style={{
                backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
              }}
            >
              <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${person.color} shadow-lg flex items-center justify-center`}>
                <span className="text-white font-bold text-lg md:text-xl lg:text-2xl opacity-80">
                  {person.initials}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right Scrolling Column */}
      <div className="absolute right-4 md:right-12 lg:right-24 top-0 bottom-0 w-24 md:w-32 lg:w-40 hidden md:flex items-center overflow-hidden">
        <motion.div
          style={{ y: rightColumnY }}
          className="flex flex-col gap-4 md:gap-6"
        >
          {[...rightPeople, ...rightPeople].map((person, index) => (
            <div
              key={`right-${index}`}
              className="w-20 h-28 md:w-28 md:h-36 lg:w-32 lg:h-44 rounded-2xl shadow-lg flex items-center justify-center flex-shrink-0"
            >
              <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${person.color} shadow-lg flex items-center justify-center`}>
                <span className="text-white font-bold text-lg md:text-xl lg:text-2xl opacity-80">
                  {person.initials}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Mobile: Show static floating elements */}
      <div className="absolute inset-0 md:hidden pointer-events-none">
        <div className="absolute top-8 left-4 w-14 h-20 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg opacity-60" />
        <div className="absolute top-16 right-6 w-12 h-16 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 shadow-lg opacity-60" />
        <div className="absolute bottom-20 left-6 w-10 h-14 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 shadow-lg opacity-60" />
        <div className="absolute bottom-12 right-4 w-14 h-18 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 shadow-lg opacity-60" />
      </div>

      {/* Central Content */}
      <div className="container relative px-4 md:px-6 h-full flex items-center justify-center">
        <motion.div
          {...fadeInUp}
          className="text-center max-w-xl mx-auto py-16"
        >
          {/* Icon */}
          <div className="mx-auto mb-6 w-16 h-16 rounded-2xl bg-background shadow-lg flex items-center justify-center">
            <Users className="h-8 w-8 text-primary" />
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Core HR
            <br />
            solutions
          </h2>

          {/* Subtext */}
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            Streamline HR processes in one centralized platform, enhancing team transparency.
          </p>

          {/* CTA */}
          <Link href="/solutions">
            <Button
              size="lg"
              className="rounded-full px-8"
              data-testid="button-people-solutions-learn"
            >
              Learn more
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================
   SECTION 3: FEATURES GRID
   - 3-column card grid
   - Icon, title, description per card
   - Hover elevation effects
   ============================================ */
function FeaturesGrid() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analytics",
      description:
        "Predictive insights that identify risks and opportunities before they impact your organisation.",
    },
    {
      icon: BarChart3,
      title: "Unified EP Score",
      description:
        "One metric that connects performance, wellbeing, and compliance across all levels.",
    },
    {
      icon: Shield,
      title: "Compliance Automation",
      description:
        "Automated WHS compliance tracking with audit-ready evidence at your fingertips.",
    },
    {
      icon: Heart,
      title: "Wellbeing Monitoring",
      description:
        "Real-time pulse checks and burnout detection to support your people proactively.",
    },
    {
      icon: Target,
      title: "Goal Alignment",
      description:
        "Cascade objectives from board level to individual contributors with full visibility.",
    },
    {
      icon: Zap,
      title: "Instant Insights",
      description:
        "Real-time dashboards and alerts keep you informed and ready to act.",
    },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="container px-4 md:px-6">
        <motion.div {...fadeInUp} className="text-center mb-14">
          <Badge variant="secondary" className="mb-4">
            Platform Features
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Everything you need in{" "}
            <span className="gradient-text">one platform</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive suite of tools designed to transform how you
            understand and support your workforce.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={staggerItem}>
              <Card
                className="p-6 h-full hover-elevate transition-all duration-300"
                data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================
   SECTION 4: BENEFITS SECTION
   - Two-column layout
   - Visual on one side, benefits list on other
   - Alternating layout for visual interest
   ============================================ */
function BenefitsSection() {
  const benefits = [
    "Reduce employee turnover by up to 40%",
    "Cut compliance reporting time by 75%",
    "Identify burnout risks 3 weeks earlier",
    "Improve manager effectiveness scores",
    "Streamline board-level governance",
    "Automate psychosocial risk assessments",
  ];

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual side */}
          <motion.div {...fadeInUp} className="order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-primary/20 via-accent/20 to-primary/10 rounded-3xl flex items-center justify-center">
                <div className="glass-card-elevated p-8 rounded-2xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <TrendingUp className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold">87</div>
                      <div className="text-sm text-muted-foreground">
                        EP Score
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Performance</span>
                      <span className="font-medium">92</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[92%] bg-primary rounded-full" />
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Wellbeing</span>
                      <span className="font-medium">84</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[84%] bg-accent rounded-full" />
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Compliance</span>
                      <span className="font-medium">88</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[88%] bg-green-500 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <Badge variant="secondary" className="mb-4">
              Why Everperform
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Drive measurable impact across your organisation
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our platform delivers tangible results that transform how you
              manage and support your workforce.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-lg">{benefit}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   SECTION 5: STATS SECTION
   - Key metrics in a row
   - Large numbers with labels
   - Gradient text for emphasis
   ============================================ */
function StatsSection() {
  const stats = [
    { value: "50+", label: "Enterprise Customers" },
    { value: "25K+", label: "Employees Supported" },
    { value: "40%", label: "Avg. Turnover Reduction" },
    { value: "98%", label: "Customer Retention" },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="container px-4 md:px-6">
        <motion.div
          {...fadeInUp}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================
   SECTION 6: TESTIMONIALS
   - Social proof cards
   - Quote, author, role, company
   - Grid layout
   ============================================ */
function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "Everperform transformed how we understand our workforce. The AI insights have been game-changing for our leadership team.",
      author: "Sarah Mitchell",
      role: "Chief People Officer",
      company: "Future Advisory",
      initials: "SM",
    },
    {
      quote:
        "The EP Score gives us a single metric to track across our entire organisation. It's become our north star for people decisions.",
      author: "James Chen",
      role: "CEO",
      company: "TechCorp Australia",
      initials: "JC",
    },
    {
      quote:
        "Finally, a platform that connects the dots between performance, wellbeing, and compliance. Our board now has real visibility.",
      author: "Dr. Amanda Ross",
      role: "Board Director",
      company: "Northern Health Group",
      initials: "AR",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container px-4 md:px-6">
        <motion.div {...fadeInUp} className="text-center mb-14">
          <Badge variant="secondary" className="mb-4">
            Customer Stories
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by forward-thinking leaders
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.author} variants={staggerItem}>
              <Card
                className="p-6 h-full"
                data-testid={`card-testimonial-${testimonial.initials.toLowerCase()}`}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-500 text-yellow-500"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm">{testimonial.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================
   SECTION 7: CTA SECTION
   - Final strong call-to-action
   - Gradient background
   - Prominent button
   ============================================ */
function CTASection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container px-4 md:px-6">
        <motion.div
          {...fadeInUp}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-accent p-10 md:p-16 text-center"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Ready to transform your workforce?
            </h2>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8">
              Join leading organisations that trust Everperform to drive
              performance, wellbeing, and compliance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/demo">
                <Button
                  size="lg"
                  variant="secondary"
                  className="rounded-full px-8 text-base"
                  data-testid="button-cta-demo"
                >
                  Request a Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 text-base bg-transparent border-white/30 text-white hover:bg-white/10"
                  data-testid="button-cta-pricing"
                >
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================
   FOOTER
   - Simple footer for the landing page
   ============================================ */
function SimpleFooter() {
  return (
    <footer className="py-8 border-t">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <Users className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-lg">Everperform</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Everperform. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about">
              <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                About
              </span>
            </Link>
            <Link href="/pricing">
              <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </span>
            </Link>
            <Link href="/demo">
              <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================
   MAIN LANDING PAGE COMPONENT
   ============================================ */
export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Section 1: Hero with scrolling people columns */}
        <HeroSection />

        {/* Section 2: Features Grid */}
        <FeaturesGrid />

        {/* Section 3: Benefits Section */}
        <BenefitsSection />

        {/* Section 4: Stats Section */}
        <StatsSection />

        {/* Section 5: Testimonials */}
        <TestimonialsSection />

        {/* Section 6: Final CTA */}
        <CTASection />
      </main>

      {/* Footer */}
      <SimpleFooter />
    </div>
  );
}
