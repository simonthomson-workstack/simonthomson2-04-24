import { Metadata } from "next";
import EverperformSolution from "@/components/pages/psychosocial-safety/everperform-solution";

export const metadata: Metadata = {
  title: "Everperform Solution | Psychosocial Safety | Everperform",
  description:
    "Discover how Everperform uniquely detects early signals of psychosocial hazards, mitigates risk through better connection, and pairs wellbeing with performance data.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/everperform-solution" },
  openGraph: {
    title: "Everperform Solution | Psychosocial Safety | Everperform",
    description: "Discover how Everperform detects early signals of psychosocial hazards and pairs wellbeing with performance data.",
  },
};

export default function Page() {
  return <EverperformSolution />;
}
