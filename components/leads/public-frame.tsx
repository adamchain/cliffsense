import type { ReactNode } from "react";
import "./lead-pages.css";

export function PublicFrame({ children }: { children: ReactNode }) {
  return (
    <div className="bwpage bw-site lead-page">
      <header className="bwnav">
        <a className="bwlogo" href="/" aria-label="Bene-Watch home">
          <img src="/site/img/logo.png" alt="Bene-Watch" />
        </a>
        <nav className="bwlinks" aria-label="Main">
          <a href="/how-it-works">How It Works</a>
          <a href="/testimonials">Testimonials</a>
          <a href="/pilot">Pilot Program</a>
          <a href="/partners">Strategic Partners</a>
          <a href="/contact">Contact</a>
        </nav>
        <div className="bwright">
          <a className="bwsign" href="/auth/signin">
            Sign In
          </a>
        </div>
      </header>
      <main className="lead-main">
        <div className="wrap">{children}</div>
      </main>
    </div>
  );
}
