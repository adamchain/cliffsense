import type { Metadata } from "next";
import { McoInquiryForm } from "@/components/leads/mco-inquiry-form";
import { PublicFrame } from "@/components/leads/public-frame";

export const metadata: Metadata = {
  title: "MCO pilot inquiry — Bene-Watch",
  description:
    "Request a discussion about a limited Bene-Watch pilot. An inquiry is not a partnership or an enrollment.",
};

export default async function McoInquiryPage({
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
        <article className="lead-card">
          <p className="cap" style={{ margin: 0, color: "#C26C07" }}>
            Organizations
          </p>
          <h1>Managed Care Organizations: Help Evaluate Benefit-Continuity Support.</h1>
          <p className="dek">
            Bene-Watch invites Pennsylvania Medicaid managed care organizations, Community HealthChoices plans and other qualified organizations to discuss a limited pilot focused on helping consenting households organize renewal notices, supporting records and unresolved follow-up. Together we can define a workflow and practical measures, including timely submissions, documented agency receipt, member burden and staff time. Outcomes have not been demonstrated; a pilot would evaluate whether Bene-Watch adds value beyond existing plan and agency assistance.
          </p>
          <p className="lead-note">
            No purchase or partnership commitment is created by sending this inquiry. Please do not submit identifiable member, medical or financial records through this form.
          </p>
          <McoInquiryForm referral={referral} />
        </article>
        </div>
        </section>
      </PublicFrame>
    </>
  );
}
