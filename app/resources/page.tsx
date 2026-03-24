import { Metadata } from "next";
import Resources from "@/components/pages/resources";

export const metadata: Metadata = {
  title: "Resources | Everperform",
  description:
    "Explore 140+ curated articles, research papers, legislation, and government resources on performance management, employee wellbeing, workplace compliance, and HR policy.",
  alternates: { canonical: "https://everperform.com/resources" },
  openGraph: {
    title: "Resources | Everperform",
    description:
      "140+ curated resources on workforce intelligence: performance, wellbeing, compliance, and policy from authoritative sources.",
  },
};

export default function Page() {
  return <Resources />;
}
