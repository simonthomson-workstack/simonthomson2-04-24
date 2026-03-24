"use client";

import IndustryPageTemplate from "@/components/industry-page-template";
import { industries } from "@/data/industry-content";

export default function IndustryEngineering() {
  return <IndustryPageTemplate content={industries.engineering} />;
}
