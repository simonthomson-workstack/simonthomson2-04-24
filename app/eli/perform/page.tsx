import { Metadata } from "next";
import EliPerform from "@/components/pages/eli-perform";

export const metadata: Metadata = {
  title: "Perform | Everperform",
  description: "Everperform performance dashboard.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EliPerform />;
}
