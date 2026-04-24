import type { Metadata } from "next";
import PartnersWhgEvedaCoach from "@/components/pages/partners-whg-eveda-everperform-coach";

export const metadata: Metadata = {
  title: "WHG × Eveda × Everperform — Coach Dashboard | Everperform",
  description:
    "Coach dashboard for monitoring Wilson Hammond Group High Performance Professionals participant health metrics and risk patterns.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersWhgEvedaCoach />;
}
