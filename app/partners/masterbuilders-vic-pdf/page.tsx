import type { Metadata } from "next";
import PartnersMBVDeck from "@/components/pages/partners-mbv-deck";

export const metadata: Metadata = {
  title: "MBV × Everperform | Presentation Deck",
  description:
    "Master Builders Victoria × Everperform partnership presentation deck. Protecting the people who build our state.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersMBVDeck />;
}
