import type { Metadata } from "next";
import PartnersWatpacHPP from "@/components/pages/partners-watpac-hpp";

export const metadata: Metadata = {
  title: "Watpac × Eveda HubX × Everperform | High Performance Professionals",
  description:
    "A comprehensive body and mind health intelligence program for Watpac's leaders and high-performing professionals. Powered by Eveda HubX and Everperform.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersWatpacHPP />;
}
