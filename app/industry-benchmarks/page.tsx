import { Metadata } from "next";
import IndustryBenchmarks from "@/components/pages/industry-benchmarks";

export const metadata: Metadata = {
  title: "Industry Benchmarks - Australian Workforce Statistics | Everperform",
  description:
    "Comprehensive Australian industry benchmarks for performance, wellbeing, and compliance. Real data from ABS, Safe Work Australia, and Everperform analytics.",
  alternates: { canonical: "https://everperform.com/industry-benchmarks" },
};

export default function Page() {
  return <IndustryBenchmarks />;
}
