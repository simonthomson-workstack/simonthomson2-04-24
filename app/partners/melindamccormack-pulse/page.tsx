import { Metadata } from "next";
import PartnersMelindaMcCormackPulse from "@/components/pages/partners-melindamccormack-pulse";

export const metadata: Metadata = {
  title: "Melinda McCormack × Pulse × Everperform | Leader-Led People Connection",
  description:
    "Melinda McCormack's Pulse program partners with Everperform to help leaders confidently implement actions that better connect their people and transform their organisations.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersMelindaMcCormackPulse />;
}
