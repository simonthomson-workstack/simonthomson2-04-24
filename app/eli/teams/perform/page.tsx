import { Metadata } from "next";
import EliTeamsPerform from "@/components/pages/eli-teams-perform";

export const metadata: Metadata = {
  title: "Teams Perform | Everperform",
  description: "Everperform teams performance dashboard.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EliTeamsPerform />;
}
