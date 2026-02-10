import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  Building2,
  Rocket,
  Crown,
  UserCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import posthog from "posthog-js";

const plans = [
  {
    name: "Standard",
    audience: "For Boards & Executives",
    description:
      "Provides leadership and HR with a strategic, organisation-wide view. Utilise AI-powered insights to monitor governance, mitigate risk, and proactively shape your culture.",
    annualPrice: 20,
    monthlyPrice: 24,
    icon: Crown,
    popular: false,
    features: [
      "Executive & HR Access",
      "Automated Data Collection",
      "Unlimited Pulse Surveys",
      "Governance-focused Reporting",
      "Benchmark Comparisons",
      "Proactive Actions for Leadership",
    ],
    cta: "Choose Standard",
  },
  {
    name: "Pro",
    audience: "For Team Leaders",
    description:
      "Equips managers with the tools and AI-coaching they need to lead effectively. Turn insights into action with team-level data, guided conversations, and proactive alerts.",
    annualPrice: 30,
    monthlyPrice: 36,
    icon: Rocket,
    popular: true,
    features: [
      "Everything in Standard, plus:",
      "Manager-level Access & Tools",
      "AI Coaching for Managers",
      "Team Conversation Guides",
      "Priority & Task Management",
    ],
    cta: "Choose Pro",
  },
  {
    name: "Pro+",
    audience: "For Team Members",
    description:
      "Empowers every individual with personalised tools and confidential AI-coaching. Enable employees to take ownership of their growth, wellbeing, and performance.",
    annualPrice: 35,
    monthlyPrice: 42,
    icon: UserCheck,
    popular: false,
    features: [
      "Everything in Pro, plus:",
      "Individual Employee Access",
      "Personalised AI Recommendations",
      "Self-improvement Tools",
      "Confidential Personal Insights",
    ],
    cta: "Choose Pro+",
  },
  {
    name: "Enterprise",
    audience: "For Large Scale Clients",
    description:
      "A specialised program for large organisations requiring the highest level of governance, security, and dedicated support.",
    annualPrice: null,
    monthlyPrice: null,
    icon: Building2,
    popular: false,
    features: [
      "Everything in Pro+, plus:",
      "Personalised Program Design",
      "Enterprise-grade Security & SSO",
      "Premium VIP Support",
      "Dedicated Success Manager",
    ],
    cta: "Contact Sales",
  },
];

const faqs = [
  {
    question: "How is pricing calculated?",
    answer:
      "Pricing is per employee profile per month. You can choose monthly or annual billing. Annual billing saves you 20% \u2014 Standard is $20/month (vs $24 monthly), Pro is $30/month (vs $36), and Pro+ is $35/month (vs $42). Enterprise pricing is custom-tailored to your organisation's needs.",
  },
  {
    question: "What's the difference between Standard, Pro, and Pro+?",
    answer:
      "Standard is designed for boards and executives with governance-focused reporting and strategic insights. Pro adds manager-level tools including AI coaching and team conversation guides. Pro+ extends access to every individual employee with personalised AI recommendations and self-improvement tools.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Absolutely. You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle, and we'll prorate any differences.",
  },
  {
    question: "What does the Enterprise plan include?",
    answer:
      "Enterprise includes everything in Pro+, plus personalised program design, enterprise-grade security and SSO, premium VIP support, and a dedicated success manager. Contact us to discuss your requirements.",
  },
  {
    question: "How does the compliance module work?",
    answer:
      "Our compliance features automatically track psychosocial risk indicators, generate audit-ready reports, and provide evidence logging for WHS requirements. All plans include governance-focused reporting, with Enterprise offering the most comprehensive compliance capabilities.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. We're SOC 2 Type II certified, ISO 27001 compliant, and meet GDPR requirements. Data is encrypted in transit and at rest, with role-based access controls and full audit trails. Enterprise plans include additional security features including SSO.",
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  usePageMeta({
    title: "Pricing | Everperform",
    description:
      "Simple, transparent pricing for Everperform. Choose the plan that fits your organisation. All plans include performance, wellbeing, and AI intelligence features.",
    canonical: "https://everperform.com/pricing",
    ogTitle: "Pricing | Everperform",
    ogDescription: "Choose the right plan for your organisation.",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-background to-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <Badge variant="secondary" className="mb-4">
                Pricing
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Simple, transparent pricing
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Choose the plan that fits your organisation. All plans include
                our core performance, wellbeing, and AI intelligence features.
              </p>
              <div
                className="flex items-center justify-center gap-4"
                data-testid="billing-toggle"
              >
                <span
                  className={`text-sm font-medium transition-colors ${!isAnnual ? "text-foreground" : "text-muted-foreground"}`}
                >
                  Monthly
                </span>
                <button
                  onClick={() => setIsAnnual(!isAnnual)}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${isAnnual ? "bg-primary" : "bg-muted-foreground/30"}`}
                  data-testid="button-billing-toggle"
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${isAnnual ? "translate-x-6" : "translate-x-1"}`}
                  />
                </button>
                <span
                  className={`text-sm font-medium transition-colors ${isAnnual ? "text-foreground" : "text-muted-foreground"}`}
                >
                  Annual
                </span>
                {isAnnual && (
                  <Badge variant="secondary" className="text-xs">
                    Save 20%
                  </Badge>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card
                    className={`p-6 h-full flex flex-col relative shadow-soft transition-default ${
                      plan.popular ? "border-primary shadow-lg" : ""
                    }`}
                    data-testid={`pricing-card-${plan.name.toLowerCase()}`}
                  >
                    <div className="h-[52px] mb-3">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h3 className="text-xl font-bold leading-tight">
                          {plan.name}
                        </h3>
                        {plan.popular && (
                          <Badge className="text-xs px-2.5 py-0.5">
                            Popular
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {plan.audience}
                      </p>
                    </div>

                    <div className="h-[72px] mb-6">
                      <p className="text-sm text-muted-foreground line-clamp-4">
                        {plan.description}
                      </p>
                    </div>

                    <div className="h-[64px] mb-4">
                      {plan.annualPrice ? (
                        <>
                          <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-bold">
                              ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            per employee / month
                            {isAnnual ? ", billed annually" : ""}
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="text-4xl font-bold">Custom</div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Let's talk
                          </p>
                        </>
                      )}
                    </div>

                    <ul className="space-y-2.5 flex-grow mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/demo"
                      onClick={() =>
                        posthog.capture("cta_clicked", {
                          cta_name: plan.name.toLowerCase(),
                          location: "pricing_card",
                        })
                      }
                    >
                      <Button
                        className="w-full gap-2"
                        variant={plan.popular ? "default" : "outline"}
                        data-testid={`button-${plan.name.toLowerCase()}-cta`}
                      >
                        {plan.cta}
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="py-12 md:py-16 bg-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Compare all features
              </h2>
              <p className="text-muted-foreground">
                See exactly what's included in each plan
              </p>
            </motion.div>

            <div className="overflow-x-auto">
              <table
                className="w-full max-w-5xl mx-auto"
                data-testid="pricing-comparison-table"
              >
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-4 px-4 font-medium">Feature</th>
                    <th className="text-center py-4 px-4 font-medium">
                      Standard
                    </th>
                    <th className="text-center py-4 px-4 font-medium">Pro</th>
                    <th className="text-center py-4 px-4 font-medium">Pro+</th>
                    <th className="text-center py-4 px-4 font-medium">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      feature: "Executive & HR Access",
                      standard: true,
                      pro: true,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Automated Data Collection",
                      standard: true,
                      pro: true,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Unlimited Pulse Surveys",
                      standard: true,
                      pro: true,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Governance-focused Reporting",
                      standard: true,
                      pro: true,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Benchmark Comparisons",
                      standard: true,
                      pro: true,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Proactive Actions for Leadership",
                      standard: true,
                      pro: true,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Manager-level Access & Tools",
                      standard: false,
                      pro: true,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "AI Coaching for Managers",
                      standard: false,
                      pro: true,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Team Conversation Guides",
                      standard: false,
                      pro: true,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Priority & Task Management",
                      standard: false,
                      pro: true,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Individual Employee Access",
                      standard: false,
                      pro: false,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Personalised AI Recommendations",
                      standard: false,
                      pro: false,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Self-improvement Tools",
                      standard: false,
                      pro: false,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Confidential Personal Insights",
                      standard: false,
                      pro: false,
                      proPlus: true,
                      enterprise: true,
                    },
                    {
                      feature: "Personalised Program Design",
                      standard: false,
                      pro: false,
                      proPlus: false,
                      enterprise: true,
                    },
                    {
                      feature: "Enterprise-grade Security & SSO",
                      standard: false,
                      pro: false,
                      proPlus: false,
                      enterprise: true,
                    },
                    {
                      feature: "Premium VIP Support",
                      standard: false,
                      pro: false,
                      proPlus: false,
                      enterprise: true,
                    },
                    {
                      feature: "Dedicated Success Manager",
                      standard: false,
                      pro: false,
                      proPlus: false,
                      enterprise: true,
                    },
                  ].map((row) => (
                    <tr key={row.feature} className="border-b">
                      <td className="py-3 px-4 text-sm">{row.feature}</td>
                      {(
                        ["standard", "pro", "proPlus", "enterprise"] as const
                      ).map((tier) => (
                        <td
                          key={tier}
                          className="py-3 px-4 text-center text-sm"
                        >
                          {typeof row[tier] === "boolean" ? (
                            row[tier] ? (
                              <CheckCircle2 className="h-4 w-4 text-primary mx-auto" />
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )
                          ) : (
                            row[tier]
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <HelpCircle className="h-5 w-5 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold">
                  Frequently asked questions
                </h2>
              </div>
              <p className="text-muted-foreground">
                Everything you need to know about our pricing
              </p>
            </motion.div>

            <div className="max-w-2xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger
                      className="text-left"
                      data-testid={`faq-trigger-${index}`}
                    >
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to get started?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Book a demo to see how Everperform can transform your workforce
              intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/demo"
                onClick={() =>
                  posthog.capture("cta_clicked", {
                    cta_name: "start_free_trial",
                    location: "pricing_bottom_cta",
                  })
                }
              >
                <Button
                  size="lg"
                  className="gap-2"
                  data-testid="button-pricing-cta"
                >
                  Book a Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link
                href="/demo"
                onClick={() =>
                  posthog.capture("cta_clicked", {
                    cta_name: "contact_sales",
                    location: "pricing_bottom_cta",
                  })
                }
              >
                <Button
                  size="lg"
                  variant="outline"
                  data-testid="button-contact-sales"
                >
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
