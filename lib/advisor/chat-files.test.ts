import { describe, expect, it } from "vitest";
import { chatFileMediaType, chatFileRejectReason } from "./chat-files";

describe("chat files", () => {
  it("accepts a PDF even when the browser omits the type", () => {
    expect(chatFileMediaType("notice.pdf", "")).toBe("application/pdf");
  });

  it("rejects a spreadsheet", () => {
    expect(chatFileRejectReason("pay.xlsx", "application/vnd.ms-excel", 100)).toMatch(/PDF or an image/);
  });
});
