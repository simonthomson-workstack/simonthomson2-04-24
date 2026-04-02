import { Metadata } from "next";
import Industries from "@/components/pages/industries";

export const metadata: Metadata = {
  title: "Your Industry Solution",
  description:
    "Overview of how Everperform enables performance, wellbeing and compliance in: Legal, Accounting, Health Care, Education, Aged Care, Engineering, Construction, and more.",
  alternates: { canonical: "https://everperform.com/industries" },
  openGraph: {
    title: "Your Industry Solution | Everperform",
    description:
      "Overview of how Everperform enables performance, wellbeing and compliance in: Legal, Accounting, Health Care, Education, Aged Care, Engineering, Construction, and more.",
  },
};

export default function Page() {
  return <Industries />;
}
