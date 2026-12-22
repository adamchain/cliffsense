/** The one public address search engines should list. */
export const SITE_ORIGIN = "https://bene-watch.com";

/** Hosts from the previous brand. They stay attached to the service only so they can forward here. */
const RETIRED_HOSTS = new Set(["mybenefitspa.com", "www.mybenefitspa.com"]);

/**
 * Where a request to a retired host should be sent, or null to serve it normally.
 * API routes are left alone: webhooks and in-flight calls must not be redirected.
 */
export function retiredHostRedirect(
  host: string | null | undefined,
  pathname: string,
  search: string,
): string | null {
  const name = (host ?? "").trim().toLowerCase().replace(/:\d+$/, "");
  if (!RETIRED_HOSTS.has(name)) return null;
  if (pathname === "/api" || pathname.startsWith("/api/")) return null;
  const dest = new URL(SITE_ORIGIN);
  // Assigned, not resolved, so a path such as "//example.com" cannot change the host.
  dest.pathname = pathname;
  dest.search = search;
  return dest.toString();
}
