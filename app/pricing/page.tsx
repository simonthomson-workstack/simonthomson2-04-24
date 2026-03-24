import { Metadata } from "next";
import Pricing from "@/components/pages/pricing";

export const metadata: Metadata = {
  title: "Pricing | Everperform",
  description:
    "Simple, transparent pricing for Everperform. Choose the plan that fits your organisation. All plans include performance, wellbeing, and AI intelligence features.",
  alternates: { canonical: "https://everperform.com/pricing" },
  openGraph: {
    title: "Pricing | Everperform",
    description: "Choose the right plan for your organisation.",
  },
};

export default function Page() {
  return <Pricing />;
}
