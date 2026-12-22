import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { buildDeskLead, sendDeskLead } from "../../lib/client-desk-lead";
import { requestCountry } from "../../lib/submission-context";

// Contact and partnership forms: a copy of the lead for the Client Desk (CRM). The form itself still goes to WordPress.
// Demo bookings are sent by /api/book-demo, after Cal.com has confirmed the slot.
export const prerender = false;

const MAX_BODY = 12_000;

const readEnv = (key: string): string | undefined => (env as any)?.[key] ?? import.meta.env[key];

const answer = (status: number) => new Response(null, { status, headers: { "cache-control": "no-store" } });

export const POST: APIRoute = async ({ request, locals }) => {
  // Only our own pages post here.
  if (request.headers.get("origin") !== new URL(request.url).origin) return answer(403);

  const raw = await request.text();
  if (raw.length > MAX_BODY) return answer(413);
  let body: any;
  try {
    body = JSON.parse(raw);
  } catch {
    return answer(400);
  }
  if (body?.form !== "contact" && body?.form !== "partnership") return answer(400);
  if (body.hp) return answer(204); // honeypot: bots fill the hidden field
  if (!body.id || !body.email) return answer(400);

  const seen = requestCountry(request);
  const lead = buildDeskLead(
    { ...body, country: body.country || (seen === "Unavailable" ? "" : seen), start: undefined, meetingUrl: undefined },
    body.metadata,
  );
  const sending = sendDeskLead(lead, { url: readEnv("CLIENT_DESK_LEAD_URL"), secret: readEnv("CLIENT_DESK_LEAD_SECRET") });
  const ctx = locals.cfContext;
  if (ctx?.waitUntil) ctx.waitUntil(sending);
  else await sending;
  return answer(202);
};
