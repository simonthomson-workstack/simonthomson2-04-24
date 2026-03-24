import { Metadata } from "next";
import Discover from "@/components/pages/discover";

export const metadata: Metadata = {
  title: "Discover Your Path | Everperform",
  description:
    "Explore workforce intelligence from your unique stakeholder perspective. Choose your role and discover how Performance, Wellbeing, and Compliance connect through the EP Score.",
  alternates: { canonical: "https://everperform.com/discover" },
  openGraph: {
    title: "Discover Your Path to Workforce Intelligence",
    description:
      "An interactive journey through the three pillars of workforce intelligence, tailored to HR Leaders, Board Directors, and People Managers.",
  },
};

export default function Page() {
  return <Discover />;
}
