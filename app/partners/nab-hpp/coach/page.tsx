import type { Metadata } from "next";
import PartnersNabHPPCoach from "@/components/pages/partners-nab-hpp-coach";

export const metadata: Metadata = {
  title: "NAB HPP — Coach Dashboard | Everperform",
  description:
    "Coach dashboard for monitoring NAB High Performance Professionals participant health metrics and risk patterns.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersNabHPPCoach />;
}
