import type { Metadata } from "next";
import PartnersWhgEvedaPerformer from "@/components/pages/partners-whg-eveda-everperform-performer";

export const metadata: Metadata = {
  title: "WHG × Eveda × Everperform — My Health Dashboard | Everperform",
  description:
    "Individual health dashboard for Wilson Hammond Group High Performance Professionals program participants.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersWhgEvedaPerformer />;
}
