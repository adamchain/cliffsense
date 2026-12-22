import type { MetadataRoute } from "next";
import { RESOURCE_PAGES } from "@/lib/resources/definitions";
import { SITE_ORIGIN } from "@/lib/seo/site";

const PAGES = [
  "/",
  "/about",
  "/how-it-works",
  "/pilot",
  "/partners",
  "/testimonials",
  "/contact",
  "/guides",
  "/priority-access",
  "/mco-inquiry",
  "/press",
  "/press/pennsylvania-pilot",
  "/press/herald-op-ed",
  "/press/pin-parents",
  "/resources",
  "/resources/eligibility-limits",
  "/legal/terms",
  "/legal/privacy",
  "/legal/security",
  "/legal/disclaimer",
  "/legal/data-retention",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...RESOURCE_PAGES.map((page) => `/resources/${page.slug}`)].map((path) => ({
    url: `${SITE_ORIGIN}${path}`,
  }));
}
