import { describe, expect, it } from "vitest";
import { parseMcoInquiry } from "./mco-inquiry";

const base = {
  organization: "Example Health Plan",
  orgType: "medicaid_mco",
  contactName: "Jordan Lee",
  title: "Director of Quality",
  email: "Jordan@Plan.example",
  phone: "",
  contactRole: "pilot_lead",
  interests: ["renewal"],
  geography: "Southeast Pennsylvania",
  population: "",
  cohortBand: "",
  note: "Exploratory call about renewals.",
  contactMethod: "email",
  discussionWindow: "Mornings next week",
  privacyAccepted: true,
  marketingOptIn: false,
  referral: "",
  companyWebsite: "",
};

describe("parseMcoInquiry", () => {
  it("accepts a nonconfidential institutional inquiry", () => {
    const result = parseMcoInquiry(base);
    expect(result.ok && !result.spam && result.data.stage).toBe("received");
    if (result.ok && !result.spam) {
      expect(result.data.email).toBe("jordan@plan.example");
      expect(result.data.acknowledgment).toContain("does not enroll your organization");
    }
  });

  it("rejects member records and incomplete inquiries", () => {
    expect(parseMcoInquiry({ ...base, note: "Member Medicaid ID 123" }).ok).toBe(false);
    expect(parseMcoInquiry({ ...base, interests: [] }).ok).toBe(false);
    expect(parseMcoInquiry({ ...base, privacyAccepted: false }).ok).toBe(false);
  });

  it("drops honeypot submissions", () => {
    expect(parseMcoInquiry({ ...base, companyWebsite: "bot" })).toEqual({ ok: true, spam: true });
  });
});