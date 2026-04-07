import type { Metadata } from "next";
import PartnersEvedaHPP from "@/components/pages/partners-eveda-hpp";

export const metadata: Metadata = {
  title: "Eveda HubX × Everperform | High Performance Professionals",
  description:
    "A comprehensive body and mind health intelligence program for those who strive in business, sport, and life. Powered by Eveda HubX and Everperform.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersEvedaHPP />;
}
