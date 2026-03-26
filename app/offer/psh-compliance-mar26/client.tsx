"use client";

import dynamic from "next/dynamic";

const OfferPSHCompliance = dynamic(
  () => import("@/components/pages/offer-psh-compliance"),
  { ssr: false }
);

export default function PSHComplianceClient() {
  return <OfferPSHCompliance />;
}
