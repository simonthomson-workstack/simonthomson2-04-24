import { Metadata } from "next";
import OfferPshAccounting from "@/components/pages/offer-psh-accounting";

export const metadata: Metadata = {
  title: "PSH Compliance for Accounting Firms | Everperform",
  description:
    "Australia's new psychosocial safety laws apply to every employer. Everperform gives accounting firms the fastest path to compliance, productivity gains, and talent retention.",
  alternates: { canonical: "https://everperform.com/offer/PSHaccounting/" },
  openGraph: {
    title: "PSH Compliance for Accounting Firms | Everperform",
    description:
      "Get your free 17-factor PSH risk assessment. Compliance, wellbeing & performance \u2014 one platform, sorted.",
  },
};

export default function Page() {
  return <OfferPshAccounting />;
}
