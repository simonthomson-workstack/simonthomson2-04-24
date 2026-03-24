import { Metadata } from "next";
import Solutions from "@/components/pages/solutions";

export const metadata: Metadata = {
  title: "Solutions | Everperform",
  description:
    "Everperform solutions for HR leaders, board directors, people managers, and compliance officers. Transform workforce intelligence for your role.",
  alternates: { canonical: "https://everperform.com/solutions" },
  openGraph: {
    title: "Solutions | Everperform",
    description:
      "Built for every leader in your organisation. Find the right solution for HR, compliance, management, and governance.",
  },
};

export default function Page() {
  return <Solutions />;
}
