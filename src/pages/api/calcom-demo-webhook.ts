import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { demoChange, verifyCalWebhookSignature, webhookFieldValue } from "../../lib/calcom-webhook";
import { buildDeskLead, sendDeskLead } from "../../lib/client-desk-lead";

export const prerender = false;

const DEFAULT_EVENT_TYPE_ID = 6130402;
const DEFAULT_APPROVAL_EVENT_TYPE_ID = 6789162;
const LOOKUP_TIMEOUT_MS = 3000;

function readEnv(key: string): string | undefined {
  return (env as any)?.[key] ?? import.meta.env[key];
}

/** Every move gives a booking a new uid. The desk knows it by the first one, so walk back to that. */
async function firstUid(payload: any): Promise<string> {
  let uid = String(payload?.rescheduleUid || payload?.uid || "");
  const apiKey = readEnv("CALCOM_API_KEY");
  if (!uid || !apiKey) return uid;
  try {
    for (let moves = 0; moves < 5; moves++) {
      const res = await fetch(`https://api.cal.com/v2/bookings/${encodeURIComponent(uid)}`, {
        headers: { Authorization: `Bearer ${apiKey}`, "cal-api-version": "2026-02-25" },
        signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS),
      });
      const before = res.ok && ((await res.json()) as any)?.data?.rescheduledFromUid;
      if (!before) break;
      uid = String(before);
    }
  } catch (err: any) {
    console.error("Cal.com booking lookup failed:", err?.name || "Error");
  }
  return uid;
}

/** Booked, approved, moved, declined and cancelled demos, for the Client Desk. Never throws. */
async function tellDesk(trigger: string, payload: any, needsApproval: boolean): Promise<void> {
  const url = readEnv("CLIENT_DESK_LEAD_URL");
  const secret = readEnv("CLIENT_DESK_LEAD_SECRET");
  const change = demoChange(trigger, payload);
  if (!url || !secret || !change || !payload?.uid) return;
  // The normal event type is a plain 30 minute meeting. Only our own demo form asks for the company.
  const company = webhookFieldValue(payload, "company");
  if (!needsApproval && !company) return;
  const attendee = payload.attendees?.[0] || {};
  const call = payload.metadata?.videoCallUrl || payload.location;
  await sendDeskLead(
    buildDeskLead({
      ...change,
      id: `cal-${change.status}-${payload.uid}`,
      form: "demo",
      booking: await firstUid(payload),
      name: attendee.name,
      email: attendee.email,
      phone: attendee.phoneNumber,
      company,
      role: webhookFieldValue(payload, "role"),
      message: change.message || (change.status === "moved" ? "" : webhookFieldValue(payload, "notes")),
      timeZone: attendee.timeZone,
      meetingUrl: change.start && change.status !== "requested" && /^https:/.test(call) ? call : undefined,
    }),
    { url, secret },
  );
}

export const POST: APIRoute = async ({ request, locals }) => {
  const secret = readEnv("CALCOM_WEBHOOK_SECRET");
  if (!secret) return json({ error: "Webhook not configured" }, 503);

  const rawBody = await request.text();
  const signature = request.headers.get("x-cal-signature-256");
  if (!(await verifyCalWebhookSignature(rawBody, signature, secret))) {
    return json({ error: "Invalid signature" }, 401);
  }

  let webhook: any;
  try {
    webhook = JSON.parse(rawBody);
  } catch {
    return json({ error: "Invalid payload" }, 400);
  }

  const trigger = String(webhook?.triggerEvent || "");
  const payload = webhook?.payload || webhook || {};
  const eventTypeId = Number(payload?.eventTypeId || payload?.eventType?.id);
  const approvalEventTypeId = Number(
    readEnv("CALCOM_DEMO_APPROVAL_EVENT_TYPE_ID") || DEFAULT_APPROVAL_EVENT_TYPE_ID,
  );
  const needsApproval = eventTypeId === approvalEventTypeId;
  if (needsApproval || eventTypeId === Number(readEnv("CALCOM_DEMO_EVENT_TYPE_ID") || DEFAULT_EVENT_TYPE_ID)) {
    const telling = tellDesk(trigger, payload, needsApproval); // Cal.com waits for our answer, not for the desk's
    const ctx = locals.cfContext;
    if (ctx?.waitUntil) ctx.waitUntil(telling);
    else await telling;
  }

  return json({ ok: true });
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}
