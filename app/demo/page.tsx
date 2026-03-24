import { Metadata } from "next";
import { Suspense } from "react";
import Demo from "@/components/pages/demo";

export const metadata: Metadata = {
  title: "Try the Demo | Everperform",
  description:
    "Experience Everperform firsthand. Explore our interactive demo and see how our AI-powered platform transforms workforce intelligence.",
  alternates: { canonical: "https://everperform.com/demo" },
  openGraph: {
    title: "Try the Demo | Everperform",
    description: "Experience Everperform in action. Try our interactive demo.",
  },
};

export default function Page() {
  return (
    <Suspense>
      <Demo />
    </Suspense>
  );
}
