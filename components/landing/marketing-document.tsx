import "server-only";
import fs from "fs";
import path from "path";
import { PressFilter } from "./press-filter";

export type MarketingPage =
  | "home"
  | "how-it-works"
  | "testimonials"
  | "pilot"
  | "partners"
  | "contact"
  | "press"
  | "press-herald-op-ed"
  | "press-pennsylvania-pilot"
  | "event-pin-parents";

function readPage(file: string) {
  return fs.readFileSync(path.join(process.cwd(), "content/marketing", file), "utf8");
}

const HTML: Record<MarketingPage, string> = {
  home: readPage("home.html"),
  "how-it-works": readPage("how-it-works.html"),
  testimonials: readPage("testimonials.html"),
  pilot: readPage("pilot.html"),
  partners: readPage("partners.html"),
  contact: readPage("contact.html"),
  press: readPage("press.html"),
  "press-herald-op-ed": readPage("press-herald-op-ed.html"),
  "press-pennsylvania-pilot": readPage("press-pennsylvania-pilot.html"),
  "event-pin-parents": readPage("event-pin-parents.html"),
};

export function MarketingDocument({ page }: { page: MarketingPage }) {
  const html = HTML[page];
  // The Press & Events listing and its story pages share one stylesheet.
  const css = page.startsWith("press") || page.startsWith("event-") ? "press" : page;

  return (
    <>
      <link rel="stylesheet" href="/site/css/site.css" />
      <link rel="stylesheet" href={`/site/css/${css}.css`} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {page === "press" ? <PressFilter /> : null}
    </>
  );
}
