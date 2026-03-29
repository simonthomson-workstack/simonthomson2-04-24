import { Metadata } from "next";
import PeopleAtWork from "@/components/pages/psychosocial-safety/assessment-people-at-work";

export const metadata: Metadata = {
  title: "People at Work Survey | Assessment Tools | Everperform",
  description: "The People at Work psychosocial risk assessment survey — Australia's primary instrument now retired, its legacy, coverage, and limitations.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/assessment/people-at-work" },
  openGraph: {
    title: "People at Work Survey | Everperform",
    description: "Australia's People at Work psychosocial risk assessment — history, coverage, retirement, and what comes next.",
  },
};

export default function Page() {
  return <PeopleAtWork />;
}
