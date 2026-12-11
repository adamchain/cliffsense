import type { Metadata } from "next";
import { PriorityAccessForm } from "@/components/leads/priority-access-form";
import { PublicFrame } from "@/components/leads/public-frame";

export const metadata: Metadata = {
  title: "Beta interest form — Bene-Watch",
  description:
    "Ask to be considered for the Bene-Watch Pennsylvania beta. One page, no signature, no benefit records.",
};

export default async function PriorityAccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const referral = (ref ?? "").slice(0, 120);
  return (
    <>
      <link rel="stylesheet" href="/site/css/site.css" />
      <PublicFrame>
        <section className="light lead-hero">
          <div className="wrap">
            <div className="lead-intro">
              <p className="cap" style={{ margin: 0, color: "#C26C07" }}>
                Pennsylvania beta · 90-day pilot
              </p>
              <h1>Bene-Watch beta interest form</h1>
              <p className="dek">
                One short page. No signature and no benefit records. If we can offer your household a place, we’ll review the agreement and a check-in schedule with you before you decide.
              </p>
            </div>
            <article className="lead-card">
              <PriorityAccessForm referral={referral} />
            </article>
          </div>
        </section>
      </PublicFrame>
    </>
  );
}
