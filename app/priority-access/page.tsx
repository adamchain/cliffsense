import type { Metadata } from "next";
import { PriorityAccessForm } from "@/components/leads/priority-access-form";
import { PublicFrame } from "@/components/leads/public-frame";

export const metadata: Metadata = {
  title: "Priority Access List — Bene-Watch",
  description:
    "Join the free Bene-Watch Priority Access List for subscription news. Beta interest is optional and is not acceptance.",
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
        <article className="lead-card">
          <p className="cap" style={{ margin: 0, color: "#C26C07" }}>
            Households
          </p>
          <h1>Bene-Watch is preparing to open subscriptions.</h1>
          <p className="dek">
            Join our free Priority Access List to receive information about verified features, pricing and enrollment when subscriptions become available.
          </p>
          <PriorityAccessForm referral={referral} />
        </article>
      </PublicFrame>
    </>
  );
}
