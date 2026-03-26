import { Metadata } from "next";
import PSHComplianceClient from "./client";

export const metadata: Metadata = {
  title: "6 Months On: How Compliant Is Your Business? | Everperform",
  description:
    "Six months since Victoria's psychosocial safety regulations commenced. Get your compliance assessment and exclusive attendee pricing on Everperform.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PSHComplianceClient />;
}
