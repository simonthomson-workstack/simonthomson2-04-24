import { Metadata } from "next";
import { Suspense } from "react";
import Demo from "@/components/pages/demo";

export const metadata: Metadata = {
  title: "Get in Touch with the Everperform Team",
  description:
    "Our expert helpful team can help you understand how Everperform can enable High Performance Culture, through wellbeing-led performance, safety and compliance.",
  alternates: { canonical: "https://everperform.com/demo" },
  openGraph: {
    title: "Get in Touch | Everperform",
    description:
      "Our expert helpful team can help you understand how Everperform can enable High Performance Culture, through wellbeing-led performance, safety and compliance.",
  },
};

export default function Page() {
  return (
    <Suspense>
      <Demo />
    </Suspense>
  );
}
