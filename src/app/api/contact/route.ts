import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";

/**
 * Contact endpoint: form → this serverless function → Resend.
 * The destination address lives only in server env vars — it is never
 * shipped to the client bundle.
 *
 * Defense layers, in order (cheapest first):
 *   1. rate limit per IP
 *   2. schema validation (types + length caps)
 *   3. honeypot field
 *   4. Cloudflare Turnstile verification
 */
export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (!rateLimit(`contact:${ip}`).allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many messages — try again in a bit." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 400 },
    );
  }
  const { name, email, message, website, turnstileToken } = parsed.data;

  // Honeypot tripped: answer success so bots don't learn anything.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  // Turnstile — enforced whenever the secret is configured.
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!turnstileToken) {
      return NextResponse.json(
        { ok: false, error: "Please complete the verification." },
        { status: 400 },
      );
    }
    const verify = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: turnstileToken,
          remoteip: ip,
        }),
      },
    );
    const outcome = (await verify.json()) as { success?: boolean };
    if (!outcome.success) {
      return NextResponse.json(
        { ok: false, error: "Verification failed — please retry." },
        { status: 400 },
      );
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    // Not configured (e.g. local dev without secrets): don't pretend it sent.
    console.warn("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL not set");
    return NextResponse.json(
      { ok: false, error: "Contact form isn't configured yet." },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    // Plain-text body: nothing the sender types is ever rendered as HTML.
    const { error } = await resend.emails.send({
      from:
        process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    if (error) throw error;
  } catch (err) {
    console.error("[contact] send failed", err);
    return NextResponse.json(
      { ok: false, error: "Couldn't send right now — please try later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
