import { Metadata } from "next";
import About from "@/components/pages/about";

export const metadata: Metadata = {
  title: "About Us | Everperform",
  description:
    "Learn about Everperform's mission to create the best signals for organisational trust. Meet our team and discover our values.",
  alternates: { canonical: "https://everperform.com/about" },
  openGraph: {
    title: "About Everperform",
    description:
      "Human sustainability through intelligent performance. Meet the team building the future of workforce intelligence.",
  },
};

export default function Page() {
  return <About />;
}
