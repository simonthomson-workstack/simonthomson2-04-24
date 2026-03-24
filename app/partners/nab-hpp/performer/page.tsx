import type { Metadata } from "next";
import PartnersNabHPPPerformer from "@/components/pages/partners-nab-hpp-performer";

export const metadata: Metadata = {
  title: "NAB HPP — My Health Dashboard | Everperform",
  description:
    "Individual health dashboard for NAB High Performance Professionals program participants.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersNabHPPPerformer />;
}
