import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";

import { buildDeskLead, sendDeskLead, timeInWords } from "../src/lib/client-desk-lead.ts";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const FIELDS = { id: "demo-abc", form: "demo" as const, name: " Nadia ", email: "nadia@skyline.example", start: "2027-01-05T09:00:00Z" };

async function withFetch(reply: () => Response | Promise<Response>, run: (calls: { url: string; init: any }[]) => Promise<void>) {
  const calls: { url: string; init: any }[] = [];
  const real = globalThis.fetch;
  const realError = console.error;
  console.error = () => {};
  globalThis.fetch = (async (url: string, init: any) => {
    calls.push({ url, init });
    return reply();
  }) as typeof fetch;
  try {
    await run(calls);
  } finally {
    globalThis.fetch = real;
    console.error = realError;
  }
}

test("maps the form and its attribution to the desk's fields", () => {
  const lead = buildDeskLead(FIELDS, {
    pageUrl: "https://eventhex.ai/book-a-demo/",
    timeZone: "Asia/Dubai",
    firstTouchSource: "google",
    firstTouchMedium: "cpc",
  });
  assert.equal(lead.name, "Nadia");
  assert.equal(lead.timeZone, "Asia/Dubai");
  assert.equal(lead.page, "https://eventhex.ai/book-a-demo/");
  assert.deepEqual(lead.firstTouch, { source: "google", medium: "cpc" });
  assert.equal(lead.utm, undefined); // empty UTMs must not hide the first touch
});

test("sends the last visit too, and the answers people gave", () => {
  const lead = buildDeskLead(
    { ...FIELDS, status: "booked", booking: "bk1", heard: "Social media", attendees: "500" },
    {
      firstTouchSource: "(direct)",
      lastTouchSource: "google",
      lastTouchMedium: "cpc",
      lastTouchCampaign: "gulf",
      lastTouchTerm: "event app",
      lastTouchContent: "ad-2",
      lastTouchReferrer: "google.com",
      lastTouchLanding: "/pricing/",
    },
  );
  assert.deepEqual(lead.firstTouch, { source: "(direct)" });
  assert.deepEqual(lead.lastTouch, {
    source: "google", medium: "cpc", campaign: "gulf", term: "event app", content: "ad-2", referrer: "google.com", page: "/pricing/",
  });
  assert.deepEqual([lead.status, lead.booking, lead.heard, lead.attendees], ["booked", "bk1", "Social media", "500"]);
  // Nothing to say means the field is left out.
  assert.doesNotMatch(JSON.stringify(buildDeskLead(FIELDS)), /status|booking|heard|attendees|Touch/);
});

test("writes a time the way a person reads it", () => {
  assert.equal(timeInWords("2027-01-05T09:00:00Z", "Asia/Dubai"), "Tue, 5 Jan 2027, 13:00 (Asia/Dubai)");
  assert.equal(timeInWords("2027-01-05T09:00:00Z", "Mars/Base"), "2027-01-05T09:00:00Z");
});

test("odd input becomes empty text, long input is cut", () => {
  const lead = buildDeskLead({ ...FIELDS, company: { a: 1 } as any, message: "x".repeat(5000) }, null);
  assert.equal(lead.company, "");
  assert.equal(lead.message.length, 2000);
});

test("signs timestamp and body the way the desk checks it", () =>
  withFetch(() => new Response("{}", { status: 201 }), async (calls) => {
    assert.equal(await sendDeskLead(buildDeskLead(FIELDS), { url: "https://desk.example/api/public/lead", secret: "s3cret" }), true);
    const { headers, body } = calls[0].init;
    const expected = createHmac("sha256", "s3cret").update(`${headers["X-EH-Timestamp"]}.${body}`).digest("hex");
    assert.equal(headers["X-EH-Signature"], `sha256=${expected}`);
  }));

test("sends nothing until it is set up, and never throws", async () => {
  await withFetch(() => new Response("{}"), async (calls) => {
    assert.equal(await sendDeskLead(buildDeskLead(FIELDS), { url: "https://desk.example" }), false);
    assert.equal(calls.length, 0);
  });
  await withFetch(() => Promise.reject(new Error("down")), async (calls) => {
    assert.equal(await sendDeskLead(buildDeskLead(FIELDS), { url: "https://desk.example", secret: "s", retryAfterMs: 0 }), false);
    assert.equal(calls.length, 2);
  });
});

test("tries once more when the desk is out for a moment, not when it says no", async () => {
  const answers = [503, 201];
  await withFetch(() => new Response("{}", { status: answers.shift() }), async (calls) => {
    assert.equal(await sendDeskLead(buildDeskLead(FIELDS), { url: "https://desk.example", secret: "s", retryAfterMs: 0 }), true);
    assert.equal(calls.length, 2);
    assert.equal(calls[0].init.body, calls[1].init.body);
  });
  await withFetch(() => new Response("{}", { status: 400 }), async (calls) => {
    assert.equal(await sendDeskLead(buildDeskLead(FIELDS), { url: "https://desk.example", secret: "s", retryAfterMs: 0 }), false);
    assert.equal(calls.length, 1);
  });
});

test("all three forms reach the desk", () => {
  assert.match(read("src/pages/api/book-demo.ts"), /sendDeskLead\(/);
  for (const page of ["contact-en", "partnership"]) assert.match(read(`src/pages/${page}.astro`), /copyLead\(form, \{ form: '/);
  assert.match(read("src/pages/contact-en.astro"), /heard: heard\?\.value/);
});
