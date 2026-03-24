"use client";

import IndustryPageTemplate from "@/components/industry-page-template";
import { industries } from "@/data/industry-content";

export default function IndustryAccounting() {
  return <IndustryPageTemplate content={industries.accounting} />;
}
