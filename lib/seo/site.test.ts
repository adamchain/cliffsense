import { describe, expect, it } from "vitest";
import { retiredHostRedirect } from "./site";

describe("retiredHostRedirect", () => {
  it("forwards both old hosts to the same page, keeping the query", () => {
    expect(retiredHostRedirect("mybenefitspa.com", "/", "")).toBe("https://bene-watch.com/");
    expect(retiredHostRedirect("WWW.mybenefitspa.com:443", "/auth/signup", "?a=1")).toBe(
      "https://bene-watch.com/auth/signup?a=1",
    );
  });
  it("leaves the current site, previews and lookalikes alone", () => {
    for (const host of ["bene-watch.com", "www.bene-watch.com", "localhost:5173", "x.up.railway.app", "notmybenefitspa.com", null]) {
      expect(retiredHostRedirect(host, "/", "")).toBeNull();
    }
  });
  it("never redirects API routes", () => {
    expect(retiredHostRedirect("mybenefitspa.com", "/api/plaid/webhook", "")).toBeNull();
  });
  it("cannot be steered to another host", () => {
    expect(new URL(retiredHostRedirect("mybenefitspa.com", "//evil.example/x", "")!).host).toBe("bene-watch.com");
  });
});
