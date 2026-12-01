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
