import { Metadata } from "next";
import IndustryAccounting from "@/components/pages/industry-accounting";

export const metadata: Metadata = {
  title: "Accounting Industry | Everperform",
  description: "Workforce intelligence for the accounting industry.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <IndustryAccounting />;
}
