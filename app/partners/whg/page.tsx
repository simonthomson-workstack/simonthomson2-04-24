import type { Metadata } from "next";
import PartnersWhgDefence from "@/components/pages/partners-whg-defence";

export const metadata: Metadata = {
  title: "Wilson Hammond Group × Everperform | Workforce Intelligence for ADF Program Delivery",
  description:
    "A workforce intelligence and proactive risk-mitigation layer for ADF-related program delivery. Prevention-first psychosocial risk, retention assurance, and program reliability for defence contractors and selected ADF cohorts.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Wilson Hammond Group × Everperform — Workforce Intelligence for Defence",
    description:
      "Prevention-first workforce intelligence for ADF program delivery — protecting people, schedule, capability and reputation.",
    type: "website",
  },
};

export default function Page() {
  return <PartnersWhgDefence />;
}
