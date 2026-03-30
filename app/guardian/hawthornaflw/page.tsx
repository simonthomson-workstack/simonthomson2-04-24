import { Metadata } from "next";
import GuardianHawthornAFLW from "@/components/pages/guardian-hawthorn-aflw";

export const metadata: Metadata = {
  title: "Hawthorn AFLW \u2014 Team Health Pulse | Everperform Guardian Program",
  description:
    "A continuous wellbeing safety net for Hawthorn AFLW athletes, staff, and support community.",
  robots: { index: false, follow: false },
};

export default function HawthornAFLWPage() {
  return <GuardianHawthornAFLW />;
}
