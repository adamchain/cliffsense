import type { Metadata } from "next";
import { Suspense } from "react";
import { PublicFrame } from "@/components/leads/public-frame";
import { UnsubscribeForm } from "./unsubscribe-form";

export const metadata: Metadata = {
  title: "Unsubscribe — Bene-Watch",
};

export default function UnsubscribePage() {
  return (
    <>
      <link rel="stylesheet" href="/site/css/site.css" />
      <PublicFrame>
        <section className="light lead-hero">
        <div className="wrap">
        <article className="lead-card">
          <h1>Optional marketing</h1>
          <p className="dek">
            This stops occasional news. It does not remove you from the Priority Access List. Messages about subscription availability continue until you ask us to delete the registration.
          </p>
          <Suspense fallback={<p className="dek">Loading…</p>}>
            <UnsubscribeForm />
          </Suspense>
        </article>
        </div>
        </section>
      </PublicFrame>
    </>
  );
}
