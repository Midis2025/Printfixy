import { saveSupportRequest, StorageNotConfiguredError } from "@/lib/db";
import { sanitizeInput, validateInput } from "@/lib/validation";

/**
 * POST /api/support-requests
 *
 * The only backend endpoint. Accepts a JSON support request, validates and
 * sanitises it, applies basic spam protection, then stores it.
 */

const MAX_BODY_BYTES = 10_000;
const MIN_FILL_TIME_MS = 3_000; // humans take longer than this to fill the form
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };

// Best-effort, per-instance rate limiter. Good enough to slow down simple abuse
// without adding infrastructure. Use a shared store if stricter limits are needed.
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5_000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= RATE_LIMIT.windowMs)) hits.delete(k);
  }
  return recent.length > RATE_LIMIT.max;
}

function json(status: number, body: Record<string, unknown>) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

export async function POST(request: Request) {
  if (!(request.headers.get("content-type") || "").includes("application/json")) {
    return json(415, { ok: false, message: "Requests must be sent as JSON." });
  }

  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BODY_BYTES) {
    return json(413, { ok: false, message: "Your request is too large." });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return json(429, {
      ok: false,
      message: "Too many requests have been sent from your connection. Please try again later.",
    });
  }

  let raw: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return json(413, { ok: false, message: "Your request is too large." });
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("bad body");
    raw = parsed as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, message: "The request could not be read. Please try again." });
  }

  // Spam protection 1: honeypot field that real users never see or fill.
  // Respond as if successful so bots get no signal.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return json(201, { ok: true, message: "Your support request has been submitted." });
  }

  // Spam protection 2: form must have been open for a few seconds.
  const startedAt = Number(raw.form_started_at);
  const elapsed = Date.now() - startedAt;
  if (!Number.isFinite(startedAt) || elapsed < MIN_FILL_TIME_MS || elapsed > MAX_FORM_AGE_MS) {
    return json(400, {
      ok: false,
      message: "We couldn't verify this submission. Please review your details and submit again.",
    });
  }

  const input = sanitizeInput(raw);
  const errors = validateInput(input);
  if (Object.keys(errors).length > 0) {
    return json(400, { ok: false, message: "Please correct the highlighted fields.", errors });
  }

  try {
    const record = await saveSupportRequest(input);
    return json(201, {
      ok: true,
      id: record.id,
      status: record.status,
      message: "Your support request has been submitted.",
    });
  } catch (err) {
    // Never log submitted personal data, only the failure reason.
    if (err instanceof StorageNotConfiguredError) {
      console.error("[support-requests] storage not configured: DATABASE_URL is missing");
      return json(503, {
        ok: false,
        message: "Support requests are temporarily unavailable. Please try again later.",
      });
    }
    console.error("[support-requests] failed to save request:", err instanceof Error ? err.message : "unknown error");
    return json(500, {
      ok: false,
      message: "Something went wrong while submitting your request. Please try again.",
    });
  }
}
