import type { MiddlewareHandler } from "astro";
import { getPostBySlug } from "./lib/wordpress";
import { getLegacyBlogRedirect } from "./lib/blog-redirects";
import { applySecurityHeaders, getTrailingSlashRedirect } from "./lib/seo-middleware";

/** Paths that fetch live WordPress data and should not be cached long. */
const DYNAMIC_PATTERNS = ["/blog/", "/news/", "/wp-content/"];

/** Sitemap / robots / llms endpoints need short cache for freshness. */
const SITEMAP_PATTERNS = ["/sitemap-", "/robots.txt", "/llms"];

/** Known Astro route prefixes — skip blog slug lookup for multi-segment paths under these. */
const SKIP_BLOG_LOOKUP = [
  "/blog/", "/news/", "/wp-content/", "/sitemap-", "/robots.txt", "/llms", "/manifest.json", "/.well-known/", "/_astro/", "/favicon",
];

function redirect301(to: string): Response {
  return new Response(null, { status: 301, headers: { location: to } });
}

export const onRequest: MiddlewareHandler = async (_context, next) => {
  const url = new URL(_context.request.url);
  const path = url.pathname;

  // --- 301 Redirects ---

  // Old WordPress sitemap URLs and /sitemap.xml alias → Astro sitemap index
  if (path === "/wp-sitemap.xml" || path === "/sitemap_index.xml" || path === "/sitemap.xml") {
    return redirect301("/sitemap-index.xml");
  }

  // Renamed and consolidated articles, with or without the old /blog/ prefix.
  const blogRedirect = getLegacyBlogRedirect(path);
  if (blogRedirect) return redirect301(blogRedirect);

  // Orphan pages that no longer exist → redirect to relevant content
  if (path === "/ai-event-tech/") {
    return redirect301("/ai-event-copilot/");
  }

  // Dead internal targets still linked from older blog posts and pages (2026-11-01 audit).
  const orphanRedirects: Record<string, string> = {
    "/ai-smart-connect": "/enhance-networking-ai-smart-connect/",
    "/home-new": "/",
    "/contact": "/contact-en/",
    "/event-management": "/features/",
    "/features/registration": "/event-registration/",
    "/features/live-transcription": "/ai-session-recap/",
    "/badge-certificate-designer": "/badge-builder/",
  };
  const orphanTarget = orphanRedirects[path.replace(/\/$/, "")];
  if (orphanTarget) return redirect301(orphanTarget);

  // Pricing page retired (2026-10-11) — send visitors to a demo instead.
  if (path === "/pricing/" || path === "/pricing") {
    return redirect301("/book-a-demo/");
  }

  // Old WordPress /feature/{slug}/ → /{slug}/
  if (path.startsWith("/feature/")) {
    const featureSlug = path.replace(/^\/feature\//, "").replace(/\/$/, "");
    if (featureSlug === "" || featureSlug === "feature") {
      return redirect301("/features/");
    }
    return redirect301(`/${featureSlug}/`);
  }

  // Trailing-slash normalization on GET/HEAD HTML routes
  const slashRedirect = getTrailingSlashRedirect(path, url.search, _context.request.method);
  if (slashRedirect) return redirect301(slashRedirect);

  const response = await next();

  // --- Blog slug fallback: root-level /{slug}/ → redirect to /blog/{slug}/ ---
  // Old WordPress blog posts lived at /{slug}/. Check if a 404 at root level
  // is actually a blog post, and if so redirect to /blog/{slug}/.
  if (response.status === 404 && !SKIP_BLOG_LOOKUP.some((p) => path.startsWith(p))) {
    const slug = path.replace(/^\//, "").replace(/\/$/, "");
    if (slug && !slug.includes("/")) {
      try {
        const post = await getPostBySlug(slug);
        if (post) {
          return redirect301(`/blog/${slug}/`);
        }
      } catch {
        // WP API unreachable — fall through to 404
      }
    }
  }

  // Static assets served by Cloudflare Assets binding already have good caching.
  // Only add cache & security headers for HTML, XML, and text pages rendered by the Worker.
  const ct = response.headers.get("content-type") || "";
  if (
    !ct.includes("text/html") &&
    !ct.includes("text/xml") &&
    !ct.includes("application/xml") &&
    !ct.includes("text/plain")
  ) {
    return response;
  }

  const headers = new Headers(response.headers);
  applySecurityHeaders(headers, ct.includes("text/html"));

  if (SITEMAP_PATTERNS.some((p) => path.startsWith(p))) {
    headers.set("cache-control", "public, s-maxage=3600, max-age=60, stale-while-revalidate=86400");
  } else if (DYNAMIC_PATTERNS.some((p) => path.startsWith(p))) {
    // Blog/news pages: CDN cache with long SWR to eliminate origin TTFB stalls
    headers.set("cache-control", "public, s-maxage=900, max-age=60, stale-while-revalidate=86400");
  } else {
    // Static marketing pages: aggressive CDN caching with SWR
    headers.set("cache-control", "public, s-maxage=86400, max-age=300, stale-while-revalidate=604800");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
