import { Metadata } from "next";
import PartnersNab from "@/components/pages/partners-nab";

export const metadata: Metadata = {
  title: "Psychosocial Safety at NAB | Everperform",
  description: "Proposed engagement for National Australia Bank — psychosocial hazard diagnostics, continuous monitoring, and data-driven risk intelligence.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersNab />;
}
