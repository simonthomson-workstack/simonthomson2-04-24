import { Metadata } from "next";
import CollateralSalesDeck from "@/components/pages/collateral-sales-deck";

export const metadata: Metadata = {
  title: "Sales Overview | Everperform",
  description:
    "Everperform 2-page sales overview \u2014 AI-driven performance, wellbeing, and compliance intelligence.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CollateralSalesDeck />;
}
