import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// The ERP/CRM moved to HexFlow on 2026-11-11; erp.datahex.co is retired and fails TLS (525).
const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const ROUTES = ["src/pages/api/book-demo.ts", "src/pages/api/calcom-demo-webhook.ts"];

for (const route of ROUTES) {
  test(`${route} defaults ERP leads to HexFlow, not retired erp.datahex.co`, () => {
    const src = read(route);
    assert.ok(!src.includes("erp.datahex.co"), `${route} must not reference erp.datahex.co`);
    assert.match(src, /readEnv\("ERP_LEADS_URL"\)\s*\|\|\s*"https:\/\/app\.hexflow\.in\/api\/v1\/leads"/);
  });
}

test("book-demo gives the brochure notify call a longer timeout than ERP calls", () => {
  const src = read("src/pages/api/book-demo.ts");
  assert.match(src, /NOTIFY_DISPATCH_TIMEOUT_MS = 20_000/);
  assert.match(src, /fetch\(notifyUrl,[\s\S]*?AbortSignal\.timeout\(NOTIFY_DISPATCH_TIMEOUT_MS\)/);
  assert.match(src, /!notifyRes\.ok/);
});
