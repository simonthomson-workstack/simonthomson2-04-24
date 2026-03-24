import { Metadata } from "next";
import Development from "@/components/pages/development";

export const metadata: Metadata = {
  title: "Development Services - Learning, Coaching & Advisory | Everperform",
  description:
    "Transform your workforce with Everperform's development services. Executive coaching, team training, masterclasses, keynote speaking, and strategic advisory for sustainable performance.",
  alternates: { canonical: "https://everperform.com/development" },
};

export default function Page() {
  return <Development />;
}
