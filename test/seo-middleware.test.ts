import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applySecurityHeaders, CONTENT_SECURITY_POLICY, getTrailingSlashRedirect } from "../src/lib/seo-middleware.ts";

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

    assert.equal(headers.get("strict-transport-security"), "max-age=31536000; includeSubDomains; preload");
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
