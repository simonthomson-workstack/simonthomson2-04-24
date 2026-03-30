import { Metadata } from "next";
import Pricing from "@/components/pages/pricing";

export const metadata: Metadata = {
  title: "Pricing — Plans & Packages | Everperform",
  description:
    "Simple, transparent pricing for Everperform. Core, Pro, Pro Plus, and Enterprise plans with AI-powered workforce intelligence, psychosocial compliance, and performance analytics.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://everperform.com/pricing" },
  openGraph: {
    title: "Pricing — Plans & Packages | Everperform",
    description: "Choose the right workforce intelligence plan for your organisation. From $20/user/month.",
    url: "https://everperform.com/pricing",
    siteName: "Everperform",
    type: "website",
    images: [
      {
        url: "https://everperform.com/og-pricing.png",
        width: 1200,
        height: 630,
        alt: "Everperform Pricing Plans",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing — Plans & Packages | Everperform",
    description: "Simple, transparent pricing for AI-powered workforce intelligence. From $20/user/month.",
  },
};

export default function Page() {
  return <Pricing />;
}
