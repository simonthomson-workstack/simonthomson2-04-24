import { Metadata } from "next";
import CaseStudyPSHAssessment from "@/components/pages/case-study-psh-assessment";

export const metadata: Metadata = {
  title:
    "PSH Assessment Case Study \u2014 From Risk Exposure to Targeted Action | Everperform",
  description:
    "How a consulting partner used Everperform to deliver a complete psychosocial safety assessment for a 189-employee Australian manufacturer, producing individual-level insights in weeks.",
  openGraph: {
    title: "Case Study: From Risk Exposure to Targeted Action in Weeks | Everperform",
    description:
      "189 employees, 5 states, 16 hazard dimensions \u2014 see how named-response methodology transforms psychosocial safety assessments.",
  },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CaseStudyPSHAssessment />;
}
