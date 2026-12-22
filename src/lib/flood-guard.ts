// Stops scripts that press Send all day. Uses the FORM_LIMITER binding from wrangler.jsonc (Cloudflare counts per place).
type Limiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

/** True when this address sent too many forms in the last minute. Unsure means no: a real person must get through. */
export async function tooManyForms(request: Request, limiter?: Limiter): Promise<boolean> {
  const ip = request.headers.get("cf-connecting-ip");
  if (!ip || !limiter) return false;
  try {
    // One IPv6 connection owns a whole block of addresses: the first four groups.
    const key = ip.includes(":") ? ip.split(":").slice(0, 4).join(":") : ip;
    return !(await limiter.limit({ key })).success;
  } catch {
    return false;
  }
}
