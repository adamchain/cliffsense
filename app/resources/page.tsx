import Link from "next/link";
import type { Metadata } from "next";
import { PublicFrame } from "@/components/leads/public-frame";
import { RESOURCE_GROUPS, RESOURCES_DISCLAIMER, resourceBySlug } from "@/lib/resources/definitions";
import { ResourceSearch } from "./resource-search";
import "./resources.css";

export const metadata: Metadata = {
  title: "Definitions and Resources — Bene-Watch",
  description:
    "Plain-language guides to SSI, SSDI, DAC, Pennsylvania Medicaid, Medicare, SNAP, special needs trusts, ABLE accounts and caregiver authority: what to monitor, what to report and which records to keep.",
};

export default function ResourcesHubPage() {
  const groups = RESOURCE_GROUPS.map((group) => ({
    name: group.name,
    pages: group.slugs.map((slug) => resourceBySlug(slug)!).filter(Boolean),
  }));
  return (
    <>
      <link rel="stylesheet" href="/site/css/site.css" />
      <PublicFrame>
        <section className="light lead-hero">
          <div className="wrap res-wrap">
            <p className="cap" style={{ margin: 0, color: "#C26C07" }}>
              Definitions and Resources
            </p>
            <h1>Understand your benefits</h1>
            <p className="dek">
              Learn what you need to monitor, what changes to report, which documents to keep and how Bene-Watch is
              designed to help you stay organized. Select every benefit you receive. The same financial or household
              change may affect different programs differently.
            </p>
            <ResourceSearch
              groups={groups.map((g) => ({
                name: g.name,
                pages: g.pages.map((p) => ({ slug: p.slug, title: p.title, summary: p.summary })),
              }))}
            />
            <p className="res-note">
              Looking for figures? See the <Link href="/resources/eligibility-limits">2026 eligibility limits</Link>.
            </p>
            <p className="res-note">{RESOURCES_DISCLAIMER}</p>
          </div>
        </section>
      </PublicFrame>
    </>
  );
}
