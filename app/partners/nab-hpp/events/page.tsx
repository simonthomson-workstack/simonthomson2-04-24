import type { Metadata } from "next";
import PartnersNabHPPEvents from "@/components/pages/partners-nab-hpp-events";

export const metadata: Metadata = {
  title: "NAB HPP — Events & Experiences | Everperform",
  description:
    "Curated wellness, sport, and lifestyle events for NAB High Performance Professionals program participants.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersNabHPPEvents />;
}
