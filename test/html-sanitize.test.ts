import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { normalizeContentLinks, rewriteOptimizedImageUrl, sanitizeBodyHeadings } from "../src/lib/html-sanitize.ts";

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

describe("normalizeContentLinks", () => {
  it("rewrites old apex wp-content URLs to cms.eventhex.ai", () => {
    const html = `<img src="https://eventhex.ai/wp-content/uploads/a.jpg" alt="Demo" />`;
    assert.equal(
      normalizeContentLinks(html),
      `<img src="https://cms.eventhex.ai/wp-content/uploads/a.jpg" alt="Demo" />`
    );
  });

  it("normalizes internal root, trailing-slash, and legacy internal links", () => {
    const html = [
      `<a href="https://eventhex.ai">Home</a>`,
      `<a href="https://eventhex.ai/speaker-management">Speakers</a>`,
      `<a href="https://eventhex.ai/badge-certificate-designer">Badges</a>`,
      `<a href="https://eventhex.ai/features/live-transcription?utm=1#top">Recap</a>`,
      `<a href="/features/registration">Reg</a>`,
    ].join(" ");

    const expected = [
      `<a href="https://eventhex.ai/">Home</a>`,
      `<a href="https://eventhex.ai/speaker-management/">Speakers</a>`,
      `<a href="https://eventhex.ai/badge-builder/">Badges</a>`,
      `<a href="https://eventhex.ai/ai-session-recap/?utm=1#top">Recap</a>`,
      `<a href="/event-registration/">Reg</a>`,
    ].join(" ");

    assert.equal(normalizeContentLinks(html), expected);
  });

  it("rewrites cms.eventhex.ai page links to the canonical apex origin", () => {
    const html = [
      `<a href="https://cms.eventhex.ai/home-new/">Home</a>`,
      `<a href="https://cms.eventhex.ai/event-registration/">Registration</a>`,
      `<a href="https://cms.eventhex.ai/centralized-dashboard/">Dashboard</a>`,
    ].join(" ");

    const expected = [
      `<a href="https://eventhex.ai/">Home</a>`,
      `<a href="https://eventhex.ai/event-registration/">Registration</a>`,
      `<a href="https://eventhex.ai/centralized-dashboard/">Dashboard</a>`,
    ].join(" ");

    assert.equal(normalizeContentLinks(html), expected);
  });

  it("keeps cms-hosted media and admin links on cms.eventhex.ai", () => {
    const html = [
      `<a href="https://cms.eventhex.ai/wp-content/uploads/file.pdf">Brochure</a>`,
      `<a href="https://cms.eventhex.ai/wp-admin/">Admin</a>`,
    ].join(" ");

    assert.equal(normalizeContentLinks(html), html);
  });

  it("links consolidated duplicate blog posts straight to the surviving article", () => {
    const html = `<a href="https://eventhex.ai/blog/why-40-percent-of-attendees-skip-event-registration-forms/">Skip rate</a>`;
    assert.equal(
      normalizeContentLinks(html),
      `<a href="https://eventhex.ai/blog/why-40-percent-attendees-skip-event-registration-forms-how-to-fix-it/">Skip rate</a>`
    );

    const relative = `<a href="/blog/10-vital-items-on-site-event-emergency-checklist/">Checklist</a>`;
    assert.equal(
      normalizeContentLinks(relative),
      `<a href="/blog/10-vital-items-onsite-event-emergency-checklist/">Checklist</a>`
    );
  });

  it("normalizes legacy pricing links to the live pricing page instead of the demo page", () => {
    assert.equal(normalizeContentLinks(`<a href="/pricing">Pricing</a>`), `<a href="/pricing/">Pricing</a>`);
    assert.equal(
      normalizeContentLinks(`<a href="https://eventhex.ai/pricing">Pricing</a>`),
      `<a href="https://eventhex.ai/pricing/">Pricing</a>`
    );
    assert.equal(
      normalizeContentLinks(`<a href="https://eventhex.ai/pricing/">Pricing</a>`),
      `<a href="https://eventhex.ai/pricing/">Pricing</a>`
    );
    assert.equal(
      normalizeContentLinks(`<a href="https://eventhex.ai/pricing?utm_source=newsletter#plans">Pricing</a>`),
      `<a href="https://eventhex.ai/pricing/?utm_source=newsletter#plans">Pricing</a>`
    );
  });

  it("leaves external URLs, mailto, hash-only, and file URLs untouched", () => {
    const html = [
      `<a href="https://google.com/abc">Google</a>`,
      `<a href="mailto:hello@eventhex.ai">Email</a>`,
      `<a href="#section">Jump</a>`,
      `<a href="/manifest.json">Manifest</a>`,
      `<a href="/wp-content/uploads/x.pdf">Brochure</a>`,
    ].join(" ");

    assert.equal(normalizeContentLinks(html), html);
  });

  it("rewrites oversized WordPress CMS image URLs inside HTML and direct calls", () => {
    assert.equal(
      rewriteOptimizedImageUrl("https://cms.eventhex.ai/wp-content/uploads/2024/12/Retention-Rate-scaled.jpg"),
      "/blog-images/retention-rate.webp"
    );
    assert.equal(
      rewriteOptimizedImageUrl("https://eventhex.ai/wp-content/uploads/2025/01/Free_Ticket_Mockup_1-copy-1.png"),
      "/blog-images/free-ticket-mockup.webp"
    );
    assert.equal(
      rewriteOptimizedImageUrl("https://cms.eventhex.ai/wp-content/uploads/2025/02/other.png"),
      "https://cms.eventhex.ai/wp-content/uploads/2025/02/other.png"
    );

    assert.equal(
      rewriteOptimizedImageUrl("//cms.eventhex.ai/wp-content/uploads/2025/01/Free_Ticket_Mockup_1-copy-1.png"),
      "/blog-images/free-ticket-mockup.webp"
    );

    const html = `<img src="https://cms.eventhex.ai/wp-content/uploads/2025/02/output-1.png" alt="Chart" />`;
    assert.equal(
      normalizeContentLinks(html),
      `<img src="/blog-images/output-1.webp" alt="Chart" />`
    );

    const wpResponsiveImg = `<img src="https://cms.eventhex.ai/wp-content/uploads/2025/01/Free_Ticket_Mockup_1-copy-1.png" alt="Ticket" srcset="//cms.eventhex.ai/wp-content/uploads/2025/01/Free_Ticket_Mockup_1-copy-1.png 836w, //cms.eventhex.ai/wp-content/uploads/2025/01/Free_Ticket_Mockup_1-copy-1-300x175.png 300w" sizes="(max-width: 836px) 100vw, 836px" />`;
    assert.equal(
      normalizeContentLinks(wpResponsiveImg),
      `<img src="/blog-images/free-ticket-mockup.webp" alt="Ticket" />`
    );

    const nonOptimizedImg = `<img src="https://cms.eventhex.ai/wp-content/uploads/2025/02/other.png" alt="Other" srcset="//cms.eventhex.ai/wp-content/uploads/2025/02/other.png 800w" sizes="100vw" />`;
    assert.equal(normalizeContentLinks(nonOptimizedImg), nonOptimizedImg);
  });
});
