import { Metadata } from "next";
import Iso45003 from "@/components/pages/psychosocial-safety/assessment-iso45003";

export const metadata: Metadata = {
  title: "ISO 45003 | Assessment Tools | Everperform",
  description: "ISO 45003:2021 — the first international standard for managing psychosocial risks. Framework, assessment approach, and implementation guidance.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/assessment/iso-45003" },
  openGraph: {
    title: "ISO 45003 Standard | Everperform",
    description: "The global standard for psychosocial risk management — framework, assessment, and implementation.",
  },
};

export default function Page() {
  return <Iso45003 />;
}
