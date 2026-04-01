import type { Metadata } from "next";
import PartnersMBV from "@/components/pages/partners-mbv";

export const metadata: Metadata = {
  title: "Master Builders Victoria × Everperform | Protecting the People Who Build Our State",
  description:
    "A workforce intelligence partnership to protect the wellbeing, safety, and performance of Victoria's construction workforce. Psychosocial safety compliance, early warning signals, and industry-wide intelligence.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersMBV />;
}
