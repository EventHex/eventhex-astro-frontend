import { timeInWords, type DemoStatus } from "./client-desk-lead.ts";

export async function verifyCalWebhookSignature(
  rawBody: string,
  signature: string | null,
  secret: string,
): Promise<boolean> {
  if (!signature || !secret) return false;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign("HMAC", key, encoder.encode(rawBody));
  const expected = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const received = signature.toLowerCase();
  if (expected.length !== received.length) return false;

  let mismatch = 0;
  for (let index = 0; index < expected.length; index++) {
    mismatch |= expected.charCodeAt(index) ^ received.charCodeAt(index);
  }
  return mismatch === 0;
}

export function webhookFieldValue(payload: any, slug: string): string {
  const field = payload?.responses?.[slug] ?? payload?.bookingFieldsResponses?.[slug];
  const value = field && typeof field === "object" && "value" in field ? field.value : field;
  return typeof value === "string" ? value : "";
}

/** What a Cal.com message changes about a demo, for the Client Desk; null when it is nothing new. */
export function demoChange(
  trigger: string,
  payload: any,
  needsApproval: boolean,
): { status: DemoStatus; message?: string; start?: string } | null {
  const start = String(payload?.startTime || "");
  const attendee = payload?.attendees?.[0] || {};
  const because = (reason: unknown) => (reason ? ` Reason: ${String(reason).slice(0, 500)}` : "");
  // No start on a cancelled demo: it must not look like one that will happen. The words keep the time.
  const demo = start ? `The demo on ${timeInWords(start, attendee.timeZone)}` : "The demo";
  switch (trigger) {
    case "BOOKING_CREATED":
      return needsApproval ? { status: "booked", start } : null; // /api/book-demo has already told the desk
    case "BOOKING_REQUESTED":
      return payload?.rescheduleUid ? { status: "requested", start } : null; // same here, unless it was moved
    case "BOOKING_RESCHEDULED":
      return { status: "moved", start };
    case "BOOKING_REJECTED":
      return { status: "cancelled", message: `${demo} was not approved by us.${because(payload?.rejectionReason)}` };
    case "BOOKING_CANCELLED": {
      const byThem = payload?.cancelledBy && String(payload.cancelledBy).toLowerCase() === String(attendee.email).toLowerCase();
      const what = payload?.requestReschedule ? "was called off by us, and they were asked to pick another time." : byThem ? "was cancelled by them." : "was cancelled.";
      return { status: "cancelled", message: `${demo} ${what}${because(payload?.cancellationReason)}` };
    }
    default:
      return null;
  }
}
