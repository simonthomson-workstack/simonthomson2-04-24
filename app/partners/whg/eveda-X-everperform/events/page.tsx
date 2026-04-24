import type { Metadata } from "next";
import PartnersWhgEvedaEvents from "@/components/pages/partners-whg-eveda-everperform-events";

export const metadata: Metadata = {
  title: "WHG × Eveda × Everperform — Events & Experiences | Everperform",
  description:
    "Curated wellness, sport, and lifestyle events for Wilson Hammond Group High Performance Professionals program participants.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersWhgEvedaEvents />;
}
