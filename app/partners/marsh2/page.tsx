import { Metadata } from "next";
import PartnersMarsh2 from "@/components/pages/partners-marsh2";

export const metadata: Metadata = {
  title: "People Risk Intelligence | Everperform × Marsh",
  description: "A strategic briefing on workforce intelligence and people risk — presented by Everperform for Marsh Pacific leadership.",
  robots: { index: false, follow: false },
};

export interface Marsh2ContactProps {
  wadeEmail: string;
  wadeMobile: string;
  wadeLinkedin: string;
  mattEmail: string;
  mattMobile: string;
  mattLinkedin: string;
}

export default function Page() {
  const contact: Marsh2ContactProps = {
    wadeEmail: process.env.NEXT_PUBLIC_WADE_EMAIL || process.env.WADE_EMAIL || "",
    wadeMobile: process.env.NEXT_PUBLIC_WADE_MOBILE || process.env.WADE_MOBILE || "",
    wadeLinkedin: process.env.NEXT_PUBLIC_WADE_LINKEDIN || process.env.WADE_LINKEDIN || "",
    mattEmail: process.env.NEXT_PUBLIC_MATT_EMAIL || process.env.MATT_EMAIL || "",
    mattMobile: process.env.NEXT_PUBLIC_MATT_MOBILE || process.env.MATT_MOBILE || "",
    mattLinkedin: process.env.NEXT_PUBLIC_MATT_LINKEDIN || process.env.MATT_LINKEDIN || "",
  };
  return <PartnersMarsh2 contact={contact} />;
}
