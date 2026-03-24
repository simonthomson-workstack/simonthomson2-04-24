import { Metadata } from "next";
import PartnersGPHR from "@/components/pages/partners-gphr";

export const metadata: Metadata = {
  title: "GPHR \u00d7 Everperform | Data-Driven People Insights",
  description:
    "GPHR delivers data-driven wellbeing, engagement, and compliance insights powered by Everperform's intelligence platform.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersGPHR />;
}
