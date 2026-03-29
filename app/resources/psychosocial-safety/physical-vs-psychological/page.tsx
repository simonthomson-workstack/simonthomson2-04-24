import { Metadata } from "next";
import PhysicalVsPsychological from "@/components/pages/psychosocial-safety/physical-vs-psychological";

export const metadata: Metadata = {
  title: "Physical vs Psychological Injuries | Psychosocial Safety | Everperform",
  description:
    "Compare physical and psychological injuries in the workplace. Understand prevalence, cost, recovery time, and regulatory obligations with authoritative data.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/physical-vs-psychological" },
  openGraph: {
    title: "Physical vs Psychological Injuries | Psychosocial Safety | Everperform",
    description: "Compare physical and psychological injuries in the workplace with authoritative data on prevalence, cost, and recovery.",
  },
};

export default function Page() {
  return <PhysicalVsPsychological />;
}
