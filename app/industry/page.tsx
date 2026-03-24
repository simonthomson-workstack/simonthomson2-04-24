import { Metadata } from "next";
import IndustryLanding from "@/components/pages/industry";

export const metadata: Metadata = {
  title: "Industries | Everperform",
  description:
    "Everperform delivers workforce intelligence tailored to your industry — Legal, Engineering, Healthcare, Construction, and Accounting.",
};

export default function Page() {
  return <IndustryLanding />;
}
