import { Metadata } from "next";
import GlobalLandscape from "@/components/pages/psychosocial-safety/global-landscape";

export const metadata: Metadata = {
  title: "Global Regulatory Landscape | Psychosocial Safety | Everperform",
  description:
    "Explore psychosocial safety regulations across the UK, Canada, Europe, and emerging markets. Understand the global trend towards workplace psychological health.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/global-landscape" },
  openGraph: {
    title: "Global Regulatory Landscape | Psychosocial Safety | Everperform",
    description: "Explore psychosocial safety regulations across the UK, Canada, Europe, and emerging markets.",
  },
};

export default function Page() {
  return <GlobalLandscape />;
}
