import { Metadata } from "next";
import IndustryConstruction from "@/components/pages/industry-construction";

export const metadata: Metadata = {
  title: "Construction Industry | Everperform",
  description: "Workforce intelligence for the construction industry.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <IndustryConstruction />;
}
