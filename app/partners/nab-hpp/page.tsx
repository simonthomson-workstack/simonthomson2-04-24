import type { Metadata } from "next";
import PartnersNabHPP from "@/components/pages/partners-nab-hpp";

export const metadata: Metadata = {
  title: "NAB High Performance Professionals | Everperform",
  description:
    "A comprehensive body and mind health intelligence program for NAB's high-value lending professionals and executives.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersNabHPP />;
}
