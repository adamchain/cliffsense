import type { Metadata } from "next";
import { McoInquiryForm } from "@/components/leads/mco-inquiry-form";
import { PublicFrame } from "@/components/leads/public-frame";

export const metadata: Metadata = {
  title: "MCO pilot inquiry — Bene-Watch",
  description:
    "Bene-Watch helps managed care organizations protect members’ Medicaid coverage and continuity of care. Request a discussion about a targeted pilot.",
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
          <h1>Managed Care Organizations</h1>
          <p className="lead-subhead">Protecting Continuity of Coverage and Care</p>
          <p className="dek">
            Managed care organizations invest substantial resources in identifying members’ healthcare needs, coordinating treatment and managing complex medical conditions. Yet the value of those investments can be undermined when otherwise eligible members lose Medicaid coverage because of unmet procedural requirements.
          </p>
          <p className="dek">
            Federal Medicaid policy recognizes an ongoing role for MCOs in supporting beneficiaries through the eligibility renewal process. Pennsylvania’s HealthChoices program also provides an established infrastructure for member outreach, care coordination and assistance to individuals with special healthcare needs.
          </p>
          <p className="dek">
            But reminders alone are not enough. Even the most sophisticated clinical, claims and care-management systems cannot ensure that beneficiaries and caregivers understand their eligibility obligations, identify and complete the correct forms, furnish accurate supporting documentation, report financial changes and meet applicable deadlines.
          </p>
          <p className="dek">
            Bene-Watch is designed to extend existing MCO member services into the household, providing continuing benefits-management support between renewal cycles and across multiple benefit programs. It is particularly relevant to individuals with disabilities, members with complex healthcare needs and families whose responsibilities may span generations of caregivers.
          </p>
          <p className="dek">For MCOs, the potential benefits include:</p>
          <ul className="lead-benefits">
            <li>Fewer avoidable interruptions in Medicaid coverage among eligible members.</li>
            <li>Greater continuity of treatment and care coordination.</li>
            <li>Reduced repetitive outreach and administrative effort.</li>
            <li>Improved accuracy, completeness and timeliness of eligibility-related submissions.</li>
            <li>Greater predictability of eligible membership and associated capitation revenue.</li>
            <li>Documented outcomes supporting quality improvement and applicable corrective action initiatives.</li>
          </ul>
          <p className="dek">
            Bene-Watch proposes working with MCOs to conduct targeted pilots that measure these operational, clinical and financial outcomes, assess incremental value beyond existing member services and establish an evidence-based foundation for broader deployment.
          </p>
          <p className="lead-closing">
            Bene-Watch helps protect the coverage on which continuity of care depends.
          </p>
          <p className="lead-note" style={{ marginTop: 24 }}>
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
