import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type LeadSource = "contact_form" | "project_lightbox";

const PHONE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONSENT_VERSION = "privacy-v1";

// Best-effort, per-instance throttle. Serverless instances are recycled, so this
// only slows down casual spam bursts; the honeypot below does most of the work.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 6;
const hitsByIp = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim().slice(0, 64);
  return (request.headers.get("x-real-ip") ?? "unknown").slice(0, 64);
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hitsByIp.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hitsByIp.set(ip, recent);
  if (hitsByIp.size > 500) {
    for (const [key, stamps] of hitsByIp) {
      if (!stamps.some((t) => now - t < RATE_WINDOW_MS)) hitsByIp.delete(key);
    }
  }
  return recent.length > RATE_MAX;
}

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

/** Accepts "9876543210", "09876543210", "+91 98765 43210" and returns the 10-digit number. */
function normalizePhone(raw: unknown): string | null {
  const digits = String(raw ?? "").replace(/\D/g, "");
  let local = digits;
  if (digits.length === 12 && digits.startsWith("91")) local = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) local = digits.slice(1);
  return PHONE_RE.test(local) ? local : null;
}

function bad(error: string) {
  return NextResponse.json({ ok: false, error }, { status: 400 });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return bad("invalid_request");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return bad("invalid_request");
  }

  // Honeypot + timing guard: respond with a fake success so bots learn nothing.
  const honeypot = clean(body.company, 100);
  const elapsedMs = Number(body.elapsedMs);
  const submittedTooFast = Number.isFinite(elapsedMs) && elapsedMs >= 0 && elapsedMs < 1200;
  if (honeypot || submittedTooFast) {
    return NextResponse.json({ ok: true });
  }

  const source: LeadSource | null =
    body.source === "contact_form" || body.source === "project_lightbox" ? body.source : null;
  if (!source) return bad("invalid_source");

  if (body.consent !== CONSENT_VERSION) return bad("consent_required");

  const phone = normalizePhone(body.phone);
  if (!phone) return bad("invalid_phone");

  const name = clean(body.name, 80);
  const email = clean(body.email, 120);
  if (email && !EMAIL_RE.test(email)) return bad("invalid_email");

  const lead = {
    name,
    phone,
    email,
    source,
    project: clean(body.project, 160),
    category: clean(body.category, 80),
    region: clean(body.region, 80),
    spaceType: clean(body.spaceType, 40),
    scope: clean(body.scope, 80),
    notes: clean(body.notes, 1000),
    page: clean(body.page, 200) || "/",
    referrer: clean(body.referrer, 300),
    utmSource: clean(body.utmSource, 80),
    utmMedium: clean(body.utmMedium, 80),
    utmCampaign: clean(body.utmCampaign, 100),
    consent: CONSENT_VERSION,
    receivedAt: new Date().toISOString(),
  };

  if (source === "project_lightbox" && !lead.project) return bad("invalid_project");
  if (source === "contact_form" && !name) return bad("invalid_name");

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  const webhookSecret = process.env.LEAD_WEBHOOK_SECRET;
  if (!webhookUrl || !webhookSecret) {
    console.error("[lead] LEAD_WEBHOOK_URL or LEAD_WEBHOOK_SECRET is not configured");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: webhookSecret, lead }),
      redirect: "follow",
      cache: "no-store",
      signal: controller.signal,
    });

    const text = await response.text();
    let data: { ok?: boolean } | null = null;
    try {
      data = JSON.parse(text) as { ok?: boolean };
    } catch {
      data = null;
    }

    if (!response.ok || !data?.ok) {
      console.error("[lead] webhook rejected delivery", response.status, text.slice(0, 300));
      return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(
      "[lead] webhook request failed",
      error instanceof Error ? error.message : "unknown error",
    );
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  } finally {
    clearTimeout(timeout);
  }
}
