import { describe, expect, it } from "vitest";
import { BETA_AGREEMENT_ACK_IDS } from "@/lib/legal/beta-participant-agreement";
import { BENEFIT_OPTIONS, betaStatusAfterResubmit, parsePriorityAccess } from "./priority-access";

const base = {
  email: "Ada@Example.com",
  name: "Ada",
  zipOrCounty: "19010",
  programInterests: ["snap"],
  signature: "Ada Lovelace",
  capacity: "self",
  acknowledgments: [...BETA_AGREEMENT_ACK_IDS],
  marketingOptIn: false,
  referral: "home",
  companyWebsite: "",
};

const screening = {
  role: "self",
  adult: true,
  benefits: ["medicaid", "snap"],
  work: "wages",
  events: ["renewal"],
  financialAlertInterest: "maybe",
  feedbackCommitment: "yes",
};

describe("parsePriorityAccess", () => {
  it("registers a No answer for subscription updates and drops screening", () => {
    const result = parsePriorityAccess({ ...base, betaInterest: "no", screening });
    expect(result.ok && !result.spam && result.data.betaStatus).toBe("updates_only");
    if (result.ok && !result.spam) {
      expect(result.data.email).toBe("ada@example.com");
      expect(result.data.screening).toBeNull();
      expect(result.data.acknowledgment).toContain("subscription updates");
      expect(result.data.acknowledgment).toContain("not been enrolled");
    }
  });

  it("treats Possibly as information only", () => {
    const result = parsePriorityAccess({ ...base, betaInterest: "possibly" });
    expect(result.ok && !result.spam && result.data.betaStatus).toBe("info_requested");
    if (result.ok && !result.spam) {
      expect(result.data.screening).toBeNull();
      expect(result.data.acknowledgment).toContain("does not start a beta application");
    }
  });

  it("requires the seven screening answers only when Yes is selected", () => {
    expect(parsePriorityAccess({ ...base, betaInterest: "yes" }).ok).toBe(false);
    const missingAdult = parsePriorityAccess({
      ...base,
      betaInterest: "yes",
      screening: { ...screening, adult: false },
    });
    expect(missingAdult.ok).toBe(false);
    const complete = parsePriorityAccess({ ...base, betaInterest: "yes", screening });
    expect(complete.ok && !complete.spam && complete.data.betaStatus).toBe("screening");
    if (complete.ok && !complete.spam) {
      expect(complete.data.screening?.benefits).toEqual(["medicaid", "snap"]);
      expect(complete.data.acknowledgment).toContain("request to be considered for beta testing");
      expect(complete.data.acknowledgment).not.toContain("You are enrolled");
    }
  });

  it("requires a ZIP or county for beta screening and rejects a street address", () => {
    const noPlace = parsePriorityAccess({
      ...base,
      zipOrCounty: "",
      betaInterest: "yes",
      screening,
    });
    expect(noPlace.ok).toBe(false);
    const street = parsePriorityAccess({
      ...base,
      zipOrCounty: "12 Maple Street",
      betaInterest: "no",
    });
    expect(street.ok).toBe(false);
  });

  it("requires a typed name as the signature", () => {
    const missing = parsePriorityAccess({ ...base, betaInterest: "no", signature: " " });
    expect(missing.ok).toBe(false);
    const signed = parsePriorityAccess({ ...base, betaInterest: "no", name: "" });
    expect(signed.ok && !signed.spam && signed.data.signature).toBe("Ada Lovelace");
    if (signed.ok && !signed.spam) expect(signed.data.name).toBe("Ada Lovelace");
  });

  it("does not store a honeypot submission", () => {
    const result = parsePriorityAccess({ ...base, betaInterest: "no", companyWebsite: "https://spam.test" });
    expect(result).toEqual({ ok: true, spam: true });
  });

  it("lists Medicaid Expansion and puts MAWD fourth, without Not sure", () => {
    expect(BENEFIT_OPTIONS.map((option) => option.label)).toEqual([
      "Non-MAGI Medicaid",
      "MAGI Medicaid Expansion",
      "Medicaid waiver",
      "MAWD",
      "SNAP",
      "SSI",
      "SSDI / DAC",
      "Medicare Savings Programs / QMB",
      "Other",
    ]);
    const joined = parsePriorityAccess({
      ...base,
      programInterests: ["medicaid_expansion", "mawd"],
    });
    expect(joined.ok && !joined.spam && joined.data.programInterests).toEqual([
      "medicaid_expansion",
      "mawd",
    ]);
    expect(parsePriorityAccess({ ...base, programInterests: ["unsure"] }).ok).toBe(false);
  });

  it("does not downgrade a household already invited to the beta", () => {
    expect(betaStatusAfterResubmit("invited", "updates_only")).toBe("invited");
    expect(betaStatusAfterResubmit("info_requested", "screening")).toBe("screening");
    expect(betaStatusAfterResubmit("", "updates_only")).toBe("updates_only");
  });
});
