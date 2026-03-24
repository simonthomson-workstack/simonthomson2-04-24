import { Metadata } from "next";
import PartnersForvisMazars from "@/components/pages/partners-forvismazars";

export const metadata: Metadata = {
  title: "Forvis Mazars \u00d7 Everperform | Psychosocial Safety Intelligence",
  description:
    "Forvis Mazars delivers end-to-end psychosocial safety programs powered by real-time AI intelligence from Everperform.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersForvisMazars />;
}
