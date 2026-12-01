const SKIP_TRAILING_SLASH_PREFIXES = [
  "/api/",
  "/_astro/",
  "/wp-content/",
  "/cdn-cgi/",
  "/.well-known/",
  "/favicon",
];

const FILE_EXTENSION_RE = /\.[a-z0-9]{1,8}$/i;

/**
 * Returns a 301 redirect target ending with a trailing slash when a GET/HEAD
 * HTML route is requested without one, or null when the request should pass through.
 */
export function getTrailingSlashRedirect(pathname: string, search: string, method: string): string | null {
  const upperMethod = method.toUpperCase();
  if (upperMethod !== "GET" && upperMethod !== "HEAD") {
    return null;
  }
  if (!pathname || pathname === "/" || pathname.endsWith("/")) {
    return null;
  }
  if (SKIP_TRAILING_SLASH_PREFIXES.some((prefix) => pathname === prefix.slice(0, -1) || pathname.startsWith(prefix))) {
    return null;
  }
  if (FILE_EXTENSION_RE.test(pathname)) {
    return null;
  }
  return `${pathname}/${search}`;
}

const LEGACY_ARCHIVE_CATEGORY_SLUGS = new Set([
  "attendee-engagement",
  "comparisons-reviews",
  "event-logistics",
  "event-planning",
  "event-planning-strategy",
  "event-production",
  "event-technology",
  "event-technology-ai",
  "industry-trends",
  "product-updates",
]);

const EMPTY_LEGACY_ARCHIVE_SLUGS = new Set(["event-matchmaking", "uncategorized"]);

const LEGACY_PAGINATED_ONLY_PREFIXES: Record<string, string> = {
  "event-marketing": "/blog/category/event-marketing/",
  "event-ticketing": "/blog/",
};

/**
 * Redirects retired WordPress root-level archives (old category and author
 * pages) to their surviving Astro equivalents. Root `/event-marketing/` and
 * `/event-ticketing/` are live pages, so only their paginated variants move.
 */
export function getLegacyArchiveRedirect(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/author" || path.startsWith("/author/")) {
    return "/blog/";
  }

  const match = path.match(/^\/([^/]+)(?:\/page\/\d+)?$/);
  if (!match) return null;
  const [, slug] = match;
  const isPaginated = /\/page\/\d+$/.test(path);

  if (EMPTY_LEGACY_ARCHIVE_SLUGS.has(slug)) {
    return "/blog/";
  }
  if (LEGACY_ARCHIVE_CATEGORY_SLUGS.has(slug)) {
    return `/blog/category/${slug}/`;
  }
  if (isPaginated && LEGACY_PAGINATED_ONLY_PREFIXES[slug]) {
    return LEGACY_PAGINATED_ONLY_PREFIXES[slug];
  }
  return null;
}

/**
 * Programmatic feature × event-type routes that fold into a hub or an
 * event-type page. Each key is the retired path without a trailing slash;
 * each value is the exact 200 target. The 19 keepers and 13 noindex routes
 * are deliberately absent — they must never match this map.
 */
const PROGRAMMATIC_CONSOLIDATIONS: Record<string, string> = {
  // Event ticketing → hub or surviving corporate registration keeper
  "/event-ticketing/hybrid-events": "/event-ticketing/",
  "/event-ticketing/networking-events": "/event-ticketing/",
  "/event-ticketing/corporate-events": "/event-registration/corporate-events/",

  // Event check-in → check-in hub
  "/event-check-in/award-ceremonies": "/event-check-in/",
  "/event-check-in/corporate-events": "/event-check-in/",
  "/event-check-in/fundraising-events": "/event-check-in/",
  "/event-check-in/hybrid-events": "/event-check-in/",
  "/event-check-in/networking-events": "/event-check-in/",

  // Event analytics → analytics hub
  "/event-analytics/fundraising-events": "/event-analytics/",
  "/event-analytics/hybrid-events": "/event-analytics/",
  "/event-analytics/networking-events": "/event-analytics/",
  "/event-analytics/workshops": "/event-analytics/",

  // AI photo gallery → gallery hub
  "/ai-photo-gallery/corporate-events": "/ai-photo-gallery/",
  "/ai-photo-gallery/fundraising-events": "/ai-photo-gallery/",
  "/ai-photo-gallery/networking-events": "/ai-photo-gallery/",
  "/ai-photo-gallery/workshops": "/ai-photo-gallery/",

  // Live polling & Q&A → polling hub
  "/live-polling-qa/fundraising-events": "/live-polling-qa/",
  "/live-polling-qa/hybrid-events": "/live-polling-qa/",
  "/live-polling-qa/networking-events": "/live-polling-qa/",

  // Academic conference variants → event-type authority page
  "/event-ticketing/academic-conferences": "/use-cases/academic-conferences/",
  "/event-registration/academic-conferences": "/use-cases/academic-conferences/",
  "/event-check-in/academic-conferences": "/use-cases/academic-conferences/",
  "/event-analytics/academic-conferences": "/use-cases/academic-conferences/",
  "/live-polling-qa/academic-conferences": "/use-cases/academic-conferences/",

  // Registration variants → event-type authority pages
  "/event-registration/trade-shows": "/use-cases/trade-shows/",
  "/event-registration/fundraising-events": "/use-cases/fundraising-events/",
  "/event-registration/hybrid-events": "/use-cases/hybrid-events/",
  "/event-registration/networking-events": "/use-cases/networking-events/",
};

/**
 * Returns the exact 301 target for a retired programmatic feature × event-type
 * route, with or without a trailing slash, or null for every other path.
 * Deliberately pure: the sitemap imports it to exclude the same 28 URLs.
 */
export function getProgrammaticConsolidationRedirect(pathname: string): string | null {
  if (!pathname) return null;
  const path = pathname.replace(/\/+$/, "") || "/";
  return PROGRAMMATIC_CONSOLIDATIONS[path] ?? null;
}

export const CONTENT_SECURITY_POLICY = [
  "default-src 'self' https: data: blob:",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms https://scripts.clarity.ms https://static.cloudflareinsights.com https://eventhex.ai https://cms.eventhex.ai",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https:",
  "frame-src 'self' https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

/**
 * Applies standard edge security headers on Worker responses and CSP on HTML pages.
 */
export function applySecurityHeaders(headers: Headers, isHtml: boolean): void {
  headers.set("strict-transport-security", "max-age=31536000");
  headers.set("x-content-type-options", "nosniff");
  headers.set("x-frame-options", "SAMEORIGIN");
  headers.set("referrer-policy", "strict-origin-when-cross-origin");
  headers.set("permissions-policy", "camera=(), microphone=(), geolocation=(), payment=()");
  if (isHtml) {
    headers.set("content-security-policy", CONTENT_SECURITY_POLICY);
  }
}

const DYNAMIC_CACHE_PREFIXES = ["/blog/", "/news/", "/wp-content/"];
const SITEMAP_CACHE_PREFIXES = ["/sitemap-", "/robots.txt", "/llms"];

/**
 * Computes the edge/browser Cache-Control header, ensuring error responses
 * (4xx/5xx) are never cached at the CDN edge or in browsers.
 */
export function getCacheControlHeader(pathname: string, status: number): string {
  if (status >= 400) {
    return "no-store";
  }
  if (SITEMAP_CACHE_PREFIXES.some((p) => pathname.startsWith(p))) {
    return "public, s-maxage=3600, max-age=60, stale-while-revalidate=86400";
  }
  if (DYNAMIC_CACHE_PREFIXES.some((p) => pathname.startsWith(p))) {
    return "public, s-maxage=900, max-age=60, stale-while-revalidate=86400";
  }
  return "public, s-maxage=86400, max-age=300, stale-while-revalidate=604800";
}
