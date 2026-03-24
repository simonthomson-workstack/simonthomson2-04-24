import { Metadata } from "next";
import Product from "@/components/pages/product";

export const metadata: Metadata = {
  title: "Product Tour | Everperform",
  description:
    "Explore the Everperform platform: Heatmap, Pulse surveys, AI Insights, Inbox actions, and Performance intelligence that combines subjective and objective data.",
  alternates: { canonical: "https://everperform.com/product" },
};

export default function Page() {
  return <Product />;
}
