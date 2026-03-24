import { Metadata } from "next";
import Home from "@/components/pages/home";

export const metadata: Metadata = {
  title: "Everperform | AI-Powered Performance, Wellbeing & Compliance Intelligence",
  description:
    "Everperform unites performance, wellbeing, and compliance data into one AI-driven platform. Create the best signals to improve organisational trust.",
  alternates: { canonical: "https://everperform.com" },
  openGraph: {
    title: "Everperform | AI-Powered Workforce Intelligence",
    description:
      "The AI platform uniting Performance, Wellbeing and Compliance. Transform complex human data into adaptive, actionable intelligence.",
  },
};

export default function Page() {
  return <Home />;
}
