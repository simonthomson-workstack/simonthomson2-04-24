import { useState } from "react";
import { Link } from "wouter";
import logoIcon from "@assets/image_1770743595788.png";
import { Separator } from "@/components/ui/separator";
import {
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Mail,
  MapPin,
} from "lucide-react";
import posthog from 'posthog-js';
import { FooterEnquiryModal, type EnquiryType } from "./footer-enquiry-modal";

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
    { label: "About Us", href: "/about", enquiryType: null },
    { label: "Careers", href: null, enquiryType: "careers" as EnquiryType },
    { label: "Press", href: null, enquiryType: "press" as EnquiryType },
    { label: "Partners", href: null, enquiryType: "partners" as EnquiryType },
    { label: "Contact", href: null, enquiryType: "contact" as EnquiryType },
    { label: "Security", href: null, enquiryType: "security" as EnquiryType },
  ],
};

export function Footer({ dark = false }: { dark?: boolean }) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>("contact");

  const handleEnquiryClick = (type: EnquiryType) => {
    setEnquiryType(type);
    setEnquiryOpen(true);
    posthog.capture('footer_enquiry_opened', { enquiry_type: type });
  };

  const textMain = dark ? "text-white" : "text-foreground";
  const textMuted = dark ? "text-white/40" : "text-muted-foreground";
  const textHover = dark ? "hover:text-white/80" : "hover:text-foreground";
  const socialHover = dark ? "hover:text-white/70" : "hover:text-primary";

  return (
    <footer className={dark ? "bg-black border-t border-white/10" : "bg-card/80 backdrop-blur-sm border-t border-border/50"}>
      <div className="container px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-6 lg:mb-0">
            <Link
              href="/"
              className="flex items-center gap-3 mb-4"
              data-testid="link-footer-logo"
            >
              <div className="flex items-center gap-2">
                <img src={logoIcon} alt="Everperform" className="h-7 w-7" />
                <span className={`text-xs font-normal tracking-[0.2em] ${textMain} uppercase`}>
                  Everperform
                </span>
              </div>
            </Link>
            <p className={`text-sm ${textMuted} mb-4`}>
              AI-driven performance, wellbeing, and compliance intelligence for
              the modern workforce.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/everperform/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${textMuted} ${socialHover} transition-colors`}
                data-testid="link-linkedin"
                onClick={() => posthog.capture('social_link_clicked', { platform: 'linkedin' })}
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://x.com/everperform"
                target="_blank"
                rel="noopener noreferrer"
                className={`${textMuted} ${socialHover} transition-colors`}
                data-testid="link-twitter"
                onClick={() => posthog.capture('social_link_clicked', { platform: 'twitter' })}
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/everperform/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${textMuted} ${socialHover} transition-colors`}
                data-testid="link-facebook"
                onClick={() => posthog.capture('social_link_clicked', { platform: 'facebook' })}
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/everperform/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${textMuted} ${socialHover} transition-colors`}
                data-testid="link-instagram"
                onClick={() => posthog.capture('social_link_clicked', { platform: 'instagram' })}
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="mailto:sales@everperform.com"
                className={`${textMuted} ${socialHover} transition-colors`}
                data-testid="link-email-footer"
                onClick={() => posthog.capture('email_link_clicked', { location: 'footer' })}
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className={`font-semibold mb-4 ${dark ? "text-white/70" : ""}`}>Platform</h4>
            <ul className="space-y-3">
              {footerLinks.platform.map((link, index) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-sm ${textMuted} ${textHover} transition-colors`}
                    data-testid={`link-footer-platform-${index}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={`font-semibold mb-4 ${dark ? "text-white/70" : ""}`}>Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link, index) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-sm ${textMuted} ${textHover} transition-colors`}
                    data-testid={`link-footer-solutions-${index}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={`font-semibold mb-4 ${dark ? "text-white/70" : ""}`}>Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-sm ${textMuted} ${textHover} transition-colors`}
                    data-testid={`link-footer-resources-${index}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={`font-semibold mb-4 ${dark ? "text-white/70" : ""}`}>Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={link.label}>
                  {link.href ? (
                    <Link
                      href={link.href}
                      className={`text-sm ${textMuted} ${textHover} transition-colors`}
                      data-testid={`link-footer-company-${index}`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleEnquiryClick(link.enquiryType!)}
                      className={`text-sm ${textMuted} ${textHover} transition-colors text-left`}
                      data-testid={`button-footer-${link.enquiryType}`}
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-8 text-sm ${textMuted}`}>
          <div
            className="flex items-center gap-2"
            data-testid="contact-location"
          >
            <MapPin className="h-4 w-4" />
            <span>Melbourne, Australia</span>
          </div>
          <div className="flex items-center gap-2" data-testid="contact-email">
            <Mail className="h-4 w-4" />
            <a
              href="mailto:sales@everperform.com"
              className={`${textHover} transition-colors`}
            >sales@everperform.com</a>
          </div>
        </div>

        <Separator className={`mb-8 ${dark ? "bg-white/10" : ""}`} />

        <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm ${textMuted}`}>
          <p data-testid="text-copyright">
            &copy; {new Date().getFullYear()} Everperform Pty Ltd. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <Link
              href="/privacy"
              className={`${textHover} transition-colors`}
              data-testid="link-privacy"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className={`${textHover} transition-colors`}
              data-testid="link-terms"
            >
              Terms of Service
            </Link>
            <Link
              href="/security"
              className={`${textHover} transition-colors`}
              data-testid="link-security"
            >
              Security
            </Link>
            <Link
              href="/cookies"
              className={`${textHover} transition-colors`}
              data-testid="link-cookies"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>

      <FooterEnquiryModal
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        enquiryType={enquiryType}
      />
    </footer>
  );
}
