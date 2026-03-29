import { Metadata } from "next";
import Stakeholders from "@/components/pages/psychosocial-safety/stakeholders";

export const metadata: Metadata = {
  title: "Stakeholder Guides | Psychosocial Safety | Everperform",
  description:
    "Role-specific guides for employees, managers, senior management, HR leaders, executives, directors, and board members on psychosocial safety responsibilities.",
  alternates: { canonical: "https://everperform.com/resources/psychosocial-safety/stakeholders" },
  openGraph: {
    title: "Stakeholder Guides | Psychosocial Safety | Everperform",
    description: "Role-specific guides for employees, managers, HR leaders, executives, and board members on psychosocial safety.",
  },
};

export default function Page() {
  return <Stakeholders />;
}
