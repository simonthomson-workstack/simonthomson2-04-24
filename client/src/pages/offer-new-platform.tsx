import { motion } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Link } from "wouter";
import { Footer } from "@/components/footer";
import logoIcon from "@assets/image_1770743595788.png";
import {
  ArrowRight,
  Check,
  CheckSquare,
  Sun,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const mailtoLink =
  "mailto:support@everperform.com?subject=Sustainable%20Performance%20Launch%20Offer&body=Hi%20Everperform%20team%2C%0A%0AI%20attended%20the%20Sustainable%20Performance%20event%20on%2026%20November%20and%20would%20like%20to%20claim%20the%20exclusive%20launch%20offer.%0A%0AOrganisation%3A%20%0AName%3A%20%0ARole%3A%20%0A%0AThanks";

const pricingFeatures = [
  "Complete PSH baseline assessment & executive report",
  "PSH risk register with recommended actions",
  "12 months Everperform Core platform access",
  "Full engagement & wellbeing tools suite",
  "Onboarding support from the Everperform team",
];

export default function OfferNewPlatform() {
  usePageMeta({
    title: "Exclusive Launch Offer | Everperform",
    description:
      "Sustainable Performance Launch Offer for event attendees. $1,000/month for PSH assessment and 12 months Everperform Core Platform access.",
    noIndex: true,
  });

  return (
    <div className="bg-[#0a0a1a] text-white min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-[100] px-4 md:px-12 py-4 flex items-center justify-between gap-4 bg-[#0a0a1a]/85 backdrop-blur-xl border-b border-white/[0.06]">
        <Link
          href="/"
          className="flex items-center gap-2 no-underline text-white"
          data-testid="link-offer-logo"
        >
          <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
          <span className="text-xs font-medium tracking-[0.35em] uppercase">
            Everperform
          </span>
        </Link>
        <a href="#claim" data-testid="link-offer-nav-cta">
          <Button
            variant="default"
            className="bg-[#2d2be0] border-[#2d2be0] text-white"
          >
            Claim Offer
          </Button>
        </a>
      </nav>

      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1b1464]/85 via-[#0a0a1a]/70 to-[#2d2be0]/40" />
        <motion.div
          className="relative z-[2] max-w-[1200px] mx-auto px-4 md:px-12 pt-32 pb-20"
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2 bg-white/[0.08] border border-white/[0.15] rounded-full text-xs font-medium tracking-[0.08em] uppercase text-[#00d4aa] mb-8"
            custom={0}
            variants={fadeUp}
            data-testid="badge-event-attendees"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00d4aa] animate-pulse" />
            Exclusive &middot; Event Attendees Only
          </motion.div>

          <motion.h1
            className="font-serif text-[clamp(2.8rem,6vw,5rem)] font-normal leading-[1.1] mb-6"
            custom={1}
            variants={fadeUp}
            data-testid="text-hero-headline"
          >
            Sustainable Performance
            <br />
            <em className="italic text-[#00d4aa]">Launch Offer</em>
          </motion.h1>

          <motion.p
            className="text-[clamp(1rem,2vw,1.25rem)] text-white/70 max-w-[600px] leading-[1.7] mb-10"
            custom={2}
            variants={fadeUp}
            data-testid="text-hero-sub"
          >
            For attendees of our 26 November event &mdash; an exclusive package
            to get your organisation compliant and performing, powered by our new
            V2 platform.
          </motion.p>

          <motion.div
            className="inline-flex items-baseline gap-2 mb-10"
            custom={3}
            variants={fadeUp}
            data-testid="text-hero-price"
          >
            <span className="text-[3.5rem] font-bold tracking-tight">
              $1,000
            </span>
            <span className="text-lg text-white/50">/month for 12 months</span>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-4"
            custom={4}
            variants={fadeUp}
          >
            <a href="#claim" data-testid="link-hero-claim">
              <Button size="lg" className="bg-[#00d4aa] text-[#0a0a1a] border-[#00d4aa] font-semibold">
                Claim Your Offer
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a href="#included" data-testid="link-hero-included">
              <Button
                variant="outline"
                className="border-white/20 text-white bg-transparent"
              >
                See What&rsquo;s Included
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </section>

      <section className="relative py-20 md:py-28 px-4 md:px-12 bg-[#0a0a1a]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="text-xs tracking-[0.2em] uppercase text-[#00d4aa] font-semibold mb-5"
              data-testid="text-context-date"
            >
              26 November 2025
            </div>
            <h2
              className="font-serif text-[clamp(2rem,3.5vw,2.75rem)] font-normal leading-[1.2] mb-6"
              data-testid="text-context-headline"
            >
              The conversation that started it all
            </h2>
            <p className="text-white/[0.65] leading-[1.8] mb-5 text-[0.95rem]">
              At our inaugural{" "}
              <strong className="text-white/90">Sustainable Performance</strong>{" "}
              event, industry leaders, psychologists, and compliance experts came
              together for a critical discussion: how Victorian organisations can
              turn new psychosocial safety laws into a genuine performance
              advantage.
            </p>
            <p className="text-white/[0.65] leading-[1.8] mb-5 text-[0.95rem]">
              The message was clear &mdash; organisations that view this as an
              opportunity to improve how work gets done, rather than just a
              compliance burden, will see the greatest benefits in both
              performance and wellbeing outcomes.
            </p>
            <div
              className="border-l-2 border-[#00d4aa] pl-6 my-8"
              data-testid="text-context-quote"
            >
              <p className="font-serif italic text-lg text-white/80 leading-relaxed">
                &ldquo;The goal is not perfection, but progress.&rdquo;
              </p>
              <cite className="block mt-3 not-italic text-sm text-white/40">
                Shehan Peiris MAPS &mdash; Partner, People Risk at Howden
              </cite>
            </div>
          </motion.div>
          <div />
        </div>
      </section>

      <section
        id="included"
        className="relative py-24 md:py-28 px-4 md:px-12 bg-gradient-to-b from-[#0a0a1a] to-[#0d0d2a]"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-px bg-gradient-to-r from-transparent via-[#2d2be0]/40 to-transparent" />
        <motion.div
          className="text-center max-w-[700px] mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-xs tracking-[0.2em] uppercase text-[#00d4aa] font-semibold mb-5">
            What&rsquo;s Included
          </div>
          <h2
            className="font-serif text-[clamp(2rem,4vw,3rem)] font-normal mb-4"
            data-testid="text-offer-headline"
          >
            Everything you need to start
          </h2>
          <p className="text-white/60 leading-[1.7]">
            A complete package designed to take you from assessment through to
            ongoing compliance and performance management.
          </p>
        </motion.div>

        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            className="bg-white/[0.03] border border-white/[0.07] rounded-md p-8 md:p-10 transition-all"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            data-testid="card-offer-psh"
          >
            <div className="w-12 h-12 rounded-md bg-gradient-to-br from-[#2d2be0] to-[#6c5ce7] flex items-center justify-center mb-6">
              <CheckSquare className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-3">
              Psychosocial Safety Hazard Baseline Assessment
            </h3>
            <p className="text-white/[0.55] leading-[1.7] text-sm mb-4">
              A comprehensive assessment of your organisation&rsquo;s
              psychosocial risk landscape, delivered as a complete diagnostic
              package.
            </p>
            <ul className="space-y-3">
              {[
                "Full PSH baseline assessment across all 17 hazard categories",
                "Executive summary report with risk prioritisation",
                "Detailed PSH risk register tailored to your context",
                "Recommended actions & intervention plan",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-white/[0.65] text-sm"
                >
                  <span className="w-[5px] h-[5px] rounded-full bg-[#00d4aa] flex-shrink-0 mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="bg-white/[0.03] border border-white/[0.07] rounded-md p-8 md:p-10 transition-all"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            data-testid="card-offer-platform"
          >
            <div className="w-12 h-12 rounded-md bg-gradient-to-br from-[#2d2be0] to-[#6c5ce7] flex items-center justify-center mb-6">
              <Sun className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-3">
              12 Months Everperform Core Platform
            </h3>
            <p className="text-white/[0.55] leading-[1.7] text-sm mb-4">
              Ongoing access to our new V2 platform &mdash; AI-enabled
              compliance automation built for sustainable people performance.
            </p>
            <ul className="space-y-3">
              {[
                "Full engagement & wellbeing pulse suite",
                "Transparent (non-anonymous) data for real insights",
                "Performance-wellbeing convergence dashboards",
                "Leading indicator alerts for burnout & psychosocial risk",
                "Compliance tracking & evidence documentation",
                "Manager enablement tools & conversation frameworks",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-white/[0.65] text-sm"
                >
                  <span className="w-[5px] h-[5px] rounded-full bg-[#00d4aa] flex-shrink-0 mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section
        id="claim"
        className="py-20 md:py-24 px-4 md:px-12 bg-[#0a0a1a] text-center"
      >
        <motion.div
          className="max-w-[600px] mx-auto bg-gradient-to-br from-[#2d2be0]/[0.12] to-[#6c5ce7]/[0.06] border border-[#2d2be0]/25 rounded-md p-10 md:p-14 relative overflow-visible"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          data-testid="card-pricing"
        >
          <div className="text-xs tracking-[0.2em] uppercase text-[#00d4aa] font-semibold mb-6">
            Exclusive Launch Pricing
          </div>
          <div className="flex items-baseline justify-center gap-1 mb-2">
            <span className="text-2xl font-semibold text-[#00d4aa]">$</span>
            <span
              className="text-[4.5rem] font-bold tracking-tight leading-none"
              data-testid="text-pricing-amount"
            >
              1,000
            </span>
          </div>
          <div className="text-white/40 mb-8 text-[0.95rem]">
            per month &middot; 12 month commitment
          </div>
          <div className="text-white/50 text-sm mb-8 pb-8 border-b border-white/[0.08]">
            Available exclusively to attendees of the 26 Nov Sustainable
            Performance event. Limited time offer tied to our V2 platform
            launch.
          </div>
          <ul className="text-left space-y-3 mb-10">
            {pricingFeatures.map((feature, i) => (
              <li
                key={i}
                className="flex items-center gap-3 text-white/75 text-sm"
              >
                <Check className="h-[18px] w-[18px] text-[#00d4aa] flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
          <a href={mailtoLink} className="block" data-testid="link-pricing-cta">
            <Button size="lg" className="w-full bg-[#00d4aa] text-[#0a0a1a] border-[#00d4aa] font-bold tracking-wide">
              Claim Your Exclusive Offer
            </Button>
          </a>
          <p className="mt-4 text-sm text-white/40">
            We&rsquo;ll reach out within 24 hours to get you started.
          </p>
        </motion.div>
      </section>

      <section className="py-16 md:py-20 px-4 md:px-12 bg-[#0d0d2a]">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-xs tracking-[0.2em] uppercase text-[#00d4aa] font-semibold mb-5">
              Built for this moment
            </div>
            <h2
              className="font-serif text-2xl font-normal mb-5"
              data-testid="text-proof-headline"
            >
              Compliance meets performance
            </h2>
            <p className="text-white/60 leading-[1.8] text-[0.95rem] mb-4">
              Victorian psychosocial safety laws require organisations to
              proactively identify, assess, and control psychosocial hazards
              &mdash; with fines reaching $330K for individuals and $3.3M for
              organisations.
            </p>
            <p className="text-white/60 leading-[1.8] text-[0.95rem]">
              Everperform&rsquo;s platform converges compliance, wellbeing, and
              performance data so you can meet your legal obligations while
              genuinely improving how your people work and feel. EAPs alone
              don&rsquo;t meet the standard. Our platform does.
            </p>
          </motion.div>
          <div />
        </div>
      </section>

      <section className="py-20 md:py-24 px-4 md:px-12 text-center bg-gradient-to-b from-[#0d0d2a] to-[#0a0a1a]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] mb-4"
            data-testid="text-footer-cta-headline"
          >
            Ready to move from awareness to action?
          </h2>
          <p className="text-white/40 mb-8 text-[0.95rem]">
            This offer is limited to event attendees and won&rsquo;t last
            forever. Start your psychosocial safety journey today.
          </p>
          <a
            href="mailto:support@everperform.com?subject=Sustainable%20Performance%20Launch%20Offer"
            data-testid="link-footer-cta"
          >
            <Button size="lg" className="bg-[#00d4aa] text-[#0a0a1a] border-[#00d4aa] font-semibold">
              Get Started Now
            </Button>
          </a>
          <p className="mt-8 text-white/40 text-sm">
            Questions? Reach us at{" "}
            <a
              href="mailto:support@everperform.com"
              className="text-[#00d4aa] no-underline"
              data-testid="link-footer-email"
            >
              support@everperform.com
            </a>
          </p>
        </motion.div>
      </section>

      <Footer dark />
    </div>
  );
}
