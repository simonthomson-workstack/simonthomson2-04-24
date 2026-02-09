import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, ArrowRight, HelpCircle, Building2, Users, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useState } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import posthog from 'posthog-js';

const plans = [
  {
    name: "Starter",
    description: "For growing teams getting started with workforce intelligence",
    monthlyPrice: 12,
    annualPrice: 10,
    icon: Users,
    popular: false,
    features: [
      "Up to 100 employees",
      "EP Score tracking",
      "Basic performance dashboards",
      "Wellbeing pulse surveys",
      "Email support",
      "Standard integrations",
      "Monthly reporting",
      "Team-level insights",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Growth",
    description: "For organisations ready to scale their people intelligence",
    monthlyPrice: 18,
    annualPrice: 15,
    icon: Rocket,
    popular: true,
    features: [
      "Up to 500 employees",
      "Everything in Starter",
      "Advanced AI analytics",
      "Predictive insights",
      "Compliance monitoring",
      "Manager guidance tools",
      "Custom integrations",
      "Priority support",
      "Weekly reporting",
      "API access",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    description: "For large organisations with advanced compliance needs",
    monthlyPrice: null,
    annualPrice: null,
    icon: Building2,
    popular: false,
    features: [
      "Unlimited employees",
      "Everything in Growth",
      "Full WHS compliance suite",
      "Board governance dashboards",
      "Custom AI models",
      "Dedicated success manager",
      "SLA guarantee",
      "On-premise deployment option",
      "SSO & advanced security",
      "Custom reporting",
      "Training & onboarding",
    ],
    cta: "Contact Sales",
  },
];

const faqs = [
  {
    question: "How is pricing calculated?",
    answer: "Pricing is based on the number of active employees in your organisation. We offer volume discounts for larger teams and annual billing saves you 17% compared to monthly billing.",
  },
  {
    question: "What's included in the free trial?",
    answer: "All Growth plan features are available during your 14-day free trial. No credit card required. You'll have full access to the platform and can invite your team to explore the features.",
  },
  {
    question: "Can I change plans later?",
    answer: "Absolutely. You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle, and we'll prorate any differences.",
  },
  {
    question: "What integrations are included?",
    answer: "Starter includes connections to major HRIS and productivity tools. Growth adds custom integrations via our API. Enterprise includes dedicated integration support and custom connectors.",
  },
  {
    question: "How does the compliance module work?",
    answer: "Our compliance features automatically track psychosocial risk indicators, generate audit-ready reports, and provide evidence logging for WHS requirements. Enterprise includes the full compliance suite with board-level governance dashboards.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes. We're SOC 2 Type II certified, ISO 27001 compliant, and meet GDPR requirements. Data is encrypted in transit and at rest, with role-based access controls and full audit trails.",
  },
];

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">("annual");

  usePageMeta({
    title: "Pricing | Everperform",
    description: "Simple, transparent pricing for Everperform. Choose the plan that fits your organisation. All plans include performance, wellbeing, and AI intelligence features.",
    canonical: "https://everperform.com/pricing",
    ogTitle: "Pricing | Everperform",
    ogDescription: "Choose the right plan for your organisation. Start with a 14-day free trial.",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-background to-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <Badge variant="secondary" className="mb-4">Pricing</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Simple, transparent pricing
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Choose the plan that fits your organisation. All plans include our core 
                performance, wellbeing, and AI intelligence features.
              </p>
              
              {/* Billing Toggle */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <Tabs value={billingPeriod} onValueChange={(v) => { posthog.capture('pricing_toggle_changed', { period: v }); setBillingPeriod(v as "monthly" | "annual"); }} className="inline-flex">
                  <TabsList>
                    <TabsTrigger value="monthly" data-testid="tab-monthly">Monthly</TabsTrigger>
                    <TabsTrigger value="annual" data-testid="tab-annual">
                      Annual
                      <Badge variant="secondary" className="ml-2 text-xs">Save 17%</Badge>
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </motion.div>
          </div>
        </section>
        
        {/* Pricing Cards */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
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
                    {plan.popular && (
                      <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                        Most Popular
                      </Badge>
                    )}
                    
                    <div className="mb-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <plan.icon className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{plan.description}</p>
                    </div>
                    
                    <div className="mb-6">
                      {plan.monthlyPrice ? (
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-bold">
                            ${billingPeriod === "annual" ? plan.annualPrice : plan.monthlyPrice}
                          </span>
                          <span className="text-muted-foreground">/employee/month</span>
                        </div>
                      ) : (
                        <div className="text-2xl font-bold">Custom Pricing</div>
                      )}
                      {billingPeriod === "annual" && plan.monthlyPrice && (
                        <p className="text-sm text-muted-foreground mt-1">
                          Billed annually (${plan.annualPrice! * 12}/employee/year)
                        </p>
                      )}
                    </div>
                    
                    <ul className="space-y-3 flex-grow mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Link href="/demo" onClick={() => posthog.capture('pricing_plan_selected', { plan: plan.name, billing_period: billingPeriod, cta: plan.cta })}>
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
              <table className="w-full max-w-4xl mx-auto" data-testid="pricing-comparison-table">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-4 px-4 font-medium">Feature</th>
                    <th className="text-center py-4 px-4 font-medium">Starter</th>
                    <th className="text-center py-4 px-4 font-medium">Growth</th>
                    <th className="text-center py-4 px-4 font-medium">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "EP Score Tracking", starter: true, growth: true, enterprise: true },
                    { feature: "Performance Dashboards", starter: "Basic", growth: "Advanced", enterprise: "Custom" },
                    { feature: "Wellbeing Analytics", starter: true, growth: true, enterprise: true },
                    { feature: "AI Predictive Insights", starter: false, growth: true, enterprise: true },
                    { feature: "Compliance Monitoring", starter: false, growth: "Basic", enterprise: "Full Suite" },
                    { feature: "Manager Guidance", starter: false, growth: true, enterprise: true },
                    { feature: "Board Dashboards", starter: false, growth: false, enterprise: true },
                    { feature: "API Access", starter: false, growth: true, enterprise: true },
                    { feature: "Custom Integrations", starter: false, growth: true, enterprise: true },
                    { feature: "SSO", starter: false, growth: false, enterprise: true },
                    { feature: "Dedicated Support", starter: false, growth: false, enterprise: true },
                  ].map((row) => (
                    <tr key={row.feature} className="border-b">
                      <td className="py-3 px-4 text-sm">{row.feature}</td>
                      <td className="py-3 px-4 text-center text-sm">
                        {typeof row.starter === "boolean" ? (
                          row.starter ? <CheckCircle2 className="h-4 w-4 text-primary mx-auto" /> : <span className="text-muted-foreground">—</span>
                        ) : (
                          row.starter
                        )}
                      </td>
                      <td className="py-3 px-4 text-center text-sm">
                        {typeof row.growth === "boolean" ? (
                          row.growth ? <CheckCircle2 className="h-4 w-4 text-primary mx-auto" /> : <span className="text-muted-foreground">—</span>
                        ) : (
                          row.growth
                        )}
                      </td>
                      <td className="py-3 px-4 text-center text-sm">
                        {typeof row.enterprise === "boolean" ? (
                          row.enterprise ? <CheckCircle2 className="h-4 w-4 text-primary mx-auto" /> : <span className="text-muted-foreground">—</span>
                        ) : (
                          row.enterprise
                        )}
                      </td>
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
                    <AccordionTrigger className="text-left" data-testid={`faq-trigger-${index}`}>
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
              Start your 14-day free trial today. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/demo" onClick={() => posthog.capture('cta_clicked', { cta_name: 'start_free_trial', location: 'pricing_bottom_cta' })}>
                <Button size="lg" className="gap-2" data-testid="button-pricing-cta">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/demo" onClick={() => posthog.capture('cta_clicked', { cta_name: 'contact_sales', location: 'pricing_bottom_cta' })}>
                <Button size="lg" variant="outline" data-testid="button-contact-sales">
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
