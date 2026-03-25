import { Metadata } from "next";
import CpaVicMar26Client from "./client";

export const metadata: Metadata = {
  title:
    "Performance, Wellbeing and Psychosocial Hazards — Post-Event Resources | Everperform × CPA Australia",
  description:
    "Post-event resource hub and exclusive attendee offer from Tom Boyd's session at the Rod Blackburn Annual Healesville Conference 2026. Victorian psychosocial safety regulations, compliance frameworks, and practical tools for accounting practices.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CpaVicMar26Client />;
}
