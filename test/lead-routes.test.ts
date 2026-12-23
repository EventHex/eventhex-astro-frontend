// Runs the real form and webhook routes against a pretend Cal.com and Client Desk.
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { registerHooks } from "node:module";
import test from "node:test";

const env: Record<string, any> = {
  CALCOM_API_KEY: "cal-key",
  CALCOM_WEBHOOK_SECRET: "hook-secret",
  CLIENT_DESK_LEAD_URL: "https://desk.example/api/public/lead",
  CLIENT_DESK_LEAD_SECRET: "desk-secret",
};
// Settings that are missing read as empty, because plain Node has no import.meta.env to fall back to.
(globalThis as any).testEnv = new Proxy(env, { get: (target, key) => target[key as string] ?? "" });

// Astro's bundler finds these two for us; plain Node needs help.
registerHooks({
  resolve(specifier: string, context: any, next: any) {
    if (specifier === "cloudflare:workers") {
      return { url: "data:text/javascript,export const env = globalThis.testEnv;", shortCircuit: true };
    }
    return next(/^\.\.?\/.*\/[\w-]+$/.test(specifier) ? `${specifier}.ts` : specifier, context);
  },
});
const bookDemo = (await import("../src/pages/api/book-demo.ts")).POST as any;
const copyForm = (await import("../src/pages/api/lead.ts")).POST as any;
const calWebhook = (await import("../src/pages/api/calcom-demo-webhook.ts")).POST as any;

const DESK = env.CLIENT_DESK_LEAD_URL;
const FORM = "EH-0f3c2a51-1111-4222-8333-444455556666";

type Reply = { status?: number; body?: unknown };
type Call = { url: string; body: any; signal?: AbortSignal };

/** `cal` answers Cal.com calls in order (the last one repeats); an Error is thrown. */
async function run(post: any, request: Request, { cal = [], desk = 201 }: { cal?: (Reply | Error)[]; desk?: number } = {}) {
  const calls: Call[] = [];
  const later: Promise<unknown>[] = [];
  const real = { fetch: globalThis.fetch, error: console.error };
  console.error = () => {};
  globalThis.fetch = (async (url: any, init: any) => {
    calls.push({ url: String(url), body: init?.body && JSON.parse(init.body), signal: init?.signal });
    if (String(url) === DESK) return new Response("{}", { status: desk });
    const reply = cal.length > 1 ? cal.shift()! : cal[0];
    if (!reply || reply instanceof Error) throw reply || new Error(`unexpected call to ${url}`);
    return Response.json(reply.body || {}, { status: reply.status || 200 });
  }) as typeof fetch;
  try {
    const response: Response = await post({ request, locals: { cfContext: { waitUntil: (p: Promise<unknown>) => later.push(p) } } });
    await Promise.all(later);
    const text = await response.text();
    const leads = calls.filter((call) => call.url === DESK).map((call) => call.body);
    return { status: response.status, json: text ? JSON.parse(text) : null, leads, cal: calls.filter((call) => call.url !== DESK) };
  } finally {
    globalThis.fetch = real.fetch;
    console.error = real.error;
  }
}

// A Wednesday three weeks from now, 12:30 in India: always free to book, no approval needed.
const day = new Date(Date.now() + 21 * 86_400_000);
day.setUTCDate(day.getUTCDate() + ((3 - day.getUTCDay() + 7) % 7));
const START = `${day.toISOString().slice(0, 10)}T07:00:00.000Z`;
const NIGHT = `${day.toISOString().slice(0, 10)}T18:00:00.000Z`; // 23:30 in India: needs approval

const demo = (more = {}, headers = {}) =>
  new Request("https://site.example/api/book-demo", {
    method: "POST",
    headers: { "content-type": "application/json", "cf-ipcountry": "AE", ...headers },
    body: JSON.stringify({
      start: START, name: "Nadia", email: "nadia@skyline.example", company: "Skyline", phone: "+971 50 123 4567",
      timeZone: "Asia/Dubai", notes: "Badges please", leadId: FORM,
      submissionMetadata: { submissionId: "EH-another-try-1", lastTouchSource: "linkedin" }, ...more,
    }),
  });

test("a booked demo reaches the desk with its booking and status", async () => {
  const r = await run(bookDemo, demo(), { cal: [{ body: { data: { uid: "bk1", status: "accepted", start: START, meetingUrl: "https://meet.example/1" } } }] });
  assert.equal(r.status, 200);
  assert.equal(r.json.ok, true);
  assert.equal(r.cal[0].body.attendee.phoneNumber, "+971501234567");
  assert.ok(r.cal[0].signal, "the calendar call has a time limit");
  const [lead] = r.leads;
  assert.deepEqual([lead.id, lead.status, lead.booking, lead.start], ["demo-bk1", "booked", "bk1", START]);
  assert.deepEqual([lead.country, lead.message, lead.lastTouch.source], ["United Arab Emirates", "Badges please", "linkedin"]);
});

test("the desk hears whether the confirmation mail went out, and only when somebody can say", async () => {
  Object.assign(env, { DEMO_NOTIFY_URL: "https://api.example/demo/notify", DEMO_NOTIFY_SECRET: "mail-secret" });
  const booked = (status = "accepted") => ({ body: { data: { uid: "bk9", status, start: START } } });
  try {
    for (const [answer, did] of [
      [{ body: { success: true } }, "brochure"],
      [{ body: { success: false, suppressed: true } }, "brochure-failed"],
      [{ status: 502, body: { success: false } }, "brochure-failed"],
      [Object.assign(new Error("slow"), { name: "TimeoutError" }), undefined],
    ] as const) {
      const r = await run(bookDemo, demo(), { cal: [booked(), answer] });
      assert.equal(r.status, 200);
      assert.equal(r.cal[1].signal instanceof AbortSignal, true);
      assert.deepEqual(r.leads.map((lead) => [lead.id, lead.status, lead.did, lead.booking]), [
        ["demo-bk9", "booked", undefined, "bk9"],
        ...(did ? [["mail-bk9", undefined, did, "bk9"]] : []),
      ]);
    }
    // Nothing to say about a request (only we get a mail), or when the desk did not take the lead itself.
    assert.equal((await run(bookDemo, demo({ start: NIGHT }), { cal: [booked("pending"), { body: { success: true } }] })).leads.length, 1);
    const down = await run(bookDemo, demo(), { cal: [booked(), { body: { success: true } }], desk: 400 }); // no second try either
    assert.deepEqual(down.leads.map((lead) => lead.id), ["demo-bk9"]);
  } finally {
    delete env.DEMO_NOTIFY_URL;
    delete env.DEMO_NOTIFY_SECRET;
  }
});

test("a time that needs approval is a request, not a booking", async () => {
  const r = await run(bookDemo, demo({ start: NIGHT }), { cal: [{ body: { data: { uid: "bk2", status: "pending", start: NIGHT } } }] });
  assert.equal(r.json.status, "pending");
  assert.deepEqual([r.leads[0].status, r.leads[0].booking], ["requested", "bk2"]);
});

test("when the calendar refuses, is silent or breaks, the person still reaches the desk", async () => {
  const slow = Object.assign(new Error("slow"), { name: "TimeoutError" });
  for (const [cal, status] of [[{ status: 409 }, 409], [{ status: 400 }, 502], [{ status: 500 }, 502], [slow, 504], [new TypeError("down"), 504]] as const) {
    const r = await run(bookDemo, demo(), { cal: [cal] });
    assert.equal(r.status, status);
    assert.equal(r.json.saved, true);
    assert.match(r.json.error, /we (also )?have your details/i);
    const [lead] = r.leads;
    assert.equal(r.leads.length, 1);
    assert.deepEqual([lead.id, lead.status, lead.email, lead.phone], [`demo-${FORM}`, "failed", "nadia@skyline.example", "+971 50 123 4567"]);
    assert.equal(lead.start, undefined);
    assert.match(lead.message, /^Wanted a demo on Wed, .* 11:00 \(Asia\/Dubai\)[^]*Badges please$/);
    assert.equal(/check Cal\.com/.test(lead.message), status === 504);
  }
});

test("nobody is told we have their details when we do not", async () => {
  const r = await run(bookDemo, demo(), { cal: [{ status: 500 }], desk: 503 });
  assert.equal(r.json.saved, false);
  assert.doesNotMatch(r.json.error, /details/);
});

test("a time that has passed also keeps the person", async () => {
  const r = await run(bookDemo, demo({ start: "2020-01-01T07:00:00Z" }));
  assert.equal(r.status, 409);
  assert.equal(r.cal.length, 0);
  assert.equal(r.leads[0].status, "failed");
  assert.equal((await run(bookDemo, demo({ start: "soon" }))).status, 400);
});

test("a phone number never costs the demo", async () => {
  const booked = { body: { data: { uid: "bk3", status: "accepted", start: START } } };
  const local = await run(bookDemo, demo({ phone: "98765 43210" }), { cal: [booked] });
  assert.equal(local.cal[0].body.attendee.phoneNumber, undefined);
  assert.equal(local.leads[0].phone, "98765 43210");

  const refused = { status: 400, body: { error: { message: "Invalid phone number format." } } };
  const again = await run(bookDemo, demo(), { cal: [refused, booked] });
  assert.equal(again.status, 200);
  assert.deepEqual(again.cal.map((call) => call.body.attendee.phoneNumber), ["+971501234567", undefined]);
  assert.equal(again.leads[0].phone, "+971 50 123 4567");
});

const form = (more = {}, headers = {}) =>
  new Request("https://site.example/api/lead", {
    method: "POST",
    headers: { origin: "https://site.example", ...headers },
    body: JSON.stringify({ form: "contact", id: FORM, name: "Nadia", email: "nadia@skyline.example", heard: "Social media", ...more }),
  });

test("the contact form passes on what people answered, and nothing about bookings", async () => {
  const r = await run(copyForm, form({ status: "cancelled", booking: "bk1", start: START, meetingUrl: "https://bad.example" }));
  assert.equal(r.status, 202);
  const [lead] = r.leads;
  assert.deepEqual([lead.id, lead.heard], [FORM, "Social media"]);
  assert.deepEqual([lead.status, lead.booking, lead.start, lead.meetingUrl], [undefined, undefined, undefined, undefined]);
  // An id our pages do not make could belong to somebody else's record.
  for (const id of ["demo-bk1", "signup_123", "", undefined]) assert.equal((await run(copyForm, form({ id }))).status, 400);
});

test("many forms from one address are stopped, and a broken limiter stops nobody", async () => {
  const keys: string[] = [];
  const from = { "cf-connecting-ip": "2001:db8:1:2:3:4:5:6" };
  env.FORM_LIMITER = { limit: async ({ key }: { key: string }) => (keys.push(key), { success: false }) };
  try {
    const stopped = await run(bookDemo, demo({}, from));
    assert.equal(stopped.status, 429);
    assert.match(stopped.json.error, /wait a minute/);
    assert.equal((await run(copyForm, form({}, from))).status, 429);
    assert.deepEqual(keys, ["2001:db8:1:2", "2001:db8:1:2"]);
    env.FORM_LIMITER = { limit: async () => { throw new Error("down"); } };
    assert.equal((await run(copyForm, form({}, from))).status, 202);
  } finally {
    delete env.FORM_LIMITER;
  }
});

function hook(triggerEvent: string, payload: any, secret = "hook-secret") {
  const body = JSON.stringify({
    triggerEvent,
    payload: {
      uid: "new2", eventTypeId: 6130402, startTime: START, responses: { company: { value: "Skyline" } },
      attendees: [{ name: "Nadia", email: "nadia@skyline.example", timeZone: "Asia/Dubai" }], ...payload,
    },
  });
  return new Request("https://site.example/api/calcom-demo-webhook", {
    method: "POST",
    headers: { "x-cal-signature-256": createHmac("sha256", secret).update(body).digest("hex") },
    body,
  });
}
const first = { body: { data: {} } };
const approval = { eventTypeId: 6789162, uid: "bk2" };

test("a moved demo is reported under the booking the desk knows", async () => {
  const r = await run(calWebhook, hook("BOOKING_RESCHEDULED", { rescheduleUid: "new1" }), {
    cal: [{ body: { data: { rescheduledFromUid: "bk1" } } }, first],
  });
  assert.deepEqual(r.cal.map((call) => call.url.split("/").pop()), ["new1", "bk1"]);
  const [lead] = r.leads;
  assert.deepEqual([lead.id, lead.booking, lead.status, lead.start, lead.company], ["cal-moved-new2", "bk1", "moved", START, "Skyline"]);
  // Without an answer from Cal.com the booking it was moved from has to do.
  assert.equal((await run(calWebhook, hook("BOOKING_RESCHEDULED", { rescheduleUid: "new1" }), { cal: [new Error("down")] })).leads[0].booking, "new1");
});

test("cancelled and declined demos say so, without a start", async () => {
  const cancelled = await run(calWebhook, hook("BOOKING_CANCELLED", { uid: "bk1", cancelledBy: "Nadia@skyline.example", cancellationReason: "Travelling" }), { cal: [first] });
  assert.deepEqual([cancelled.leads[0].id, cancelled.leads[0].status, cancelled.leads[0].start], ["cal-cancelled-bk1", "cancelled", undefined]);
  assert.match(cancelled.leads[0].message, /^The demo on Wed, .* 11:00 \(Asia\/Dubai\) was cancelled by them\. Reason: Travelling$/);
  const declined = await run(calWebhook, hook("BOOKING_REJECTED", { ...approval, rejectionReason: "Too late" }), { cal: [first] });
  assert.equal(declined.leads[0].status, "cancelled");
  assert.match(declined.leads[0].message, /not approved by us\. Reason: Too late$/);
});

test("a booking or a request that did not reach the desk from the form still arrives", async () => {
  const responses = { company: { value: "Skyline" }, role: { value: "Head of events" }, notes: { value: "Badges please" } };
  const made = await run(calWebhook, hook("BOOKING_CREATED", { responses }), { cal: [first] });
  assert.equal(made.leads.length, 1);
  const { id, status, booking, start, company, role, message } = made.leads[0];
  assert.deepEqual({ id, status, booking, start, company, role, message }, {
    id: "cal-booked-new2", status: "booked", booking: "new2", start: START, company: "Skyline", role: "Head of events", message: "Badges please",
  });
  const asked = await run(calWebhook, hook("BOOKING_REQUESTED", approval), { cal: [first] });
  assert.deepEqual([asked.leads[0].status, asked.leads[0].booking, asked.leads[0].meetingUrl], ["requested", "bk2", undefined]);
});

test("an approved demo becomes booked; other meetings are no news", async () => {
  const approved = await run(calWebhook, hook("BOOKING_CREATED", approval), { cal: [first] });
  assert.deepEqual([approved.leads[0].status, approved.leads[0].booking], ["booked", "bk2"]);
  for (const quiet of [
    hook("BOOKING_CREATED", { responses: {} }),
    hook("BOOKING_CANCELLED", { eventTypeId: 1 }),
    hook("BOOKING_CANCELLED", { responses: {} }), // a meeting that did not come from the website
    hook("MEETING_ENDED", {}),
  ]) {
    const r = await run(calWebhook, quiet);
    assert.deepEqual([r.status, r.leads.length], [200, 0]);
  }
});

test("a webhook with a wrong signature is refused", async () => {
  const r = await run(calWebhook, hook("BOOKING_CANCELLED", {}, "wrong"));
  assert.deepEqual([r.status, r.leads.length], [401, 0]);
});
