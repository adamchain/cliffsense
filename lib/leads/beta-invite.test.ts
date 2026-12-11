import { describe, expect, it } from "vitest";
import { BETA_AGREEMENT_ACK_IDS } from "@/lib/legal/beta-participant-agreement";
import { hasCurrentBetaAgreement } from "@/lib/onboarding/beta-agreement";
import { parseBetaInviteAcceptance, pilotPlanComplete, pilotPlanFromForm } from "./beta-invite";

const base = {
  token: "a".repeat(48),
  email: "Family@Example.com",
  password: "long-enough",
  signature: "Pat Family",
  capacity: "self",
  beneficiaryName: "",
  acknowledgments: [...BETA_AGREEMENT_ACK_IDS],
};

describe("parseBetaInviteAcceptance", () => {
  it("accepts a complete signature", () => {
    const result = parseBetaInviteAcceptance(base);
    expect(result.ok && result.data.email).toBe("family@example.com");
  });
  it("requires every acknowledgment, including the pilot review", () => {
    const missing = parseBetaInviteAcceptance({
      ...base,
      acknowledgments: BETA_AGREEMENT_ACK_IDS.filter((id) => id !== "pilot_review"),
    });
    expect(missing.ok).toBe(false);
  });
  it("requires the beneficiary name for an authorized representative", () => {
    expect(parseBetaInviteAcceptance({ ...base, capacity: "authorized_representative" }).ok).toBe(false);
    expect(
      parseBetaInviteAcceptance({ ...base, capacity: "authorized_representative", beneficiaryName: "Lee" }).ok,
    ).toBe(true);
  });
  it("requires a password of at least 8 characters", () => {
    expect(parseBetaInviteAcceptance({ ...base, password: "short" }).ok).toBe(false);
  });
});

describe("pilot plan", () => {
  it("keeps only known Section 12 fields", () => {
    const values: Record<string, string> = { plan_checkIns: " Dec 15, then every other Tuesday ", plan_bogus: "x" };
    const plan = pilotPlanFromForm((key) => values[key]);
    expect(plan).toEqual({ checkIns: "Dec 15, then every other Tuesday" });
    expect(pilotPlanComplete(plan)).toBe(false);
  });
});

describe("hasCurrentBetaAgreement", () => {
  it("keeps December 5 signatures valid after the December 10 revision", () => {
    const acceptedAt = new Date();
    expect(hasCurrentBetaAgreement({ betaAgreementAcceptedAt: acceptedAt, betaAgreementVersion: "2026-12-05" })).toBe(true);
    expect(hasCurrentBetaAgreement({ betaAgreementAcceptedAt: acceptedAt, betaAgreementVersion: "2026-12-10" })).toBe(true);
    expect(hasCurrentBetaAgreement({ betaAgreementAcceptedAt: acceptedAt, betaAgreementVersion: "" })).toBe(false);
  });
});
