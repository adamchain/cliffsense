import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { BRAND_LINE, FOOTER_LIMITS, HERO_DESCRIPTOR, SITE_DISCLAIMER } from "@/components/landing/claims";

const NAV = [
  { label: "The problem", href: "/#problem" },
  { label: "Who it affects", href: "/#cost" },
  { label: "How it helps", href: "/#families" },
  { label: "Pilot", href: "/#pilot" },
] as const;

export function MarketingHeader({
  continueHref,
}: {
  /** When set, show Continue instead of Sign in. */
  continueHref?: string | null;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-cs-border)] bg-[rgba(248,248,250,0.82)] backdrop-blur-[22px] backdrop-saturate-150">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link href="/" className="flex items-center" aria-label="Bene-Watch home">
          <BrandLogo priority className="h-8 w-auto" />
        </Link>
        <nav className="hidden items-center gap-7 text-[13px] font-semibold text-[var(--color-cs-text-secondary)] md:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-[var(--color-cs-text)]">
              {item.label}
            </Link>
          ))}
        </nav>
        {continueHref ? (
          <Link
            href={continueHref}
            className="inline-flex h-9 items-center justify-center rounded-sm bg-[var(--color-cs-navy)] px-4 text-[13px] font-semibold text-white hover:opacity-90"
          >
            Continue
          </Link>
        ) : (
          <Link
            href="/auth/signin"
            className="inline-flex h-9 items-center justify-center rounded-sm bg-[var(--color-cs-navy)] px-4 text-[13px] font-semibold text-white hover:opacity-90"
          >
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}

const FOOTER_GROUPS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Product",
    links: [
      { label: "How it helps", href: "/#families" },
      { label: "Benefits covered", href: "/#solution" },
      { label: "Notices and records", href: "/#tools" },
      { label: "Pilot", href: "/#pilot" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "A father's perspective", href: "/about#perspective" },
      { label: "For organizations", href: "/about#organizations" },
      { label: "Sign in", href: "/auth/signin" },
      { label: "Support", href: "mailto:adam@bene-watch.com,frank@bene-watch.com" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Important information", href: "/legal/disclaimer" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Security", href: "/legal/security" },
      { label: "Data retention", href: "/legal/data-retention" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="bg-[var(--color-cs-surface)]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_3fr]">
          <div>
            <BrandLogo className="h-8 w-auto" />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[var(--color-cs-text-secondary)]">
              {HERO_DESCRIPTOR}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_GROUPS.map((g) => (
              <div key={g.heading}>
                <p className="text-[13px] font-semibold text-[var(--color-cs-text)]">{g.heading}</p>
                <ul className="mt-3 space-y-2">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-[13px] text-[var(--color-cs-text-secondary)] hover:text-[var(--color-cs-brand)]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--color-cs-border)] pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] text-[var(--color-cs-text-muted)]">
              © {new Date().getFullYear()} {BRAND_LINE}. Bene-Watch.com
            </p>
            <p className="text-[12px] text-[var(--color-cs-text-muted)]">{FOOTER_LIMITS}</p>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-[var(--color-cs-text-muted)]">
            {SITE_DISCLAIMER}
          </p>
        </div>
      </div>
    </footer>
  );
}
