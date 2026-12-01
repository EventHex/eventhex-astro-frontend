import type { MiddlewareHandler } from "astro";
import { getPostBySlug } from "./lib/wordpress";
import { getLegacyBlogRedirect } from "./lib/blog-redirects";
import { applySecurityHeaders, getCacheControlHeader, getLegacyArchiveRedirect, getProgrammaticConsolidationRedirect, getTrailingSlashRedirect } from "./lib/seo-middleware";

/** Known Astro route prefixes — skip blog slug lookup for multi-segment paths under these. */
const SKIP_BLOG_LOOKUP = [
  "/blog/", "/news/", "/wp-content/", "/sitemap-", "/robots.txt", "/llms", "/manifest.json", "/.well-known/", "/_astro/", "/favicon",
];

function redirect301(to: string): Response {
  const headers = new Headers({ location: to });
  applySecurityHeaders(headers, false);
  return new Response(null, { status: 301, headers });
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

  // Old WordPress /feature/{slug}/ → /{slug}/
  if (path.startsWith("/feature/")) {
    const featureSlug = path.replace(/^\/feature\//, "").replace(/\/$/, "");
    if (featureSlug === "" || featureSlug === "feature") {
      return redirect301("/features/");
    }
    return redirect301(`/${featureSlug}/`);
  }

  // Retired WordPress root-level archives (/author/*, legacy category pages)
  // → surviving blog archives. Runs before trailing-slash normalization.
  const archiveRedirect = getLegacyArchiveRedirect(path);
  if (archiveRedirect) return redirect301(archiveRedirect);

  // Programmatic feature × event-type consolidations (28 routes) → the exact
  // surviving hub or event-type page. Runs before trailing-slash normalization
  // so both /path and /path/ resolve in a single hop.
  const consolidationRedirect = getProgrammaticConsolidationRedirect(path);
  if (consolidationRedirect) return redirect301(consolidationRedirect);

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
  headers.set("cache-control", getCacheControlHeader(path, response.status));

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
