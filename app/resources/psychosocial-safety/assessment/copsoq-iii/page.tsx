import { Metadata } from "next";
import CopsoqIII from "@/components/pages/psychosocial-safety/assessment-copsoq";

export const metadata: Metadata = {
  title: "COPSOQ-III | Assessment Tools | Everperform",
  description: "The Copenhagen Psychosocial Questionnaire (COPSOQ-III) — Europe's leading validated psychosocial risk assessment instrument.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/assessment/copsoq-iii" },
  openGraph: {
    title: "COPSOQ-III Assessment | Everperform",
    description: "Europe's validated psychosocial questionnaire — design, coverage, strengths and limitations.",
  },
};

export default function Page() {
  return <CopsoqIII />;
}
