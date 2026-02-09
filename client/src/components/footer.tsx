import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import posthog from 'posthog-js';

const footerLinks = {
  platform: [
    { label: "Performance Intelligence", href: "/#platform" },
    { label: "Wellbeing Analytics", href: "/#platform" },
    { label: "Compliance Assurance", href: "/#platform" },
    { label: "AI Intelligence Engine", href: "/#platform" },
    { label: "EP Score", href: "/#ep-score" },
    { label: "Integrations", href: "/#integrations" },
    { label: "Discover Your Path", href: "/discover" },
    { label: "Implementation Journey", href: "/implementation-journey" },
  ],
  solutions: [
    { label: "For HR Leaders", href: "/solutions#hr" },
    { label: "For Board Directors", href: "/solutions#board" },
    { label: "For People Managers", href: "/solutions#managers" },
    { label: "For Compliance Officers", href: "/solutions#compliance" },
    { label: "WHS Compliance", href: "/solutions#whs" },
    { label: "Psychosocial Risk", href: "/solutions#psychosocial" },
  ],
  resources: [
    { label: "Blog", href: "/resources#blog" },
    { label: "Case Studies", href: "/resources#case-studies" },
    { label: "Whitepapers", href: "/resources#whitepapers" },
    { label: "Webinars", href: "/resources#webinars" },
    { label: "ROI Calculator", href: "/#roi-calculator" },
    { label: "API Documentation", href: "/resources#api" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/about#careers" },
    { label: "Press", href: "/about#press" },
    { label: "Partners", href: "/partners" },
    { label: "Contact", href: "/demo" },
    { label: "Security", href: "/about#security" },
  ],
};

export function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (emailAddress: string) => {
      return apiRequest("POST", "/api/newsletter", { email: emailAddress });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter"] });
      toast({
        title: "Subscribed!",
        description: "You'll receive our latest insights and updates.",
      });
      setEmail("");
    },
    onError: () => {
      toast({
        title: "Subscription failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    posthog.capture('newsletter_subscribed', { email_domain: email.split('@')[1] });
    mutation.mutate(email);
  };

  return (
    <footer className="bg-card/80 backdrop-blur-sm border-t border-border/50">
      <div className="container px-4 md:px-6 py-12 md:py-16">
        {/* Newsletter Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
          <div className="max-w-md">
            <h3 className="text-xl font-semibold mb-2">
              Stay ahead with workforce intelligence
            </h3>
            <p className="text-muted-foreground">
              Get the latest insights on performance, wellbeing, and compliance
              delivered to your inbox.
            </p>
          </div>
          <form
            onSubmit={handleNewsletterSubmit}
            className="flex gap-2 w-full max-w-md"
          >
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              data-testid="input-newsletter-email"
            />
            <Button
              type="submit"
              disabled={mutation.isPending}
              data-testid="button-newsletter-submit"
            >
              {mutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  Subscribe
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </div>

        <Separator className="mb-12" />

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-6 lg:mb-0">
            <Link
              href="/"
              className="flex items-center gap-3 mb-4"
              data-testid="link-footer-logo"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="footerLogoGradient"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3831FA" />
                    <stop offset="50%" stopColor="#5B55FB" />
                    <stop offset="100%" stopColor="#8380FC" />
                  </linearGradient>
                </defs>
                <circle
                  cx="16"
                  cy="16"
                  r="12"
                  stroke="url(#footerLogoGradient)"
                  strokeWidth="7"
                  fill="none"
                />
              </svg>
              <span className="text-xs font-normal tracking-[0.2em] text-primary dark:text-primary uppercase">
                Everperform
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              AI-driven performance, wellbeing, and compliance intelligence for
              the modern workforce.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/everperform/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-linkedin"
                onClick={() => posthog.capture('social_link_clicked', { platform: 'linkedin' })}
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://x.com/everperform"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-twitter"
                onClick={() => posthog.capture('social_link_clicked', { platform: 'twitter' })}
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/everperform/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-facebook"
                onClick={() => posthog.capture('social_link_clicked', { platform: 'facebook' })}
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/everperform/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-instagram"
                onClick={() => posthog.capture('social_link_clicked', { platform: 'instagram' })}
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="mailto:hello@everperform.com"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-email-footer"
                onClick={() => posthog.capture('email_link_clicked', { location: 'footer' })}
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-3">
              {footerLinks.platform.map((link, index) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-platform-${index}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h4 className="font-semibold mb-4">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link, index) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-solutions-${index}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-resources-${index}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-company-${index}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-8 text-sm text-muted-foreground">
          <div
            className="flex items-center gap-2"
            data-testid="contact-location"
          >
            <MapPin className="h-4 w-4" />
            <span>Sydney, Australia</span>
          </div>
          <div className="flex items-center gap-2" data-testid="contact-email">
            <Mail className="h-4 w-4" />
            <a
              href="mailto:hello@everperform.com"
              className="hover:text-foreground transition-colors"
            >
              hello@everperform.com
            </a>
          </div>
          <div className="flex items-center gap-2" data-testid="contact-phone">
            <Phone className="h-4 w-4" />
            <a
              href="tel:+61290000000"
              className="hover:text-foreground transition-colors"
            >
              +61 2 9000 0000
            </a>
          </div>
        </div>

        <Separator className="mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-muted-foreground">
          <p data-testid="text-copyright">
            &copy; {new Date().getFullYear()} Everperform Pty Ltd. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <Link
              href="/privacy"
              className="hover:text-foreground transition-colors"
              data-testid="link-privacy"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-foreground transition-colors"
              data-testid="link-terms"
            >
              Terms of Service
            </Link>
            <Link
              href="/security"
              className="hover:text-foreground transition-colors"
              data-testid="link-security"
            >
              Security
            </Link>
            <Link
              href="/cookies"
              className="hover:text-foreground transition-colors"
              data-testid="link-cookies"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
