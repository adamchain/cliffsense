import type { Metadata } from "next";
import { MarketingDocument } from "@/components/landing/marketing-document";

export const metadata: Metadata = {
  title: "Keeping Benefits and Care on Track — Bene-Watch",
  description: "An invitation to PIN parents: a practical discussion on keeping benefits and care on track. Date and time to be announced.",
};

export default function PressPinParentsPage() {
  return <MarketingDocument page="event-pin-parents" />;
}
