import { Metadata } from "next";
import AssessmentOverview from "@/components/pages/psychosocial-safety/assessment-overview";

export const metadata: Metadata = {
  title: "Psychosocial Safety Assessment Tools | Psychosocial Safety | Everperform",
  description:
    "Compare global psychosocial safety assessment tools — People at Work, COPSOQ-III, ISO 45003, HSE Management Standards, Guarding Minds at Work, and Everperform's continuous listening approach.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/assessment" },
  openGraph: {
    title: "Psychosocial Safety Assessment Tools | Everperform",
    description:
      "A comprehensive comparison of global psychosocial assessment instruments and why continuous listening outperforms episodic surveys.",
  },
};

export default function Page() {
  return <AssessmentOverview />;
}
