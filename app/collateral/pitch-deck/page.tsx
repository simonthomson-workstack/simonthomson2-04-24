import { Metadata } from "next";
import CollateralPitchDeck from "@/components/pages/collateral-pitch-deck";

export const metadata: Metadata = {
  title: "Sales Pitch Deck | Everperform",
  description:
    "Everperform full sales pitch deck \u2014 AI-driven performance, wellbeing, and compliance intelligence.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CollateralPitchDeck />;
}
