import BankConnection from "@/lib/db/models/BankConnection";
import Beneficiary from "@/lib/db/models/Beneficiary";
import User from "@/lib/db/models/User";
import { connectDB } from "@/lib/db/mongodb";
import { hasCurrentBetaAgreement } from "@/lib/onboarding/beta-agreement";
import { buildSetupGuide, type SetupGuideItem } from "@/lib/setup/guide";

export async function loadSetupGuide(userId: string): Promise<SetupGuideItem[]> {
  await connectDB();
  const [user, people] = await Promise.all([
    User.findById(userId).select("betaAgreementAcceptedAt betaAgreementVersion applicationStatus notificationPrefs").lean(),
    Beneficiary.find({ ownerUserId: userId })
      .select("firstName lastName benefitsEnrolled")
      .lean(),
  ]);
  const ids = people.map((person) => person._id);
  const bank = ids.length
    ? await BankConnection.exists({
        beneficiaryId: { $in: ids },
        source: "plaid",
        status: { $ne: "disconnected" },
      })
    : null;
  const enrolled = people.flatMap((person) => person.benefitsEnrolled ?? []);
  const personNamed = people.some(
    (person) => Boolean(person.firstName?.trim()) && Boolean(person.lastName?.trim()),
  );
  const alertEmail = user?.notificationPrefs?.email?.trim() ?? "";
  return buildSetupGuide({
    agreementAccepted: hasCurrentBetaAgreement(user),
    approved: (user?.applicationStatus ?? "approved") === "approved",
    rejected: user?.applicationStatus === "rejected",
    personNamed,
    programCount: enrolled.filter((row) => row.program).length,
    renewalCount: enrolled.filter((row) => row.nextRenewalDate).length,
    alertsSaved: alertEmail.length > 0,
    bankConnected: Boolean(bank),
  });
}
