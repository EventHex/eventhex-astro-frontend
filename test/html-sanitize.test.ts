import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { sanitizeBodyHeadings } from "../src/lib/html-sanitize.ts";

describe("sanitizeBodyHeadings", () => {
  it("returns empty string for empty input", () => {
    assert.equal(sanitizeBodyHeadings(""), "");
    assert.equal(sanitizeBodyHeadings("", "Some Title"), "");
  });

  it("strips empty h1 tags", () => {
    const html = `<h1 class="wp-block-heading"></h1><p>Body</p><h1>&nbsp;<br /></h1>`;
    assert.equal(sanitizeBodyHeadings(html), "<p>Body</p>");
  });

  it("removes redundant h1 tags matching the page title", () => {
    const html = `<h1><strong>EventHex&rsquo;s Cookie Policy &amp; Terms</strong></h1><p>Intro</p>`;
    const result = sanitizeBodyHeadings(html, "EventHex's Cookie Policy & Terms");
    assert.equal(result, "<p>Intro</p>");
  });

  it("downgrades remaining body h1 tags to h2 while preserving attributes", () => {
    const html = `<h1 id="main" class="section-head">Key Takeaways</h1><p>Details</p>`;
    const result = sanitizeBodyHeadings(html, "Different Article Title");
    assert.equal(result, `<h2 id="main" class="section-head">Key Takeaways</h2><p>Details</p>`);
  });
});
