import { describe, expect, it } from "vitest";
import { buildSetupGuide, setupGuideRemaining } from "./guide";

const open = {
  agreementAccepted: true,
  approved: false,
  rejected: false,
  personNamed: false,
  programCount: 0,
  renewalCount: 0,
  alertsSaved: false,
  bankConnected: false,
};

describe("setup guide", () => {
  it("checks an item when the fact is already on the account", () => {
    const items = buildSetupGuide({
      ...open,
      personNamed: true,
      programCount: 2,
      renewalCount: 1,
    });
    expect(items.find((item) => item.id === "person")?.done).toBe(true);
    expect(items.find((item) => item.id === "programs")?.done).toBe(true);
    expect(items.find((item) => item.id === "renewal")?.done).toBe(true);
    expect(items.find((item) => item.id === "approval")?.done).toBe(false);
    expect(setupGuideRemaining(items)).toBe(2);
  });

  it("does not count the optional bank connection as remaining work", () => {
    const items = buildSetupGuide({ ...open, approved: true, alertsSaved: true, personNamed: true, programCount: 1, renewalCount: 1 });
    expect(setupGuideRemaining(items)).toBe(0);
    expect(items.find((item) => item.id === "bank")?.required).toBe(false);
  });
});
