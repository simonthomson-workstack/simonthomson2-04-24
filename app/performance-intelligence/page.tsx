import { Metadata } from "next";
import PerformanceIntelligence from "@/components/pages/performance-intelligence";

export const metadata: Metadata = {
  title: "Performance Intelligence | Everperform",
  description:
    "Everperform connects subjective sentiment data with objective performance data to give every level of management the intelligence to act before small signals become big problems.",
  alternates: { canonical: "https://everperform.com/performance-intelligence" },
  openGraph: {
    title: "Performance Intelligence \u2014 Where Feeling Meets Fact",
  },
};

export default function Page() {
  return <PerformanceIntelligence />;
}
