import { Metadata } from "next";
import WorkforceInsights from "@/components/pages/workforce-insights";

export const metadata: Metadata = {
  title: "Workforce Insights | Everperform",
  description:
    "Explore workforce insights and industry data powered by Everperform's AI-driven performance intelligence platform.",
  alternates: { canonical: "https://everperform.com/workforce-insights" },
};

export default function Page() {
  return <WorkforceInsights />;
}
