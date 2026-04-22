import { Metadata } from "next";
import PartnersMarsh from "@/components/pages/partners-marsh";

export const metadata: Metadata = {
  title: "People Risk Intelligence | Everperform × Marsh",
  description: "A strategic briefing on workforce intelligence and people risk — presented by Everperform for Marsh Pacific leadership.",
  robots: { index: false, follow: false },
};

export interface MarshContactProps {
  wadeEmail: string;
  wadeMobile: string;
  wadeLinkedin: string;
  mattEmail: string;
  mattMobile: string;
  mattLinkedin: string;
}

export default function Page() {
  const contact: MarshContactProps = {
    wadeEmail: process.env.NEXT_PUBLIC_WADE_EMAIL || process.env.WADE_EMAIL || "wade.keenan@everperform.com",
    wadeMobile: process.env.NEXT_PUBLIC_WADE_MOBILE || process.env.WADE_MOBILE || "+61 419 599 261",
    wadeLinkedin: process.env.NEXT_PUBLIC_WADE_LINKEDIN || process.env.WADE_LINKEDIN || "https://linkedin.com/in/wadekeenan",
    mattEmail: process.env.NEXT_PUBLIC_MATT_EMAIL || process.env.MATT_EMAIL || "matt.vondermuhll@everperform.com",
    mattMobile: process.env.NEXT_PUBLIC_MATT_MOBILE || process.env.MATT_MOBILE || "+61 409 133 561",
    mattLinkedin: process.env.NEXT_PUBLIC_MATT_LINKEDIN || process.env.MATT_LINKEDIN || "https://linkedin.com/in/mattvondermuhll",
  };
  return <PartnersMarsh contact={contact} />;
}
