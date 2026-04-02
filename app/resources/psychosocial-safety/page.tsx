import { Metadata } from "next";
import PsychosocialHub from "@/components/pages/psychosocial-safety/hub";

export const metadata: Metadata = {
  title: "Psychosocial Safety Hub",
  description:
    "All the tools you need to ensure your people are safe, and your organisation is compliant with new Psychosocial Safety Hazard regulations.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety" },
  openGraph: {
    title: "Psychosocial Safety Hub | Everperform",
    description:
      "All the tools you need to ensure your people are safe, and your organisation is compliant with new Psychosocial Safety Hazard regulations.",
  },
};

export default function Page() {
  return <PsychosocialHub />;
}
