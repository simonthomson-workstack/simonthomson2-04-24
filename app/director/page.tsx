import { Metadata } from "next";
import Director from "@/components/pages/director";

export const metadata: Metadata = {
  title: "Performance Operating System for Leaders | Everperform",
  description:
    "Turn engagement from a measurement exercise into a performance operating system. Everperform builds culture through individual signals, manager intelligence, and enabled conversations.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Director />;
}
