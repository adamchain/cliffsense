import type { Metadata } from "next";
import { PriorityAccessForm } from "@/components/leads/priority-access-form";
import { PublicFrame } from "@/components/leads/public-frame";

export const metadata: Metadata = {
  title: "Beta agreement — Bene-Watch",
  description:
    "Read the Bene-Watch beta agreement and type your name to join the free Priority Access List.",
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
                Revised October 27, 2026
              </p>
              <h1>Beta Participant Agreement and Privacy Notice</h1>
              <p className="dek">
                This is the beta contract. Read it, then type your name to sign. Signing adds you to the free Priority Access List and does not create an account.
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
