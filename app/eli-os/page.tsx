import type { Metadata } from "next";
import EliOs from "@/components/pages/eli-os";

export const metadata: Metadata = {
  title: "Eli — A quieter way to look after your people",
  description:
    "Eli is a companion intelligence for Everperform — a quiet, always-on presence that helps your team look after themselves and each other. For directors and leaders who want to mitigate burnout, attrition and psychosocial risk.",
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title: "Eli — A quieter way to look after your people",
    description:
      "A companion intelligence for Everperform. Gentle, in-the-moment cues across Mac, iPhone and Apple Watch.",
    type: "website",
  },
};

export default function Page() {
  return <EliOs />;
}
