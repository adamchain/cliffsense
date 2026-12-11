import { describe, expect, it } from "vitest";
import { betaStatusAfterResubmit, normalizePhone, parsePriorityAccess } from "./priority-access";

const base = {
  name: "Ada Lovelace",
  contactPreference: "email",
  email: "Ada@Example.com",
  phone: "",
  paResident: "yes",
  interestRole: "caregiver",
  referral: "home",
  companyWebsite: "",
};

describe("parsePriorityAccess (beta interest form)", () => {
  it("accepts the interest form with no signature or agreement", () => {
    const result = parsePriorityAccess(base);
    expect(result.ok && !result.spam && result.data).toMatchObject({
      email: "ada@example.com",
      phone: "",
      contactPreference: "email",
      paResident: "yes",
      interestRole: "caregiver",
      betaStatus: "screening",
    });
  });

  it("accepts phone-only contact and normalizes the number", () => {
    const result = parsePriorityAccess({ ...base, contactPreference: "phone", email: "", phone: "(570) 555-0134" });
    expect(result.ok && !result.spam && result.data.phone).toBe("570-555-0134");
  });

  it("requires the contact detail that matches the preference", () => {
    expect(parsePriorityAccess({ ...base, contactPreference: "phone" }).ok).toBe(false);
    expect(parsePriorityAccess({ ...base, email: "" }).ok).toBe(false);
  });

  it("requires a name, Pennsylvania answer and interest role", () => {
    expect(parsePriorityAccess({ ...base, name: "" }).ok).toBe(false);
    expect(parsePriorityAccess({ ...base, paResident: undefined }).ok).toBe(false);
    expect(parsePriorityAccess({ ...base, interestRole: "neighbor" }).ok).toBe(false);
  });

  it("rejects bad email and phone formats", () => {
    expect(parsePriorityAccess({ ...base, email: "not-an-email" }).ok).toBe(false);
    expect(parsePriorityAccess({ ...base, contactPreference: "phone", email: "", phone: "12345" }).ok).toBe(false);
  });

  it("treats the honeypot as spam", () => {
    expect(parsePriorityAccess({ ...base, companyWebsite: "https://spam.test" })).toEqual({ ok: true, spam: true });
  });
});

describe("normalizePhone", () => {
  it("accepts 10 digits with or without +1", () => {
    expect(normalizePhone("+1 570 555 0134")).toBe("570-555-0134");
    expect(normalizePhone("5705550134")).toBe("570-555-0134");
    expect(normalizePhone("555-0134")).toBeNull();
  });
});

describe("betaStatusAfterResubmit", () => {
  it("keeps staff decisions when a family submits again", () => {
    expect(betaStatusAfterResubmit("invited", "screening")).toBe("invited");
    expect(betaStatusAfterResubmit("consented", "screening")).toBe("consented");
    expect(betaStatusAfterResubmit("updates_only", "screening")).toBe("screening");
    expect(betaStatusAfterResubmit(undefined, "screening")).toBe("screening");
  });
});
