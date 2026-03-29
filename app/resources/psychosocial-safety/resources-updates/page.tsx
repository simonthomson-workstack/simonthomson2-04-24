import { Metadata } from "next";
import ResourcesUpdates from "@/components/pages/psychosocial-safety/resources-updates";

export const metadata: Metadata = {
  title: "Resources & Updates | Psychosocial Safety | Everperform",
  description:
    "Links to key regulator sites, emerging regulatory updates, important case studies, downloadable posters, and the latest psychosocial safety developments.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/resources-updates" },
  openGraph: {
    title: "Resources & Updates | Psychosocial Safety | Everperform",
    description: "Links to key regulator sites, emerging updates, case studies, and downloadable psychosocial safety resources.",
  },
};

export default function Page() {
  return <ResourcesUpdates />;
}
