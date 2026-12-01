import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applySecurityHeaders,
  CONTENT_SECURITY_POLICY,
  getCacheControlHeader,
  getLegacyArchiveRedirect,
  getProgrammaticConsolidationRedirect,
  getTrailingSlashRedirect,
} from "../src/lib/seo-middleware.ts";
import { featureEventTypeData } from "../src/lib/programmatic/feature-event-type-data.ts";

/** The 28 programmatic routes retired by the 2026-12-01 triage. */
const PROGRAMMATIC_CONSOLIDATIONS: Record<string, string> = {
  "/event-ticketing/hybrid-events": "/event-ticketing/",
  "/event-ticketing/networking-events": "/event-ticketing/",
  "/event-ticketing/corporate-events": "/event-registration/corporate-events/",
  "/event-check-in/award-ceremonies": "/event-check-in/",
  "/event-check-in/corporate-events": "/event-check-in/",
  "/event-check-in/fundraising-events": "/event-check-in/",
  "/event-check-in/hybrid-events": "/event-check-in/",
  "/event-check-in/networking-events": "/event-check-in/",
  "/event-analytics/fundraising-events": "/event-analytics/",
  "/event-analytics/hybrid-events": "/event-analytics/",
  "/event-analytics/networking-events": "/event-analytics/",
  "/event-analytics/workshops": "/event-analytics/",
  "/ai-photo-gallery/corporate-events": "/ai-photo-gallery/",
  "/ai-photo-gallery/fundraising-events": "/ai-photo-gallery/",
  "/ai-photo-gallery/networking-events": "/ai-photo-gallery/",
  "/ai-photo-gallery/workshops": "/ai-photo-gallery/",
  "/live-polling-qa/fundraising-events": "/live-polling-qa/",
  "/live-polling-qa/hybrid-events": "/live-polling-qa/",
  "/live-polling-qa/networking-events": "/live-polling-qa/",
  "/event-ticketing/academic-conferences": "/use-cases/academic-conferences/",
  "/event-registration/academic-conferences": "/use-cases/academic-conferences/",
  "/event-check-in/academic-conferences": "/use-cases/academic-conferences/",
  "/event-analytics/academic-conferences": "/use-cases/academic-conferences/",
  "/live-polling-qa/academic-conferences": "/use-cases/academic-conferences/",
  "/event-registration/trade-shows": "/use-cases/trade-shows/",
  "/event-registration/fundraising-events": "/use-cases/fundraising-events/",
  "/event-registration/hybrid-events": "/use-cases/hybrid-events/",
  "/event-registration/networking-events": "/use-cases/networking-events/",
};

/** The 19 KEEP/ENRICH routes — these must never be redirected. */
const PROGRAMMATIC_KEEPERS = [
  "/event-ticketing/conferences/",
  "/event-ticketing/fundraising-events/",
  "/event-ticketing/trade-shows/",
  "/event-ticketing/workshops/",
  "/event-registration/conferences/",
  "/event-registration/corporate-events/",
  "/event-registration/workshops/",
  "/event-check-in/conferences/",
  "/event-check-in/trade-shows/",
  "/event-check-in/workshops/",
  "/event-analytics/conferences/",
  "/event-analytics/corporate-events/",
  "/event-analytics/trade-shows/",
  "/ai-photo-gallery/award-ceremonies/",
  "/ai-photo-gallery/conferences/",
  "/ai-photo-gallery/trade-shows/",
  "/live-polling-qa/conferences/",
  "/live-polling-qa/corporate-events/",
  "/live-polling-qa/workshops/",
];

/** The 13 NOINDEX routes — live, but never 301'd and never in the sitemap. */
const PROGRAMMATIC_NOINDEX = [
  "/event-ticketing/award-ceremonies/",
  "/event-ticketing/product-launches/",
  "/event-registration/award-ceremonies/",
  "/event-registration/product-launches/",
  "/event-check-in/product-launches/",
  "/event-analytics/award-ceremonies/",
  "/event-analytics/product-launches/",
  "/ai-photo-gallery/academic-conferences/",
  "/ai-photo-gallery/hybrid-events/",
  "/ai-photo-gallery/product-launches/",
  "/live-polling-qa/award-ceremonies/",
  "/live-polling-qa/product-launches/",
  "/live-polling-qa/trade-shows/",
];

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

describe("getProgrammaticConsolidationRedirect", () => {
  it("redirects all 28 consolidated routes, with and without a trailing slash", () => {
    assert.equal(Object.keys(PROGRAMMATIC_CONSOLIDATIONS).length, 28);
    for (const [path, target] of Object.entries(PROGRAMMATIC_CONSOLIDATIONS)) {
      assert.equal(getProgrammaticConsolidationRedirect(path), target, path);
      assert.equal(getProgrammaticConsolidationRedirect(`${path}/`), target, `${path}/`);
    }
  });

  it("returns null for all 19 keepers", () => {
    for (const path of PROGRAMMATIC_KEEPERS) {
      assert.equal(getProgrammaticConsolidationRedirect(path), null, path);
      assert.equal(getProgrammaticConsolidationRedirect(path.replace(/\/$/, "")), null, path);
    }
  });

  it("returns null for all 13 noindex routes", () => {
    for (const path of PROGRAMMATIC_NOINDEX) {
      assert.equal(getProgrammaticConsolidationRedirect(path), null, path);
      assert.equal(getProgrammaticConsolidationRedirect(path.replace(/\/$/, "")), null, path);
    }
  });

  it("never chains a redirect and always targets a trailing-slashed page", () => {
    for (const [path, target] of Object.entries(PROGRAMMATIC_CONSOLIDATIONS)) {
      assert.match(target, /\/$/, path);
      assert.equal(getProgrammaticConsolidationRedirect(target), null, `${path} → ${target}`);
    }
  });

  it("partitions the 60 programmatic routes into 19 / 28 / 13 without overlap", () => {
    const all = [
      ...PROGRAMMATIC_KEEPERS,
      ...Object.keys(PROGRAMMATIC_CONSOLIDATIONS),
      ...PROGRAMMATIC_NOINDEX,
    ];
    assert.equal(PROGRAMMATIC_KEEPERS.length, 19);
    assert.equal(PROGRAMMATIC_NOINDEX.length, 13);
    assert.equal(Object.keys(PROGRAMMATIC_CONSOLIDATIONS).length, 28);
    assert.equal(all.length, 60);
    assert.equal(new Set(all).size, 60);
  });

  it("agrees with the data file's keep and noindex buckets", () => {
    const dataNoindex = featureEventTypeData
      .filter((entry) => entry.noindex === true)
      .map((entry) => `/${entry.feature}/${entry.eventType}/`)
      .sort();
    assert.deepEqual(dataNoindex, [...PROGRAMMATIC_NOINDEX].sort());

    const dataKeepers = featureEventTypeData
      .filter(
        (entry) =>
          entry.noindex !== true &&
          getProgrammaticConsolidationRedirect(`/${entry.feature}/${entry.eventType}/`) === null
      )
      .map((entry) => `/${entry.feature}/${entry.eventType}/`)
      .sort();
    assert.deepEqual(dataKeepers, [...PROGRAMMATIC_KEEPERS].sort());
  });

  it("leaves hubs, event-type pages and unrelated routes untouched", () => {
    for (const path of [
      "/",
      "/event-ticketing/",
      "/event-registration/",
      "/event-check-in/",
      "/event-analytics/",
      "/ai-photo-gallery/",
      "/live-polling-qa/",
      "/use-cases/academic-conferences/",
      "/features/",
      "/pricing/",
      "/blog/",
    ]) {
      assert.equal(getProgrammaticConsolidationRedirect(path), null, path);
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
