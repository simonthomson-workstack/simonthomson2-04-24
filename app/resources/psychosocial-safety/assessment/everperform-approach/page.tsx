import { Metadata } from "next";
import EverperformApproach from "@/components/pages/psychosocial-safety/assessment-everperform";

export const metadata: Metadata = {
  title: "Everperform: Continuous Listening | Assessment Tools | Everperform",
  description: "Why Everperform's transparent continuous listening approach to psychosocial safety assessment outperforms episodic anonymous surveys.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/assessment/everperform-approach" },
  openGraph: {
    title: "Everperform Continuous Listening | Everperform",
    description: "Why continuous, transparent psychosocial safety monitoring beats episodic anonymous surveys every time.",
  },
};

export default function Page() {
  return <EverperformApproach />;
}
