import { Metadata } from "next";
import SolutionsManagers from "@/components/pages/solutions-managers";

export const metadata: Metadata = {
  title: "For Managers | Everperform",
  description:
    "Build the best teams possible while ensuring safety, wellbeing, and quality. AI-powered tools for managers to achieve targets and support their people.",
  alternates: { canonical: "https://everperform.com/solutions/managers" },
  openGraph: {
    title: "For Managers | Everperform",
    description:
      "Daily guidance to build high-performing teams. Real-time insights, early warning alerts, and AI coaching to achieve targets while ensuring wellbeing.",
  },
};

export default function Page() {
  return <SolutionsManagers />;
}
