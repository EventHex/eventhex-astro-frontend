import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applySecurityHeaders,
  CONTENT_SECURITY_POLICY,
  getCacheControlHeader,
  getLegacyArchiveRedirect,
  getTrailingSlashRedirect,
} from "../src/lib/seo-middleware.ts";

describe("getLegacyArchiveRedirect", () => {
  it("redirects author archives to the blog index", () => {
    for (const path of ["/author", "/author/", "/author/amjad", "/author/amjad/"]) {
      assert.equal(getLegacyArchiveRedirect(path), "/blog/", path);
    }
  });

  it("redirects retired root category archives, with and without pagination", () => {
    const categories = [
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
    ];
    for (const slug of categories) {
      const expected = `/blog/category/${slug}/`;
      assert.equal(getLegacyArchiveRedirect(`/${slug}`), expected, slug);
      assert.equal(getLegacyArchiveRedirect(`/${slug}/`), expected, slug);
      assert.equal(getLegacyArchiveRedirect(`/${slug}/page/2`), expected, `${slug} page 2`);
      assert.equal(getLegacyArchiveRedirect(`/${slug}/page/12/`), expected, `${slug} page 12`);
    }
  });

  it("redirects empty legacy categories to the blog index", () => {
    for (const slug of ["event-matchmaking", "uncategorized"]) {
      assert.equal(getLegacyArchiveRedirect(`/${slug}`), "/blog/", slug);
      assert.equal(getLegacyArchiveRedirect(`/${slug}/`), "/blog/", slug);
      assert.equal(getLegacyArchiveRedirect(`/${slug}/page/3/`), "/blog/", slug);
    }
  });

  it("only redirects paginated event-marketing and event-ticketing archives", () => {
    assert.equal(getLegacyArchiveRedirect("/event-marketing/page/2/"), "/blog/category/event-marketing/");
    assert.equal(getLegacyArchiveRedirect("/event-marketing/page/2"), "/blog/category/event-marketing/");
    assert.equal(getLegacyArchiveRedirect("/event-ticketing/page/3/"), "/blog/");

    // Live Astro pages — must never redirect.
    assert.equal(getLegacyArchiveRedirect("/event-marketing/"), null);
    assert.equal(getLegacyArchiveRedirect("/event-marketing"), null);
    assert.equal(getLegacyArchiveRedirect("/event-ticketing/"), null);
    assert.equal(getLegacyArchiveRedirect("/event-ticketing"), null);
  });

  it("leaves live routes, nested blog paths and files untouched", () => {
    for (const path of [
      "/",
      "/blog/",
      "/blog/category/event-technology/",
      "/blog/category/event-technology/page/2/",
      "/features/",
      "/event-registration/",
      "/news/",
      "/sitemap-index.xml",
      "/attendee-engagement/extra/",
    ]) {
      assert.equal(getLegacyArchiveRedirect(path), null, path);
    }
  });
});

describe("getTrailingSlashRedirect", () => {
  it("redirects GET and HEAD page routes without a trailing slash", () => {
    assert.equal(getTrailingSlashRedirect("/features", "", "GET"), "/features/");
    assert.equal(getTrailingSlashRedirect("/blog", "?page=2", "GET"), "/blog/?page=2");
    assert.equal(getTrailingSlashRedirect("/about-us", "", "head"), "/about-us/");
  });

  it("skips root and already trailing-slashed routes", () => {
    assert.equal(getTrailingSlashRedirect("/", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/features/", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/blog/", "?page=2", "GET"), null);
  });

  it("skips non-GET/HEAD requests", () => {
    assert.equal(getTrailingSlashRedirect("/book-a-demo", "", "POST"), null);
    assert.equal(getTrailingSlashRedirect("/api/lead", "", "PUT"), null);
  });

  it("keeps the pricing page indexable and only normalizes its trailing slash", () => {
    assert.equal(getTrailingSlashRedirect("/pricing", "", "GET"), "/pricing/");
    assert.equal(getTrailingSlashRedirect("/pricing/", "", "GET"), null);
  });

  it("skips system prefixes and file extensions", () => {
    assert.equal(getTrailingSlashRedirect("/api/health", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/_astro/main.css", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/wp-content/uploads/a.png", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/.well-known/security.txt", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/favicon.ico", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/sitemap-index.xml", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/llms.txt", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/llms-full.txt", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/manifest.json", "", "GET"), null);
    assert.equal(getTrailingSlashRedirect("/robots.txt", "", "GET"), null);
  });
});

describe("applySecurityHeaders", () => {
  it("sets standard security headers and CSP on HTML responses", () => {
    const headers = new Headers();
    applySecurityHeaders(headers, true);

    assert.equal(headers.get("strict-transport-security"), "max-age=31536000");
    assert.equal(headers.get("x-content-type-options"), "nosniff");
    assert.equal(headers.get("x-frame-options"), "SAMEORIGIN");
    assert.equal(headers.get("referrer-policy"), "strict-origin-when-cross-origin");
    assert.match(headers.get("permissions-policy") ?? "", /camera=\(\)/);
    assert.equal(headers.get("content-security-policy"), CONTENT_SECURITY_POLICY);
    assert.match(CONTENT_SECURITY_POLICY, /googletagmanager\.com/);
    assert.match(CONTENT_SECURITY_POLICY, /clarity\.ms/);
  });

  it("sets base headers without CSP on non-HTML responses", () => {
    const headers = new Headers();
    applySecurityHeaders(headers, false);

    assert.equal(headers.get("x-content-type-options"), "nosniff");
    assert.equal(headers.get("content-security-policy"), null);
  });
});

describe("getCacheControlHeader", () => {
  it("returns no-store for 4xx and 5xx error responses", () => {
    assert.equal(getCacheControlHeader("/", 404), "no-store");
    assert.equal(getCacheControlHeader("/blog/", 404), "no-store");
    assert.equal(getCacheControlHeader("/sitemap-index.xml", 500), "no-store");
  });

  it("returns short CDN TTL for sitemap, robots, and llms endpoints", () => {
    const expected = "public, s-maxage=3600, max-age=60, stale-while-revalidate=86400";
    assert.equal(getCacheControlHeader("/sitemap-index.xml", 200), expected);
    assert.equal(getCacheControlHeader("/robots.txt", 200), expected);
    assert.equal(getCacheControlHeader("/llms.txt", 200), expected);
    assert.equal(getCacheControlHeader("/llms-full.txt", 200), expected);
  });

  it("returns medium CDN TTL for dynamic WordPress blog and news routes", () => {
    const expected = "public, s-maxage=900, max-age=60, stale-while-revalidate=86400";
    assert.equal(getCacheControlHeader("/blog/", 200), expected);
    assert.equal(getCacheControlHeader("/blog/post/", 200), expected);
    assert.equal(getCacheControlHeader("/news/", 200), expected);
  });

  it("returns long CDN TTL for static marketing routes", () => {
    const expected = "public, s-maxage=86400, max-age=300, stale-while-revalidate=604800";
    assert.equal(getCacheControlHeader("/", 200), expected);
    assert.equal(getCacheControlHeader("/features/", 200), expected);
  });
});
