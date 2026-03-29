import { Metadata } from "next";
import Wpai from "@/components/pages/psychosocial-safety/assessment-wpai";

export const metadata: Metadata = {
  title: "Work Positive Audit & Improvement | Assessment Tools | Everperform",
  description: "Scotland/Ireland's Work Positive assessment approach for psychosocial risk management in the workplace.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/assessment/wpai" },
  openGraph: {
    title: "Work Positive Assessment | Everperform",
    description: "The Work Positive approach to psychosocial risk assessment from Scotland and Ireland.",
  },
};

export default function Page() {
  return <Wpai />;
}
