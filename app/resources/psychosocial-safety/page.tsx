import { Metadata } from "next";
import PsychosocialHub from "@/components/pages/psychosocial-safety/hub";

export const metadata: Metadata = {
  title: "Psychosocial Safety Centre | Resources | Everperform",
  description:
    "Comprehensive resource centre on psychosocial safety in the workplace. Explore regulatory guidance, stakeholder guides, and practical tools for managing psychosocial hazards.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety" },
  openGraph: {
    title: "Psychosocial Safety Centre | Everperform",
    description:
      "Your complete guide to understanding and managing psychosocial hazards in the workplace. Regulatory guidance, stakeholder tools, and the Everperform advantage.",
  },
};

export default function Page() {
  return <PsychosocialHub />;
}
