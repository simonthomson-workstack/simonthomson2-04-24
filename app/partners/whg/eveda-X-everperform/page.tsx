import type { Metadata } from "next";
import PartnersWhgEveda from "@/components/pages/partners-whg-eveda-everperform";

export const metadata: Metadata = {
  title: "Wilson Hammond Group × Eveda × Everperform | Everperform",
  description:
    "A comprehensive body and mind health intelligence program for Wilson Hammond Group's high-value professionals and executives.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersWhgEveda />;
}
