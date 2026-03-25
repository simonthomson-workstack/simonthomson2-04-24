import { Metadata } from "next";
import EventCpaVicMar26 from "@/components/pages/event-cpa-vic-mar26";

export const metadata: Metadata = {
  title:
    "Performance, Wellbeing and Psychosocial Hazards — CPA Australia Conference | Everperform",
  description:
    "Resource hub for Tom Boyd's session at the Rod Blackburn Annual Healesville Conference 2026. Victorian psychosocial safety regulations, compliance frameworks, and practical tools for accounting practices.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EventCpaVicMar26 />;
}
