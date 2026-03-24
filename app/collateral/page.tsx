import { Metadata } from "next";
import Collateral from "@/components/pages/collateral";

export const metadata: Metadata = {
  title: "Collateral | Everperform",
  description:
    "Sales and marketing collateral for Everperform \u2014 downloadable, shareable, and editable.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Collateral />;
}
