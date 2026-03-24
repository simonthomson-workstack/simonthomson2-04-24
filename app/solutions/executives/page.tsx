import { Metadata } from "next";
import SolutionsExecutives from "@/components/pages/solutions-executives";

export const metadata: Metadata = {
  title: "For Executives & Directors | Everperform",
  description:
    "Sustain performance, build capability, optimise capacity, and ensure strategic success. AI-powered workforce intelligence for CxOs, Partners, and Board Directors.",
  alternates: { canonical: "https://everperform.com/solutions/executives" },
  openGraph: {
    title: "For Executives & Directors | Everperform",
    description:
      "Board-ready workforce intelligence connecting people health to business outcomes. Drive strategic success with predictive analytics and compliance automation.",
  },
};

export default function Page() {
  return <SolutionsExecutives />;
}
