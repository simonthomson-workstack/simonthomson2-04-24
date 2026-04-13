import type { Metadata } from "next";
import PartnersExplorers from "@/components/pages/partners-explorers";

export const metadata: Metadata = {
  title: "Explorers Early Learning × Everperform | Workforce Intelligence for Early Childhood Education",
  description:
    "Everperform helps Explorers Early Learning protect educator wellbeing, meet psychosocial safety obligations, and build sustainable workforce performance across 20+ centres.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersExplorers />;
}
