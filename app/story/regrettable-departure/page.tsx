import type { Metadata } from "next";
import RegrettableDeparture from "@/components/pages/regrettable-departure";

export const metadata: Metadata = {
  title: "Regrettable Departure | Everperform",
  description:
    "See how high performers silently disengage and leave — and how Everperform catches the signals before it's too late.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <RegrettableDeparture />;
}
