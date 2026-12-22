// Sends a website lead to the EventHex Client Desk (CRM). Server only: the body is signed with a shared secret.
import type { SubmissionMetadata } from "./submission-metadata";

export type LeadForm = "demo" | "contact" | "partnership";

export type LeadFields = {
  id: string; // the same id twice is one lead, so a retry is safe
  form: LeadForm;
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  country?: string;
  role?: string;
  message?: string;
  start?: string;
  timeZone?: string;
  meetingUrl?: string;
};

const TIMEOUT_MS = 8000;

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

function touch(meta: Partial<SubmissionMetadata>, keys: Record<string, keyof SubmissionMetadata>) {
  const found = Object.entries(keys)
    .map(([name, key]) => [name, text(meta[key], 120)] as const)
    .filter(([, value]) => value);
  return found.length ? Object.fromEntries(found) : undefined;
}

/** The body the desk expects. Undefined fields are left out by JSON.stringify. */
export function buildDeskLead(fields: LeadFields, metadata?: Partial<SubmissionMetadata> | null) {
  const meta = metadata || {};
  return {
    id: text(fields.id, 60),
    form: fields.form,
    name: text(fields.name, 160),
    email: text(fields.email, 160),
    company: text(fields.company, 160),
    phone: text(fields.phone, 40),
    country: text(fields.country, 80),
    role: text(fields.role, 160),
    message: text(fields.message, 2000),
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
    firstTouch: touch(meta, {
      source: "firstTouchSource",
      medium: "firstTouchMedium",
      campaign: "firstTouchCampaign",
    }),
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
  { url, secret }: { url?: string; secret?: string },
): Promise<boolean> {
  if (!url || !secret) return false; // not set up here
  try {
    const body = JSON.stringify(lead);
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
    if (!res.ok) console.error("Client Desk lead failed:", lead.form, res.status);
    return res.ok;
  } catch (err: any) {
    console.error("Client Desk lead failed:", lead.form, err?.name || "Error");
    return false;
  }
}
