import { Metadata } from "next";
import MarshLeadsAdmin from "@/components/pages/marsh-leads-admin";

export const metadata: Metadata = {
  title: "Marsh Leads — Admin | Everperform",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <MarshLeadsAdmin />;
}
