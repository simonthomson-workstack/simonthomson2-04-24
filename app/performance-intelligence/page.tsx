import { Metadata } from "next";
import PerformanceIntelligence from "@/components/pages/performance-intelligence";

export const metadata: Metadata = {
  title: "Performance Intelligence",
  description:
    "Where wellbeing and productivity data unite to enable safe and sustainable human performance.",
  alternates: { canonical: "https://everperform.com/performance-intelligence" },
  openGraph: {
    title: "Performance Intelligence | Everperform",
    description:
      "Where wellbeing and productivity data unite to enable safe and sustainable human performance.",
  },
};

export default function Page() {
  return <PerformanceIntelligence />;
}
