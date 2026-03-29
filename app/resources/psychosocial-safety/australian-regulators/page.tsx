import { Metadata } from "next";
import AustralianRegulators from "@/components/pages/psychosocial-safety/australian-regulators";

export const metadata: Metadata = {
  title: "Australian Regulators | Psychosocial Safety | Everperform",
  description:
    "Key Australian regulators and authorities addressing psychosocial safety: WorkSafe Victoria, Comcare, Safe Work Australia, and state-based WHS regulators.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/australian-regulators" },
  openGraph: {
    title: "Australian Regulators | Psychosocial Safety | Everperform",
    description: "Key Australian regulators and authorities addressing psychosocial safety: WorkSafe Victoria, Comcare, Safe Work Australia, and state-based WHS regulators.",
  },
};

export default function Page() {
  return <AustralianRegulators />;
}
