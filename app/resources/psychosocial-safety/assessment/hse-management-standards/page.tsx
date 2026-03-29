import { Metadata } from "next";
import HseManagementStandards from "@/components/pages/psychosocial-safety/assessment-hse";

export const metadata: Metadata = {
  title: "HSE Management Standards | Assessment Tools | Everperform",
  description: "The UK Health and Safety Executive's Management Standards Indicator Tool for work-related stress assessment.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/assessment/hse-management-standards" },
  openGraph: {
    title: "HSE Management Standards | Everperform",
    description: "The UK's approach to assessing work-related stress through the HSE Management Standards framework.",
  },
};

export default function Page() {
  return <HseManagementStandards />;
}
