import { Metadata } from "next";
import EliTeams from "@/components/pages/eli-teams";

export const metadata: Metadata = {
  title: "Eli \u2014 Connected Intelligence | Everperform",
  description:
    "Eli integrates disparate data into a connected, personalised high-performance insights and actions platform. From individual to organisation.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EliTeams />;
}
