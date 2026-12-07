import type { Metadata } from "next";
import { MarketingDocument } from "@/components/landing/marketing-document";

export const metadata: Metadata = {
  title: "America built a safety net but forgot to make the pieces work together — Bene-Watch",
  description: "Frank M. Rapoport’s guest opinion in the Bucks County Herald on why keeping benefits is harder than getting them.",
};

export default function PressHeraldOpEdPage() {
  return <MarketingDocument page="press-herald-op-ed" />;
}
