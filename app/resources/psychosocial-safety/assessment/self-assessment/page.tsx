import { Metadata } from "next";
import SelfAssessment from "@/components/pages/psychosocial-safety/self-assessment";

export const metadata: Metadata = {
  title: "Psychosocial Safety Compliance Readiness | Self-Assessment | Everperform",
  description:
    "Take a free self-assessment to understand your organisation's psychosocial safety compliance readiness, identify gaps, and get personalised recommendations.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/assessment/self-assessment" },
  openGraph: {
    title: "Psychosocial Safety Compliance Readiness Self-Assessment | Everperform",
    description:
      "Discover where your organisation stands on psychosocial safety compliance. Get personalised risk insights and actionable next steps.",
  },
};

export default function Page() {
  return <SelfAssessment />;
}
