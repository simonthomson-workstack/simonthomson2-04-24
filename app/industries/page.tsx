import { Metadata } from "next";
import Industries from "@/components/pages/industries";

export const metadata: Metadata = {
  title: "Industries | Everperform - AI-Powered Workforce Intelligence for Every Sector",
  description:
    "Discover how Everperform serves Healthcare, Financial Services, Manufacturing, Technology, Government, Professional Services, Retail, and Education with tailored workforce intelligence solutions.",
  alternates: { canonical: "https://everperform.com/industries" },
  openGraph: {
    title: "Industries We Serve | Everperform",
    description:
      "From healthcare to education, Everperform delivers AI-powered performance, wellbeing, and compliance intelligence tailored to your industry's unique challenges.",
  },
};

export default function Page() {
  return <Industries />;
}
