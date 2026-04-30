import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Basic in-memory rate limiting (per-serverless-instance; sufficient for low-volume personal site)
const rateMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS) return true;
  entry.count++;
  return false;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(s: unknown): string {
  if (typeof s !== "string") return "";
  // Strip HTML tags and normalise whitespace
  return s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

export async function POST(req: NextRequest) {
  // Rate limiting by IP
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, message } = body as Record<string, unknown>;

  const cleanName = sanitize(name);
  const cleanEmail = sanitize(email);
  const cleanMessage = sanitize(message);

  if (!cleanName || cleanName.length < 2 || cleanName.length > 100) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }
  if (!cleanEmail || !EMAIL_RE.test(cleanEmail) || cleanEmail.length > 254) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }
  if (!cleanMessage || cleanMessage.length < 10 || cleanMessage.length > 3000) {
    return NextResponse.json(
      { error: "Message must be between 10 and 3000 characters." },
      { status: 400 }
    );
  }

  if (!process.env.RESEND_API_KEY) {
    // Fall through to mailto when key is not configured
    return NextResponse.json(
      { error: "Contact form is not yet configured. Please email iyokolech@gmail.com directly." },
      { status: 503 }
    );
  }

  try {
    await resend.emails.send({
      from: "Omni Intelligence Contact <onboarding@resend.dev>",
      to: "iyokolech@gmail.com",
      replyTo: cleanEmail,
      subject: `New message from ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
      html: `<p><strong>Name:</strong> ${cleanName}</p>
<p><strong>Email:</strong> ${cleanEmail}</p>
<hr />
<p>${cleanMessage.replace(/\n/g, "<br />")}</p>`,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("[contact route] Resend error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
