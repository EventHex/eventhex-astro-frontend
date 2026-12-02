import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");

test("sitemap-pages.xml.ts computes lastmod inside GET (never frozen at 1970-01-01 on Cloudflare Workers)", () => {
  const src = fs.readFileSync(path.join(ROOT, "src/pages/sitemap-pages.xml.ts"), "utf8");
  const getIdx = src.indexOf("export const GET");
  assert.ok(getIdx !== -1, "GET export missing");
  const beforeGet = src.slice(0, getIdx);
  assert.equal(
    /new Date\s*\(/.test(beforeGet),
    false,
    "new Date() must not be called at module top-level in Cloudflare Workers"
  );
  const afterGet = src.slice(getIdx);
  assert.ok(/<lastmod>/.test(afterGet), "sitemap-pages.xml must emit <lastmod>");
  assert.ok(/new Date\s*\(/.test(afterGet), "sitemap-pages.xml must compute lastmod inside GET");
});
