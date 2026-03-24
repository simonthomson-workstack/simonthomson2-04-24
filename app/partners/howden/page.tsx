import { Metadata } from "next";
import PartnersHowden from "@/components/pages/partners-howden";

export const metadata: Metadata = {
  title: "Howden People Risk Programme | Powered by Everperform",
  description:
    "Specialist people risk advisory and psychosocial safety programmes powered by AI-driven workforce intelligence.",
  openGraph: {
    title: "Howden People Risk \u00d7 Everperform | People Risk Programme",
    description:
      "Specialist people risk advisory and psychosocial safety programmes powered by AI-driven workforce intelligence.",
  },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersHowden />;
}
