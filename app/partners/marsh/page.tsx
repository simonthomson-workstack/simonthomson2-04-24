import { Metadata } from "next";
import PartnersMarsh, { type MarshContactProps } from "@/components/pages/partners-marsh";

export const metadata: Metadata = {
  title: "Workforce Intelligence for Marsh | Everperform Strategic Briefing",
  description: "A strategic briefing on Everperform's workforce intelligence layer for Marsh Pacific leadership.",
  robots: { index: false, follow: false },
};

export default function Page() {
  const contact: MarshContactProps = {
    wadeEmail: process.env.NEXT_PUBLIC_WADE_EMAIL || "",
    wadeMobile: process.env.NEXT_PUBLIC_WADE_MOBILE || "",
    wadeLinkedin: process.env.NEXT_PUBLIC_WADE_LINKEDIN || "",
    mattEmail: process.env.NEXT_PUBLIC_MATT_EMAIL || "",
    mattMobile: process.env.NEXT_PUBLIC_MATT_MOBILE || "",
    mattLinkedin: process.env.NEXT_PUBLIC_MATT_LINKEDIN || "",
  };

  return <PartnersMarsh contact={contact} />;
}
