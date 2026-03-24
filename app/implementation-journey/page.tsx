import { Metadata } from "next";
import ImplementationJourney from "@/components/pages/implementation-journey";

export const metadata: Metadata = {
  title: "Implementation Journey | Everperform",
  description:
    "Discover the change management process for deploying Everperform. A visual timeline showing milestones, activities, and stakeholder value across weeks and months.",
  alternates: { canonical: "https://everperform.com/implementation-journey" },
  openGraph: {
    title: "Everperform Implementation Journey",
    description:
      "The roadmap to organizational trust through transparent performance intelligence. See how stakeholders benefit at every stage.",
  },
};

export default function Page() {
  return <ImplementationJourney />;
}
