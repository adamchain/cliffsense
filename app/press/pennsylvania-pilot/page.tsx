import type { Metadata } from "next";
import { MarketingDocument } from "@/components/landing/marketing-document";

export const metadata: Metadata = {
  title: "Bene-Watch opens its Pennsylvania pilot — Bene-Watch",
  description: "Bene-Watch is beta testing with 15 Pennsylvania families and inviting families, caregivers and MCOs to explore pilot participation.",
};

export default function PressPennsylvaniaPilotPage() {
  return <MarketingDocument page="press-pennsylvania-pilot" />;
}
