import { Metadata } from "next";
import EventForvisMazarsRoundtable1 from "@/components/pages/event-forvismazars-roundtable1";

export const metadata: Metadata = {
  title:
    "Invitation | Psychosocial Safety Roundtable \u2014 Forvis Mazars \u00d7 Everperform",
  description:
    "An intimate, facilitated forum for senior leaders ready to navigate the new psychosocial safety landscape \u2014 with clarity, practical tools, and a genuine peer community.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EventForvisMazarsRoundtable1 />;
}
