import { describe, expect, it } from "vitest";
import {
  ALERT_PLAYBOOKS,
  APPEAL_AND_CONTINUE,
  playbookEmailParagraphs,
  playbookIdForThreshold,
  playbookPersonaSteps,
  resolveAlertPlaybook,
  scenarioPlaybookCoverage,
} from "@/lib/alerts/alert-playbook";
import { ELIGIBILITY_LOSS_SCENARIOS } from "@/lib/alerts/eligibility-loss-scenarios";

describe("alert playbooks", () => {
  it("covers every eligibility-loss scenario id", () => {
    expect(scenarioPlaybookCoverage().missing).toEqual([]);
    for (const s of ELIGIBILITY_LOSS_SCENARIOS) {
      const pb = ALERT_PLAYBOOKS[s.id];
      expect(pb?.programs.length).toBeGreaterThan(0);
      expect(pb?.documents.length).toBeGreaterThan(0);
      expect(pb?.appealNote).toContain("appeal");
    }
  });

  it("resolves stored scenario alerts and threshold snapshots", () => {
    expect(resolveAlertPlaybook({ scenarioId: "ssdi_sga_after_twp" }).personaId).toBe(
      "anthony_sga_after_twp",
    );
    expect(playbookIdForThreshold("SSI", "asset_balance")).toBe("ssi_resources_2k");
    expect(playbookIdForThreshold("MedicaidMAGI", "monthly_gross_income")).toBe("lucas_magi_income");
    expect(resolveAlertPlaybook({ program: "SNAP", thresholdType: "monthly_gross_income" }).id).toBe(
      "snap_gross_200_fpl",
    );
    expect(playbookIdForThreshold("Medicaid", "monthly_gross_income")).toBe("generic_limit");
    expect(playbookIdForThreshold("WIC", "monthly_gross_income")).toBe("wic_limit");
    expect(playbookIdForThreshold("TANF", "asset_balance")).toBe("tanf_limit");
  });

  it("attaches six-step persona plans and SNAP/Medicaid closure-code notes", () => {
    const renewal = ALERT_PLAYBOOKS.medicaid_renewal_packet!;
    expect(renewal.closureCodes).toEqual(expect.arrayContaining(["042"]));
    expect(playbookPersonaSteps(renewal)).toHaveLength(6);
    const snap = ALERT_PLAYBOOKS.snap_sar_renewal!;
    expect(snap.closureCodes).toEqual(expect.arrayContaining(["440", "474"]));
    const email = playbookEmailParagraphs(renewal).join("\n");
    expect(email).toMatch(/Program requiring review/);
    expect(email).toMatch(/042/);
    expect(email).toContain(APPEAL_AND_CONTINUE.slice(0, 40));
    expect(email).not.toMatch(/Informational only/);
  });

  it("keeps a SNAP alert on SNAP and a wage alert on one program", () => {
    const elderly = playbookEmailParagraphs(ALERT_PLAYBOOKS.snap_elderly_resources!).join("\n");
    expect(elderly).toMatch(/Program requiring review: SNAP/);
    expect(elderly).not.toMatch(/Medicaid|QMB|SSDI|within 10 days/i);
    const snapWage = playbookEmailParagraphs(ALERT_PLAYBOOKS.reporting_wage_change_10day!, ["SNAP"]).join("\n");
    expect(snapWage).toMatch(/SNAP only/);
    expect(snapWage).toMatch(/130%/);
    expect(snapWage).toMatch(/200%/);
    expect(snapWage).not.toMatch(/SSI|Medicaid|QMB|SSDI/i);
    const qmbWage = playbookEmailParagraphs(ALERT_PLAYBOOKS.reporting_wage_change_10day!, ["QMB"]).join("\n");
    expect(qmbWage).toMatch(/55 Pa\. Code/);
    expect(qmbWage).not.toMatch(/SNAP only/);
  });

  it("keeps verification on the notice date and appeal clocks off the overpayment plan", () => {
    expect(ALERT_PLAYBOOKS.verification_request?.effectiveDateNote).toMatch(/verification notice/i);
    expect(ALERT_PLAYBOOKS.verification_request?.closureCodes).toBeUndefined();
    expect(ALERT_PLAYBOOKS.verification_request?.programs).toEqual(
      expect.arrayContaining(["MedicaidWaiver", "MAWD", "QMB"]),
    );
    expect(ALERT_PLAYBOOKS.appeal_continued_benefits?.title).toMatch(/continued benefits/i);
  });
});
