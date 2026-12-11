import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicFrame } from "@/components/leads/public-frame";
import { RESOURCE_PAGES, RESOURCES_REVIEWED, resourceBySlug } from "@/lib/resources/definitions";
import { OpenFromHash } from "./open-from-hash";
import "../resources.css";

export function generateStaticParams() {
  return RESOURCE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = resourceBySlug((await params).slug);
  if (!page) return {};
  return { title: `${page.title} — Definitions and Resources — Bene-Watch`, description: page.summary };
}

export default async function ResourcePageView({ params }: { params: Promise<{ slug: string }> }) {
  const page = resourceBySlug((await params).slug);
  if (!page) notFound();
  return (
    <>
      <link rel="stylesheet" href="/site/css/site.css" />
      <PublicFrame>
        <section className="light lead-hero">
          <div className="wrap res-wrap">
            <nav className="res-crumbs" aria-label="Breadcrumb">
              <Link href="/resources">Definitions and Resources</Link> › {page.group} › {page.short}
            </nav>
            <h1>{page.title}</h1>
            {page.introHtml ? (
              <div className="res-intro" dangerouslySetInnerHTML={{ __html: page.introHtml }} />
            ) : null}
            <p className="res-reviewed">Reviewed {RESOURCES_REVIEWED}. Select a source number to open the agency reference.</p>
            <nav className="res-toc" aria-label="On this page">
              {page.sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.heading}
                </a>
              ))}
            </nav>
            <article className="res-article">
              {page.sections.map((section, index) => (
                <details key={section.id} id={section.id} className="res-section" open={index === 0}>
                  <summary>
                    <h2>{section.heading}</h2>
                  </summary>
                  <div className="res-body" dangerouslySetInnerHTML={{ __html: section.html }} />
                </details>
              ))}
              <OpenFromHash />
              <div className="res-cta">
                <Link className="btn btn-g" href={page.howItWorks}>
                  See how Bene-Watch can help
                </Link>
                <Link className="btn btn-l" href="/priority-access">
                  Ask to Join the Beta
                </Link>
                <Link className="btn btn-l" href="/resources">
                  Return to Definitions and Resources
                </Link>
              </div>
              <p className="res-note">
                Educational information only. Examples use fictional households. Confirm current rules with the
                responsible agency or qualified professional. Asking to join does not enroll you in the beta or start a
                paid subscription.
              </p>
            </article>
          </div>
        </section>
      </PublicFrame>
    </>
  );
}
