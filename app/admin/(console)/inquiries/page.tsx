import { requireAdmin } from "@/lib/admin/require-admin";
import { connectDB } from "@/lib/db/mongodb";
import InstitutionalInquiry from "@/lib/db/models/InstitutionalInquiry";
import { deleteInquiry, setInquiryStage } from "./actions";

export const dynamic = "force-dynamic";

const STAGES = [
  "received",
  "acknowledged",
  "qualified",
  "introductory_call",
  "scoping",
  "proposal_sent",
  "diligence",
  "agreement_executed",
  "pilot_active",
  "completed",
  "not_proceeding",
];

export default async function AdminInquiriesPage() {
  await requireAdmin();
  await connectDB();
  const entries = await InstitutionalInquiry.find().sort({ createdAt: -1 }).lean();

  return (
    <>
      <h1 className="mb-1 text-xl font-medium text-[var(--color-cs-text)]">MCO inquiries</h1>
      <p className="mb-4 text-[13px] text-[var(--color-cs-text-secondary)]">
        {entries.length} {entries.length === 1 ? "inquiry" : "inquiries"}. These are institutional
        leads, separate from the household Priority Access List. An inquiry is not a pilot agreement.
      </p>
      {entries.length === 0 ? (
        <p className="text-[13px] text-[var(--color-cs-text-muted)]">No inquiries yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-[var(--color-cs-border)] bg-white">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-[var(--color-cs-border)] text-left text-[11px] font-semibold uppercase tracking-wide text-[var(--color-cs-text-muted)]">
                <th className="px-4 py-3">Organization</th>
                <th className="px-4 py-3">Stage</th>
                <th className="px-4 py-3">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-cs-border)]">
              {entries.map((entry) => (
                <tr key={String(entry._id)} className="align-top">
                  <td className="px-4 py-3">
                    <div className="font-medium">{entry.organization}</div>
                    <div className="text-[var(--color-cs-text-secondary)]">
                      {entry.contactName}, {entry.title} · {entry.orgType} · {entry.contactRole}
                    </div>
                    <a href={`mailto:${entry.email}`} className="text-[var(--color-cs-brand)] hover:underline">
                      {entry.email}
                    </a>
                    <div className="mt-1 text-[var(--color-cs-text-muted)]">{entry.reference}</div>
                    <div className="mt-1 max-w-[420px] text-[var(--color-cs-text-secondary)]">
                      {(entry.interests ?? []).join(", ")}
                      {entry.note ? ` — ${entry.note}` : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <form action={setInquiryStage} className="flex flex-col gap-2">
                      <input type="hidden" name="id" value={String(entry._id)} />
                      <select
                        name="stage"
                        defaultValue={entry.stage}
                        className="rounded border border-[var(--color-cs-border)] px-2 py-1"
                      >
                        {STAGES.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>
                      <button type="submit" className="text-left text-[var(--color-cs-brand)] hover:underline">
                        Save stage
                      </button>
                    </form>
                    <form action={deleteInquiry} className="mt-2">
                      <input type="hidden" name="id" value={String(entry._id)} />
                      <button type="submit" className="text-[var(--color-cs-text-muted)] hover:underline">
                        Delete inquiry
                      </button>
                    </form>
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
