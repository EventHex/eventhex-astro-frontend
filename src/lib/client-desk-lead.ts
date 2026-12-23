// Sends a website lead to the EventHex Client Desk (CRM). Server only: the body is signed with a shared secret.
import type { SubmissionMetadata } from "./submission-metadata";

export type LeadForm = "demo" | "contact" | "partnership";

// requested: waits for our approval. failed: they asked for a demo, but the calendar did not take it (send no start).
export type DemoStatus = "requested" | "booked" | "moved" | "cancelled" | "failed";

// What happened to the mail that confirms a booked demo. It is only written in the lead's history.
export type DemoNews = "brochure" | "brochure-failed";

export type LeadFields = {
  id: string; // the same id twice is one lead, so a retry is safe and a corrected resend corrects it
  form: LeadForm;
  status?: DemoStatus;
  did?: DemoNews;
  booking?: string; // Cal.com booking uid, also on every later message about that booking
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  country?: string;
  role?: string;
  message?: string;
  heard?: string; // "How did you hear about us?"
  attendees?: string;
  start?: string;
  timeZone?: string;
  meetingUrl?: string;
};

const TIMEOUT_MS = 8000;
// The desk is out for a moment when it is updated. The same id twice is one lead, so a second try is safe.
const RETRY_AFTER_MS = 3000;

/** Ids our own pages make. Public forms may use nothing else, or they could rewrite a sign-up or a booking. */
export const FORM_ID = /^EH-[\w-]{8,50}$/;

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

function touch(meta: Partial<SubmissionMetadata>, keys: Record<string, keyof SubmissionMetadata>) {
  const found = Object.entries(keys)
    .map(([name, key]) => [name, text(meta[key], 120)] as const)
    .filter(([, value]) => value);
  return found.length ? Object.fromEntries(found) : undefined;
}

// Where they came from. The desk uses the first touch, or the last one when the first was a direct visit.
const visit = (meta: Partial<SubmissionMetadata>, prefix: "firstTouch" | "lastTouch") =>
  touch(meta, {
    source: `${prefix}Source`,
    medium: `${prefix}Medium`,
    campaign: `${prefix}Campaign`,
    term: `${prefix}Term`,
    content: `${prefix}Content`,
    referrer: `${prefix}Referrer`,
    page: `${prefix}Landing`,
  });

/** "Tue, 5 Jan 2027, 13:00 (Asia/Dubai)", for a message a person reads. */
export function timeInWords(start: string, timeZone?: string): string {
  try {
    const day = new Intl.DateTimeFormat("en-GB", {
      weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: timeZone || "UTC",
    });
    return `${day.format(new Date(start))} (${timeZone || "UTC"})`;
  } catch {
    return String(start); // a time zone this server does not know
  }
}

/** The body the desk expects. Undefined fields are left out by JSON.stringify. */
export function buildDeskLead(fields: LeadFields, metadata?: Partial<SubmissionMetadata> | null) {
  const meta = metadata || {};
  return {
    id: text(fields.id, 60),
    form: fields.form,
    status: fields.status,
    did: fields.did,
    booking: text(fields.booking, 80) || undefined,
    name: text(fields.name, 160),
    email: text(fields.email, 160),
    company: text(fields.company, 160),
    phone: text(fields.phone, 40),
    country: text(fields.country, 80),
    role: text(fields.role, 160),
    message: text(fields.message, 2000),
    heard: text(fields.heard, 120) || undefined,
    attendees: text(fields.attendees, 40) || undefined,
    start: fields.start,
    timeZone: text(fields.timeZone || meta.timeZone, 60),
    meetingUrl: fields.meetingUrl,
    page: text(meta.pageUrl, 300),
    referrer: text(meta.referrer, 300),
    utm: touch(meta, {
      source: "utmSource",
      medium: "utmMedium",
      campaign: "utmCampaign",
      term: "utmTerm",
      content: "utmContent",
    }),
    firstTouch: visit(meta, "firstTouch"),
    lastTouch: visit(meta, "lastTouch"),
  };
}

export async function signDeskLead(body: string, secret: string, timestamp: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, encoder.encode(`${timestamp}.${body}`));
  return `sha256=${[...new Uint8Array(mac)].map((byte) => byte.toString(16).padStart(2, "0")).join("")}`;
}

/** Never throws: a lead that does not reach the desk must not break the visitor's form. */
export async function sendDeskLead(
  lead: ReturnType<typeof buildDeskLead>,
  { url, secret, retryAfterMs = RETRY_AFTER_MS, once }: { url?: string; secret?: string; retryAfterMs?: number; once?: boolean },
): Promise<boolean> {
  if (!url || !secret) return false; // not set up here
  const body = JSON.stringify(lead);
  let result = await send(url, secret, body);
  if (result.tryAgain && !once) {
    await new Promise((resolve) => setTimeout(resolve, retryAfterMs));
    result = await send(url, secret, body);
  }
  if (!result.ok) console.error("Client Desk lead failed:", lead.form, result.problem);
  return result.ok;
}

async function send(url: string, secret: string, body: string) {
  try {
    const timestamp = String(Math.floor(Date.now() / 1000));
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "X-EH-Timestamp": timestamp,
        "X-EH-Signature": await signDeskLead(body, secret, timestamp),
      },
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return { ok: res.ok, problem: res.status, tryAgain: res.status >= 500 || [408, 409, 429].includes(res.status) };
  } catch (err: any) {
    return { ok: false, problem: err?.name || "Error", tryAgain: true };
  }
}
