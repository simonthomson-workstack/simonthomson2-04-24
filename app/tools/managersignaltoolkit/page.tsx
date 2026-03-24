import { Metadata } from "next";
import ToolsManagerSignalToolkit from "@/components/pages/tools-manager-signal-toolkit";

export const metadata: Metadata = {
  title: "Manager's Signal Toolkit | Everperform",
  description:
    "Interactive conversation preparation tool for managers responding to Everperform pulse signals with emotional intelligence.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ToolsManagerSignalToolkit />;
}
