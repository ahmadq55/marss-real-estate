import { NextRequest, NextResponse } from "next/server";

// General questions from /contact. Deal submissions use /api/contact.
// The subject must stay different from "New Deal Inquiry", which marks deals in the inbox.

const DELIVERY_ERROR = "Your message could not be sent. Please call 972.694.6407 or email support@marssrealestate.com.";

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown> | null;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = clean(body?.name, 120).replace(/\s+/g, " ");
  const email = clean(body?.email, 254);
  const message = clean(body?.message, 4000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Missing or invalid fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[message] Email delivery is not configured");
    return NextResponse.json({ ok: false, error: DELIVERY_ERROR }, { status: 503 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "Marss Real Estate <support@marssrealestate.com>",
        to: ["support@marssrealestate.com"],
        reply_to: email,
        subject: `General Question from ${name}`,
        // Plain text, so nothing the sender types can be read as HTML.
        text: `General question from the website contact form\n\nName: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.id) {
      console.error("[message] Notification rejected", { status: res.status });
      return NextResponse.json({ ok: false, error: DELIVERY_ERROR }, { status: 502 });
    }
    console.info("[message] Notification accepted", { id: data.id });
  } catch {
    console.error("[message] Notification request failed");
    return NextResponse.json({ ok: false, error: DELIVERY_ERROR }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
