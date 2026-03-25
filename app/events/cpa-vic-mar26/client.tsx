"use client";

import dynamic from "next/dynamic";

const EventCpaVicMar26 = dynamic(
  () => import("@/components/pages/event-cpa-vic-mar26"),
  { ssr: false }
);

export default function CpaVicMar26Client() {
  return <EventCpaVicMar26 />;
}
