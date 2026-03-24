import { Metadata } from "next";
import SolutionsHR from "@/components/pages/solutions-hr";

export const metadata: Metadata = {
  title: "For HR Professionals | Everperform",
  description:
    "Ensure an excellent employee experience while balancing people priorities and ensuring wellbeing. AI-powered workforce intelligence for strategic HR leaders.",
  alternates: { canonical: "https://everperform.com/solutions/hr" },
  openGraph: {
    title: "For HR Professionals | Everperform",
    description:
      "Transform HR from a support function to a strategic powerhouse with real-time workforce intelligence, predictive analytics, and automated compliance.",
  },
};

export default function Page() {
  return <SolutionsHR />;
}
