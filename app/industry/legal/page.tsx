import { Metadata } from "next";
import IndustryLegal from "@/components/pages/industry-legal";

export const metadata: Metadata = {
  title: "Legal Industry | Everperform",
  description: "Workforce intelligence for the legal industry.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <IndustryLegal />;
}
