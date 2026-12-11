import { requireAdmin } from "@/lib/admin/require-admin";
import { connectDB } from "@/lib/db/mongodb";
import Waitlist from "@/lib/db/models/Waitlist";
import { appUrl } from "@/lib/email/mailer";
import { PILOT_PLAN_FIELDS, type PilotPlan } from "@/lib/legal/beta-participant-agreement";
import { deleteHouseholdLead, sendBetaInvitation, setHouseholdBetaStatus } from "./actions";

export const dynamic = "force-dynamic";

const BETA_STATUSES = [
  "updates_only",
  "info_requested",
  "screening",
  "shortlisted",
  "invited",
  "consented",
  "enrolled",
  "not_selected",
  "closed",
];

type Screening = {
  role?: string;
  benefits?: string[];
  work?: string;
  events?: string[];
  financialAlertInterest?: string;
  feedbackCommitment?: string;
};

function screeningSummary(screening: Screening | null | undefined): string {
  if (!screening?.role) return "—";
  return [
    screening.role,
    (screening.benefits ?? []).join(", "),
    screening.work,
    (screening.events ?? []).join(", "),
    `bank ${screening.financialAlertInterest ?? "—"}`,
    `check-in ${screening.feedbackCommitment ?? "—"}`,
  ]
    .filter(Boolean)
    .join(" · ");
}

export default async function AdminWaitlistPage() {
  await requireAdmin();
  await connectDB();
  const entries = await Waitlist.find().sort({ createdAt: -1 }).lean();

  return (
    <>
      <h1 className="mb-1 text-xl font-medium text-[var(--color-cs-text)]">Priority Access</h1>
      <p className="mb-4 text-[13px] text-[var(--color-cs-text-secondary)]">
        {entries.length} {entries.length === 1 ? "household" : "households"}. Families send the
        interest form first. Select a household, complete Section 12 (the pilot plan) with them, then send
        the invitation; they sign the agreement once from that link. Do not collect benefit records from
        this list. Changing status alone does not email the household or turn on billing.
      </p>
      {entries.length === 0 ? (
        <p className="text-[13px] text-[var(--color-cs-text-muted)]">No registrations yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-[var(--color-cs-border)] bg-white">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-[var(--color-cs-border)] text-left text-[11px] font-semibold uppercase tracking-wide text-[var(--color-cs-text-muted)]">
                <th className="px-4 py-3">Household</th>
                <th className="px-4 py-3">Beta</th>
                <th className="px-4 py-3">Screening</th>
                <th className="px-4 py-3">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-cs-border)]">
              {entries.map((entry) => (
                <tr key={String(entry._id)} className="align-top">
                  <td className="px-4 py-3">
                    <div className="font-medium text-[var(--color-cs-text)]">{entry.name || "—"}</div>
                    {entry.signature ? (
                      <div className="text-[var(--color-cs-text-muted)]">Signed: {entry.signature}</div>
                    ) : null}
                    {entry.email ? (
                      <a href={`mailto:${entry.email}`} className="block text-[var(--color-cs-brand)] hover:underline">
                        {entry.email}
                      </a>
                    ) : null}
                    {entry.phone ? (
                      <a href={`tel:${entry.phone}`} className="block text-[var(--color-cs-brand)] hover:underline">
                        {entry.phone}
                      </a>
                    ) : null}
                    {entry.contactPreference ? (
                      <div className="text-[var(--color-cs-text-muted)]">Prefers {entry.contactPreference}</div>
                    ) : null}
                    {entry.interestRole || entry.paResident ? (
                      <div className="mt-1 text-[var(--color-cs-text-secondary)]">
                        {entry.interestRole ? `Interested as ${entry.interestRole}` : ""}
                        {entry.paResident ? ` · Lives in PA: ${entry.paResident}` : ""}
                      </div>
                    ) : null}
                    {entry.agreementSignedAt ? (
                      <div className="mt-1 font-medium text-[#3B7A1E]">
                        Agreement signed {new Date(entry.agreementSignedAt as Date).toLocaleDateString("en-US")} (version{" "}
                        {entry.agreementVersion})
                        {entry.beneficiaryName ? ` for ${entry.beneficiaryName}` : ""}
                      </div>
                    ) : null}
                    <div className="mt-1 text-[var(--color-cs-text-muted)]">
                      {entry.reference || "—"}
                      {entry.zipOrCounty ? ` · ${entry.zipOrCounty}` : ""}
                    </div>
                    {entry.programInterests?.length ? (
                      <div className="mt-1 text-[var(--color-cs-text-secondary)]">
                        {entry.programInterests.join(", ")}
                      </div>
                    ) : null}
                    {entry.notes ? (
                      <div className="mt-1 text-[var(--color-cs-text-secondary)]">{entry.notes}</div>
                    ) : null}
                  </td>
                  <td className="px-4 py-3">
                    <div className="mb-2 text-[var(--color-cs-text-secondary)]">
                      Interest: {entry.betaInterest || "—"}
                      <br />
                      Subscription: {entry.subscriptionStatus || "interested"}
                      {entry.marketingOptIn ? " · marketing" : ""}
                    </div>
                    <form action={setHouseholdBetaStatus} className="flex flex-col gap-2">
                      <input type="hidden" name="id" value={String(entry._id)} />
                      <select
                        name="betaStatus"
                        defaultValue={entry.betaStatus || ""}
                        className="rounded border border-[var(--color-cs-border)] px-2 py-1"
                      >
                        <option value="">Not set</option>
                        {BETA_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      <button type="submit" className="text-left text-[var(--color-cs-brand)] hover:underline">
                        Save status
                      </button>
                    </form>
                    <form action={deleteHouseholdLead} className="mt-2">
                      <input type="hidden" name="id" value={String(entry._id)} />
                      <button type="submit" className="text-[var(--color-cs-text-muted)] hover:underline">
                        Delete registration
                      </button>
                    </form>
                    {entry.agreementSignedAt ? null : (
                      <InvitationForm
                        id={String(entry._id)}
                        hasEmail={Boolean(entry.email)}
                        invite={entry.betaInvite as InviteView | undefined}
                      />
                    )}
                  </td>
                  <td className="max-w-[360px] px-4 py-3 text-[var(--color-cs-text-secondary)]">
                    {screeningSummary(entry.screening as Screening | undefined)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[var(--color-cs-text-muted)]">
                    {new Date(entry.createdAt as Date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

type InviteView = { token: string; plan?: PilotPlan; invitedAt?: Date; expiresAt: Date; usedAt?: Date | null };

function InvitationForm({ id, hasEmail, invite }: { id: string; hasEmail: boolean; invite?: InviteView }) {
  const open = invite && !invite.usedAt && new Date(invite.expiresAt).getTime() > Date.now();
  const link = open ? `${appUrl()}/beta-invite/${invite.token}` : "";
  return (
    <details className="mt-3 rounded border border-[var(--color-cs-border)] p-2">
      <summary className="cursor-pointer text-[var(--color-cs-brand)]">
        {open ? "Invitation sent · edit plan" : "Select and invite"}
      </summary>
      {open ? (
        <div className="mt-2 break-all text-[var(--color-cs-text-secondary)]">
          Signing link (expires {new Date(invite.expiresAt).toLocaleDateString("en-US")}):{" "}
          <a href={link} className="text-[var(--color-cs-brand)] hover:underline">
            {link}
          </a>
        </div>
      ) : null}
      <form action={sendBetaInvitation} className="mt-2 flex min-w-[280px] flex-col gap-2">
        <input type="hidden" name="id" value={id} />
        <p className="text-[var(--color-cs-text-muted)]">
          Section 12 — complete with the family. Blank items show as “complete at enrollment”.
        </p>
        {PILOT_PLAN_FIELDS.map((field) => (
          <label key={field.id} className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-[var(--color-cs-text-secondary)]">{field.label}</span>
            <textarea
              name={`plan_${field.id}`}
              rows={2}
              maxLength={1000}
              defaultValue={invite?.plan?.[field.id] ?? ""}
              className="rounded border border-[var(--color-cs-border)] px-2 py-1"
            />
          </label>
        ))}
        <label className="flex items-center gap-2">
          <input type="checkbox" name="sendEmail" defaultChecked={hasEmail} disabled={!hasEmail} />
          <span>{hasEmail ? "Email the signing link to the family" : "No email on file — copy the link and send it"}</span>
        </label>
        <button type="submit" className="text-left font-medium text-[var(--color-cs-brand)] hover:underline">
          {open ? "Save plan and resend" : "Save plan and send invitation"}
        </button>
      </form>
    </details>
  );
}

