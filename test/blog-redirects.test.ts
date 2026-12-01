import assert from "node:assert/strict";
import test from "node:test";
import { getLegacyBlogRedirect } from "../src/lib/blog-redirects.ts";

test("renamed articles redirect from both legacy locations, with optional trailing slash", () => {
  const slug = "20-best-event-management-software-tools-to-simplify-your-event-planning-2025-edition";
  for (const prefix of ["/", "/blog/"]) {
    for (const suffix of ["", "/"]) {
      assert.equal(getLegacyBlogRedirect(`${prefix}${slug}${suffix}`), "/blog/25-best-event-management-software-tools-2026-edition/");
    }
  }
});

test("consolidated articles go to their replacement and exhibitor mistakes go to the article", () => {
  assert.equal(getLegacyBlogRedirect("/blog/how-ai-powered-event-matchmaking-platforms-drive-real-b2b-value/"), "/blog/ai-event-matchmaking-networking-guide/");
  assert.equal(getLegacyBlogRedirect("/12-mistakes-first-time-event-organizers-make-and-how-to-avoid-them/"), "/blog/first-time-exhibitor-management-mistakes/");
  assert.equal(getLegacyBlogRedirect("/blog/google-drive-vs-ai-face-matching/"), "/blog/google-drive-vs-ai-face-matching-event-photo-sharing/");
});

test("duplicate and renamed slugs consolidated in 2026-12 resolve to their survivors", () => {
  const cases: Array<[string, string]> = [
    ["10-vital-items-on-site-event-emergency-checklist", "10-vital-items-onsite-event-emergency-checklist"],
    ["on-site-event-emergency-checklist", "10-vital-items-onsite-event-emergency-checklist"],
    ["on-site-event-emergency-checklist-items", "10-vital-items-onsite-event-emergency-checklist"],
    ["why-40-percent-of-attendees-skip-event-registration-forms", "why-40-percent-attendees-skip-event-registration-forms-how-to-fix-it"],
    ["how-event-organizers-saved-40-hours-on-badge-printing", "how-event-organizers-saved-40-hours-badge-printing"],
    ["manual-matchmaking-vs-ai-networking-why-hosts-are-switching", "manual-matchmaking-vs-ai-networking-b2b-event-hosts"],
    ["the-shift-to-privacy-first-attendee-analytics-in-2026", "next-wave-privacy-first-attendee-analytics-2026"],
    ["beyond-the-ramp-event-accessibility-guidelines-and-new-standards-to-know-in-2026", "event-accessibility-guidelines-new-standards"],
    ["ai-event-photo-gallery-guide", "ai-event-photography-software-guide"],
  ];

  for (const [legacy, survivor] of cases) {
    for (const prefix of ["/", "/blog/"]) {
      for (const suffix of ["", "/"]) {
        assert.equal(getLegacyBlogRedirect(`${prefix}${legacy}${suffix}`), `/blog/${survivor}/`, `${prefix}${legacy}${suffix}`);
      }
    }
  }
});

test("current articles, unknown URLs, other route types and object keys do not redirect", () => {
  for (const path of ["/blog/25-best-event-management-software-tools-2026-edition/", "/blog/unknown-article/", "/news/5902-2/", "/blog/5902-2/extra/", "/blog/", "/constructor/", "/__proto__/"]) {
    assert.equal(getLegacyBlogRedirect(path), null, path);
  }
});
