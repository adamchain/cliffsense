import type { ReactNode } from "react";
import Link from "next/link";
import "./lead-pages.css";

const LINKS = [
  ["/how-it-works", "How It Works"],
  ["/resources", "Definitions & Resources"],
  ["/pilot", "Pilot Program"],
  ["/partners", "Strategic Partners"],
] as const;

const ABOUT_LINKS = [
  ["/testimonials", "Testimonials"],
  ["/press", "Press & Events"],
] as const;

const END_LINKS = [["/contact", "Contact"]] as const;

function NavLinks({ links }: { links: ReadonlyArray<readonly [string, string]> }) {
  return (
    <>
      {links.map(([href, label]) => (
        <Link key={href} href={href}>
          {label}
        </Link>
      ))}
    </>
  );
}

export function PublicFrame({ children }: { children: ReactNode }) {
  return (
    <div className="bwpage bw-site lead-page">
      <header className="bwnav">
        <Link className="bwlogo" href="/" aria-label="Bene-Watch home">
          <img src="/site/img/logo.png" alt="Bene-Watch" />
        </Link>
        <nav className="bwlinks" aria-label="Main">
          <NavLinks links={LINKS} />
          <div className="bwdrop">
            <button type="button" className="bwdrop-btn" aria-haspopup="true">
              About
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="bwdrop-menu">
              <NavLinks links={ABOUT_LINKS} />
            </div>
          </div>
          <NavLinks links={END_LINKS} />
        </nav>
        <div className="bwright">
          <Link className="bwsign" href="/auth/signin">
            Sign In
          </Link>
          <details className="bwmenu">
            <summary aria-label="Open menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav className="panel" aria-label="Main">
              <NavLinks links={LINKS} />
              <span className="pcap">About</span>
              <div className="psub">
                <NavLinks links={ABOUT_LINKS} />
              </div>
              <NavLinks links={END_LINKS} />
            </nav>
          </details>
        </div>
      </header>
      <main className="lead-main">{children}</main>
      <footer className="bwfoot">
        <div className="fwrap">
          <div className="fgrid">
            <div className="fbrand">
              <img src="/site/img/logo.png" alt="Bene-Watch" style={{ height: 40, width: "auto", display: "block" }} />
              <p style={{ margin: "20px 0 0", maxWidth: 360, fontSize: 15, lineHeight: 1.6, color: "#5B667A" }}>
                The benefit-continuity watchdog for households, caregivers and the organizations that support them.
              </p>
              <p style={{ margin: "14px 0 0", fontSize: 15, fontWeight: 700, color: "#0F2F5F" }}>
                Keep watch. Stay ready. Protect your benefits.
              </p>
            </div>
            <div className="fcol">
              <span className="fcap">Site</span>
              <Link href="/">Home</Link>
              <Link href="/how-it-works">How It Works</Link>
              <Link href="/priority-access">Priority Access</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/auth/signin">Sign In</Link>
            </div>
            <div className="fcol">
              <span className="fcap">Legal</span>
              <Link href="/legal/disclaimer">Important information</Link>
              <Link href="/legal/privacy">Privacy</Link>
              <Link href="/legal/terms">Terms</Link>
              <Link href="/legal/security">Security</Link>
            </div>
          </div>
          <div className="legal">
            <p>
              Bene-Watch works alongside official systems. It does not determine eligibility, provide legal advice or guarantee benefit continuation.
            </p>
            <p style={{ margin: 0 }}>© 2026 Bene-Watch is a brand of P3 Development Partners LLC | Bene-Watch.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
