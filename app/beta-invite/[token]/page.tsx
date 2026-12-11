import type { Metadata } from "next";
import Link from "next/link";
import { PublicFrame } from "@/components/leads/public-frame";
import { connectDB } from "@/lib/db/mongodb";
import Waitlist from "@/lib/db/models/Waitlist";
import type { PilotPlan } from "@/lib/legal/beta-participant-agreement";
import { InviteAgreementForm } from "./invite-agreement-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your beta invitation — Bene-Watch",
  robots: { index: false, follow: false },
};

export default async function BetaInvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  await connectDB();
  const entry = await Waitlist.findOne({ "betaInvite.token": token }).lean();
  const invite = entry?.betaInvite;
  const valid = Boolean(invite && !invite.usedAt && new Date(invite.expiresAt).getTime() > Date.now());

  return (
    <>
      <link rel="stylesheet" href="/site/css/site.css" />
      <PublicFrame>
        <section className="light lead-hero">
          <div className="wrap">
            <div className="lead-intro">
              <p className="cap" style={{ margin: 0, color: "#C26C07" }}>
                Invitation · Revised December 10, 2026
              </p>
              <h1>Beta Participant Agreement and Privacy Notice</h1>
              <p className="dek">
                {valid
                  ? "Review your pilot plan in Section 12 and the agreement. If everything matches what we discussed, sign once at the end. You’ll receive a copy."
                  : "This invitation link is no longer active."}
              </p>
            </div>
            <article className="lead-card">
              {valid && entry ? (
                <InviteAgreementForm
                  token={token}
                  defaultEmail={entry.email ?? ""}
                  defaultName={entry.name ?? ""}
                  plan={(invite?.plan ?? {}) as PilotPlan}
                />
              ) : (
                <p className="dek">
                  It may have been used already or expired. If you have already signed, <Link href="/auth/signin">sign in</Link>.
                  Otherwise, contact the Bene-Watch team at support@bene-watch.com and we’ll send a new link.
                </p>
              )}
            </article>
          </div>
        </section>
      </PublicFrame>
    </>
  );
}
