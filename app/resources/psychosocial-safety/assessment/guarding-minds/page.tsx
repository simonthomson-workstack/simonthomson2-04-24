import { Metadata } from "next";
import GuardingMinds from "@/components/pages/psychosocial-safety/assessment-guarding-minds";

export const metadata: Metadata = {
  title: "Guarding Minds at Work | Assessment Tools | Everperform",
  description: "Canada's Guarding Minds at Work psychosocial assessment tool — aligned to the National Standard for Psychological Health and Safety.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/assessment/guarding-minds" },
  openGraph: {
    title: "Guarding Minds at Work | Everperform",
    description: "Canada's evidence-based psychosocial assessment aligned to CAN/CSA-Z1003.",
  },
};

export default function Page() {
  return <GuardingMinds />;
}
