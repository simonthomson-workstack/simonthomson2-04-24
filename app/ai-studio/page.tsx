import { Metadata } from "next";
import AIStudio from "@/components/pages/ai-studio";

export const metadata: Metadata = {
  title: "AI Studio - Build Automation, Workflows & Agents | Everperform",
  description:
    "Create custom AI automations, intelligent workflows, and autonomous agents with Everperform AI Studio. No-code tools to make your work more efficient and effective.",
  alternates: { canonical: "https://everperform.com/ai-studio" },
};

export default function Page() {
  return <AIStudio />;
}
