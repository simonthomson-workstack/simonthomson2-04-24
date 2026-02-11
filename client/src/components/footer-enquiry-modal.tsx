import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Mail, MapPin, CheckCircle2, Send, AlertCircle } from "lucide-react";
import posthog from "posthog-js";

export type EnquiryType = "careers" | "press" | "partners" | "contact" | "security";

const HUBSPOT_PORTAL_ID = import.meta.env.VITE_HUBSPOT_PORTAL_ID;
const HUBSPOT_FORM_GUID = import.meta.env.VITE_HUBSPOT_FORM_GUID;
const HUBSPOT_REGION = import.meta.env.VITE_HUBSPOT_REGION || "ap1";

const enquiryConfig: Record<EnquiryType, { title: string; description: string }> = {
  careers: {
    title: "Careers Enquiries",
    description: "Interested in joining the Everperform team? We're always looking for talented people who are passionate about transforming workforce intelligence. Tell us about yourself and the type of role you're looking for.",
  },
  press: {
    title: "Press Enquiries",
    description: "For media requests, interviews, or press-related enquiries, please reach out below. We're happy to provide information, quotes, or arrange briefings with our leadership team.",
  },
  partners: {
    title: "Partner Enquiries",
    description: "Interested in partnering with Everperform? Whether you're a consulting firm, technology provider, or reseller, we'd love to explore how we can work together.",
  },
  contact: {
    title: "General Enquiries",
    description: "Have a question about Everperform? Our team is here to help. Reach out and we'll get back to you as soon as possible.",
  },
  security: {
    title: "Security Enquiries",
    description: "For questions about our security practices, data handling, compliance certifications, or to report a security concern, please contact us below.",
  },
};

interface FooterEnquiryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  enquiryType: EnquiryType;
}

export function FooterEnquiryModal({ open, onOpenChange, enquiryType }: FooterEnquiryModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const config = enquiryConfig[enquiryType];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const name = (formData.get("name") as string).trim();
    const email = (formData.get("email") as string).trim();
    const company = (formData.get("company") as string || "").trim();
    const message = (formData.get("message") as string).trim();

    const enquiryTypeMap: Record<EnquiryType, string> = {
      careers: "careers_enquiry",
      press: "press_enquiry",
      partners: "partner_enquiry",
      contact: "contact_enquiry",
      security: "security_enquiry",
    };

    const hubspotFields: Array<{ name: string; value: string }> = [
      { name: "firstname", value: name },
      { name: "email", value: email },
      { name: "message", value: message },
      { name: "enquiry_type", value: enquiryTypeMap[enquiryType] },
    ];

    if (company) {
      hubspotFields.push({ name: "company", value: company });
    }

    const hubspotPayload = {
      fields: hubspotFields,
      context: {
        pageUri: window.location.href,
        pageName: document.title,
      },
    };

    try {
      if (!HUBSPOT_PORTAL_ID || !HUBSPOT_FORM_GUID) {
        throw new Error("Form configuration is missing. Please contact support.");
      }

      const regionPrefix = HUBSPOT_REGION && HUBSPOT_REGION !== "na1" ? `-${HUBSPOT_REGION}` : "";
      const hubspotUrl = `https://api${regionPrefix}.hubspot.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_GUID}`;

      const res = await fetch(hubspotUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(hubspotPayload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        const errorMsg = body?.errors?.[0]?.message || body?.message || "Failed to send enquiry";
        throw new Error(errorMsg);
      }

      posthog.capture("footer_enquiry_submitted", {
        enquiry_type: enquiryType,
        has_company: !!company,
        status: "success",
      });

      setSending(false);
      setSubmitted(true);
    } catch (err) {
      posthog.capture("footer_enquiry_submitted", {
        enquiry_type: enquiryType,
        status: "error",
      });

      setSending(false);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  const handleClose = (value: boolean) => {
    onOpenChange(value);
    if (!value) {
      setTimeout(() => {
        setSubmitted(false);
        setError(null);
      }, 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg" data-testid="modal-footer-enquiry">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="secondary" data-testid="badge-enquiry-type">{enquiryType.charAt(0).toUpperCase() + enquiryType.slice(1)}</Badge>
          </div>
          <DialogTitle data-testid="text-enquiry-title">{config.title}</DialogTitle>
          <DialogDescription data-testid="text-enquiry-description">
            {config.description}
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="flex flex-col items-center text-center py-8 gap-4" data-testid="enquiry-success">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Enquiry Sent</h3>
              <p className="text-sm text-muted-foreground">
                Thank you for reaching out. Our team will get back to you shortly.
              </p>
            </div>
            <Button variant="outline" onClick={() => handleClose(false)} data-testid="button-enquiry-close">
              Close
            </Button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground border-t pt-4">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a
                  href="mailto:sales@everperform.com"
                  className="hover:text-foreground transition-colors"
                  data-testid="link-enquiry-email"
                >
                  sales@everperform.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                <span data-testid="text-enquiry-location">Melbourne, Australia</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 border-t pt-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-md bg-destructive/10 text-destructive text-sm" data-testid="text-enquiry-error">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="enquiry-name">Name *</Label>
                  <Input
                    id="enquiry-name"
                    name="name"
                    required
                    placeholder="Your name"
                    data-testid="input-enquiry-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="enquiry-company">Company</Label>
                  <Input
                    id="enquiry-company"
                    name="company"
                    placeholder="Company name"
                    data-testid="input-enquiry-company"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="enquiry-email">Email *</Label>
                <Input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  data-testid="input-enquiry-email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="enquiry-message">Message *</Label>
                <Textarea
                  id="enquiry-message"
                  name="message"
                  required
                  placeholder="How can we help?"
                  className="resize-none min-h-[100px]"
                  data-testid="input-enquiry-message"
                />
              </div>

              <Button type="submit" className="w-full gap-2" disabled={sending} data-testid="button-enquiry-submit">
                <Send className="h-4 w-4" />
                {sending ? "Sending..." : "Send Enquiry"}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
