import { Metadata } from "next";
import Partners from "@/components/pages/partners";

export const metadata: Metadata = {
  title: "Partner Program | Everperform - Grow Your Business with AI Workforce Intelligence",
  description:
    "Join the Everperform partner program. Help organizations improve performance, wellbeing, and compliance while growing your consulting or technology business.",
  alternates: { canonical: "https://everperform.com/partners" },
  openGraph: {
    title: "Become an Everperform Partner",
    description:
      "Win more work by helping organizations with AI-powered workforce intelligence. Competitive margins, training, and dedicated support.",
  },
};

export default function Page() {
  return <Partners />;
}
