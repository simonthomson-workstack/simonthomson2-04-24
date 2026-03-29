import { Metadata } from "next";
import PsychosocialOverview from "@/components/pages/psychosocial-safety/overview";

export const metadata: Metadata = {
  title: "Psychosocial Hazards Overview | Psychosocial Safety | Everperform",
  description:
    "A comprehensive overview of psychosocial hazards in the workplace — definition, critical importance, and the regulatory environment in Australia and globally.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/overview" },
  openGraph: {
    title: "Psychosocial Hazards Overview | Everperform",
    description: "A comprehensive overview of psychosocial hazards in the workplace — definition, critical importance, and the regulatory environment in Australia and globally.",
  },
};

export default function Page() {
  return <PsychosocialOverview />;
}
