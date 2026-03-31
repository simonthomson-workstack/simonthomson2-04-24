import { Metadata } from "next";
import ResourcesWorksafe from "@/components/pages/resources-worksafe";

export const metadata: Metadata = {
  title: "WorkSafe Psychosocial Hazards Framework | Resources | Everperform",
  description:
    "Interactive model of the WorkSafe Victoria psychosocial hazards framework. Explore 16 hazards, understand the pathway from exposure to harm, and see how Everperform detects signals, informs managers, and enables action.",
  alternates: { canonical: "https://everperform.com/resources/worksafe" },
  openGraph: {
    title: "WorkSafe Psychosocial Hazards Framework | Everperform",
    description:
      "Interactive model mapping WorkSafe Victoria's 16 psychosocial hazards to Everperform's Detect-Direct-Act continuous intelligence framework.",
  },
};

export default function Page() {
  return <ResourcesWorksafe />;
}
