import Application, { type ApplicationDoc } from "@/lib/db/models/Application";
import User from "@/lib/db/models/User";
import { connectDB } from "@/lib/db/mongodb";
import { isReviewedRole, newStatusToken } from "@/lib/applications/review";

/**
 * Return the user's review Application, creating an empty one if they're a
 * reviewed role but somehow don't have one yet (e.g. the email at registration
 * succeeded but the Application insert didn't). Returns null for non-reviewed
 * roles. Keeps the /application page from looping when the record is missing.
 */
export async function ensureApplication(
  userId: string,
  accountType: string | undefined,
): Promise<ApplicationDoc | null> {
  await connectDB();
  const existing = await Application.findOne({ userId });
  if (existing) return existing;
  const user = await User.findById(userId).select("applicationStatus accountType").lean();
  const waiting = user?.applicationStatus === "pending_review" || user?.applicationStatus === "rejected";
  if (!waiting && !isReviewedRole(accountType)) return null;
  const role = isReviewedRole(accountType) ? accountType : "beneficiary";
  return Application.create({
    userId,
    accountType: role,
    entry: isReviewedRole(accountType) ? "authority" : "agreement",
    status: "pending_review",
    statusToken: newStatusToken(),
    timeline: [{ type: "submitted", at: new Date(), note: "Application started." }],
  });
}
