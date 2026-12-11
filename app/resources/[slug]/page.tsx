import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicFrame } from "@/components/leads/public-frame";
import { RESOURCE_PAGES, resourceBySlug } from "@/lib/resources/definitions";
import "../resources.css";

export function generateStaticParams() {
  return RESOURCE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = resourceBySlug((await params).slug);
  if (!page) return {};
  return { title: `${page.title} — Definitions and Resources — Bene-Watch`, description: page.summary };
}

function questions(text: string): string[] {
  return text.match(/[^?]+\?/g)?.map((q) => q.trim()) ?? [text];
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
            <p className="dek">{page.summary}</p>
            <article className="res-article">
              {page.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.heading === "Questions to explore" ? (
                    <ul>
                      {questions(section.text).map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{section.text}</p>
                  )}
                </section>
              ))}
              <h2>Official resources</h2>
              <ul>
                {page.official.map((link) => (
                  <li key={link.url}>
                    {link.label} — <a href={link.url} rel="noopener" target="_blank">{link.url.replace(/^https:\/\//, "")}</a>
                  </li>
                ))}
              </ul>
              <div className="res-cta">
                <Link className="btn btn-g" href={page.howItWorks}>
                  See how Bene-Watch can help
                </Link>
                <Link className="btn btn-o" href="/priority-access">
                  Join the Priority Access List
                </Link>
                <Link className="btn btn-l" href="/resources">
                  Return to Definitions and Resources
                </Link>
              </div>
              <p className="res-note">
                Educational information only. Confirm current rules with the responsible agency or qualified
                professional. Joining the Priority Access List does not enroll you in the beta or start a paid subscription.
              </p>
            </article>
          </div>
        </section>
      </PublicFrame>
    </>
  );
}
