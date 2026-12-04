import type { ReactNode } from "react";
import Link from "next/link";
import "./lead-pages.css";

export function PublicFrame({ children }: { children: ReactNode }) {
  return (
    <div className="bwpage bw-site lead-page">
      <header className="bwnav">
        <Link className="bwlogo" href="/" aria-label="Bene-Watch home">
          <img src="/site/img/logo.png" alt="Bene-Watch" />
        </Link>
        <nav className="bwlinks" aria-label="Main">
          <Link href="/how-it-works">How It Works</Link>
          <Link href="/testimonials">Testimonials</Link>
          <Link href="/pilot">Pilot Program</Link>
          <Link href="/partners">Strategic Partners</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="bwright">
          <Link className="bwsign" href="/auth/signin">
            Sign In
          </Link>
        </div>
      </header>
      <main className="lead-main">
        <div className="wrap">{children}</div>
      </main>
    </div>
  );
}
