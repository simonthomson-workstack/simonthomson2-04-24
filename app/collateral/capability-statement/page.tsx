import { Metadata } from "next";
import CollateralCapabilityStatement from "@/components/pages/collateral-capability-statement";

export const metadata: Metadata = {
  title: "Capability Statement | Everperform",
  description:
    "Everperform Capability Statement \u2014 AI-driven performance, wellbeing, and compliance intelligence platform.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CollateralCapabilityStatement />;
}
