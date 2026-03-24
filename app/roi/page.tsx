import { Metadata } from "next";
import ROI from "@/components/pages/roi";

export const metadata: Metadata = {
  title: "ROI - The Business Case for Smarter People Performance | Everperform",
  description:
    "Four dimensions of measurable ROI: Wellbeing & Engagement (21\u00d7), Performance (19\u00d7), Compliance, and Reputation Protection. Evidence-based research from Gallup, HBR, and Safe Work Australia.",
};

export default function Page() {
  return <ROI />;
}
