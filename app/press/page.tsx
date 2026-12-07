import type { Metadata } from "next";
import { MarketingDocument } from "@/components/landing/marketing-document";

export const metadata: Metadata = {
  title: "Press & Events — Bene-Watch",
  description: "News coverage, op-eds, articles and upcoming events from Bene-Watch.",
};

export default function PressPage() {
  return <MarketingDocument page="press" />;
}
