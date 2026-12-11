import { connectDB } from "@/lib/db/mongodb";
import User from "@/lib/db/models/User";
import { ACCEPTED_BETA_AGREEMENT_VERSIONS } from "@/lib/legal/beta-participant-agreement";

export function hasCurrentBetaAgreement(user: {
  betaAgreementAcceptedAt?: Date | null;
  betaAgreementVersion?: string | null;
} | null): boolean {
  return Boolean(user?.betaAgreementAcceptedAt) && (ACCEPTED_BETA_AGREEMENT_VERSIONS as readonly string[]).includes(user?.betaAgreementVersion ?? "");
}

export async function betaAgreementAccepted(userId: string): Promise<boolean> {
  await connectDB();
  const user = await User.findById(userId).select("betaAgreementAcceptedAt betaAgreementVersion").lean();
  return hasCurrentBetaAgreement(user);
}
