import { Metadata } from "next";
import CaseStudies from "@/components/pages/case-studies";

export const metadata: Metadata = {
  title: "Case Studies | Everperform",
  description:
    "See how organisations use Everperform to transform workforce intelligence into measurable outcomes across performance, wellbeing, and compliance.",
  openGraph: {
    title: "Case Studies | Everperform",
    description: "Real results from real organisations using the Everperform platform.",
  },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CaseStudies />;
}
