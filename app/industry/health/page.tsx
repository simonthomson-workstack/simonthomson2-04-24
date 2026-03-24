import { Metadata } from "next";
import IndustryHealth from "@/components/pages/industry-health";

export const metadata: Metadata = {
  title: "Health Industry | Everperform",
  description: "Workforce intelligence for the health industry.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <IndustryHealth />;
}
