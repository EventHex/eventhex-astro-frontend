import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

// Leads go to the Client Desk only. Until 2026-12-23 a copy went to HexFlow, the older CRM.
const API = new URL("../src/pages/api/", import.meta.url);

test("no route sends anything to the older CRM", () => {
  for (const file of readdirSync(API)) {
    assert.doesNotMatch(readFileSync(new URL(file, API), "utf8"), /hexflow|erp\.datahex|\bERP_/i, file);
  }
});
