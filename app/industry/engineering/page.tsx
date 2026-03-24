import { Metadata } from "next";
import IndustryEngineering from "@/components/pages/industry-engineering";

export const metadata: Metadata = {
  title: "Engineering Industry | Everperform",
  description: "Workforce intelligence for the engineering industry.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <IndustryEngineering />;
}
