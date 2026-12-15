import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// GTM container GTM-MLNN6CLD has a Custom HTML tag on these dataLayer events that
// calls gtag() again, which re-pushes to dataLayer and recurses until
// "Maximum call stack size exceeded" — that crashed every demo booking submit.
const SELF_RECURSING_GTM_EVENTS = ["demo_form_submitted", "demo_form_failed"];

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("book-a-demo never emits GTM events that self-recurse", () => {
  const page = read("src/pages/book-a-demo.astro");
  for (const name of SELF_RECURSING_GTM_EVENTS) {
    assert.ok(!page.includes(`"${name}"`) && !page.includes(`'${name}'`), `book-a-demo.astro must not emit ${name}`);
  }
});

test("ehTrack guards dataLayer.push and gtag inside try/catch", () => {
  const layout = read("src/layouts/MarketingLayout.astro");
  const start = layout.indexOf("eventHexWindow.ehTrack =");
  assert.ok(start >= 0, "ehTrack definition not found");
  const body = layout.slice(start, layout.indexOf("eventHexWindow.ehFlushTrack", start));
  assert.match(body, /try\s*\{[\s\S]*dataLayer\?\.push\([\s\S]*\}\s*catch/);
  assert.match(body, /try\s*\{[\s\S]*clarity\?\.\([\s\S]*\}\s*catch/);

  const flush = layout.slice(layout.indexOf("const flushAllNow"), layout.indexOf("const flushEvents"));
  assert.match(flush, /try\s*\{[\s\S]*gtag\?\.\([\s\S]*\}\s*catch/);
});
