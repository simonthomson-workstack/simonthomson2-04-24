import type { Metadata } from "next";
import PartnersCnx2HPP from "@/components/pages/partners-cnx2-hpp";

export const metadata: Metadata = {
  title: "CNX2 × Eveda × Everperform | High Performance Professionals",
  description:
    "A comprehensive body and mind health intelligence program for elite sports and business professionals. Powered by CNX2 Sports, Eveda, and Everperform.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PartnersCnx2HPP />;
}
