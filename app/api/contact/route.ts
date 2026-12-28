import { NextRequest, NextResponse } from "next/server";
import { buildDealAlert, DEAL_ALERT_SUBJECT, isDealRequest } from "@/lib/deal-alert";

const DELIVERY_ERROR = "Your inquiry could not be sent. Please call 972-694-6407 or email support@marssrealestate.com.";

/** Escape user input before embedding in HTML emails */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

/** Basic email format check */
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const AUTO_RESPONSE_HTML = (name: string) => `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e5e5e5; padding: 40px;">
  <div style="text-align: center; margin-bottom: 32px;">
    <div style="color: #EAB308; font-weight: 700; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 8px;">MARSS REAL ESTATE</div>
    <h1 style="color: #ffffff; font-size: 22px; font-weight: 800; margin: 0 0 8px;">We Received Your Inquiry</h1>
    <p style="color: #9ca3af; font-size: 14px; margin: 0;">A member of our team will review your inquiry.</p>
  </div>

  <div style="background: #111; border: 1px solid #1f1f1f; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
    <p style="color: #d1d5db; font-size: 14px; line-height: 1.7; margin: 0;">
      Hi ${escapeHtml(name)},<br/><br/>
      Thank you for reaching out to Marss Real Estate. We&apos;ve received your inquiry and a member of our team will follow up after reviewing it.
      <br/><br/>
      For urgent matters, call us directly at <a href="tel:9726946407" style="color: #EAB308;">972.694.6407</a>.
    </p>
  </div>

  <div style="background: #111; border: 1px solid #1f1f1f; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
    <div style="color: #EAB308; font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 12px;">What Happens Next</div>
    <p style="color: #9ca3af; font-size: 13px; line-height: 1.6; margin: 0;">
      We review each inquiry against our acquisition criteria and follow up if there is a fit. We may ask for a few basic details. No offer or outcome is promised before adequate review.
      <br/><br/>
      Deals that arrive after 3 PM Central, or on a weekend or holiday, are checked the next business day in the morning.
    </p>
  </div>

  <div style="text-align: center; padding-top: 24px; border-top: 1px solid #1f1f1f;">
    <p style="color: #9ca3af; font-size: 13px; margin: 0 0 4px;">Marss Real Estate &bull; Frisco, TX</p>
    <p style="color: #6b7280; font-size: 12px; margin: 0;">972.694.6407 &bull; support@marssrealestate.com &bull; marssrealestate.com</p>
  </div>
</div>
`;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name     = typeof body.name     === "string" ? body.name.trim().slice(0, 120)  : "";
  const email    = typeof body.email    === "string" ? body.email.trim().slice(0, 254)  : "";
  const phone    = typeof body.phone    === "string" ? body.phone.trim().slice(0, 30)   : "";
  const role     = typeof body.role     === "string" ? body.role.trim().slice(0, 80)    : "";
  const assetType = typeof body.assetType === "string" ? body.assetType.trim().slice(0, 120) : "";
  const dealSize = typeof body.dealSize === "string" ? body.dealSize.trim().slice(0, 80)  : "";
  const message  = typeof body.message  === "string" ? body.message.trim().slice(0, 4000) : "";
  const location = typeof body.location === "string" ? body.location.trim().slice(0, 120) : "";
  const revenueRange = typeof body.revenueRange === "string" ? body.revenueRange.trim().slice(0, 80) : "";
  const timeline = typeof body.timeline === "string" ? body.timeline.trim().slice(0, 80) : "";
  const service = typeof body.service === "string" ? body.service.trim().slice(0, 80) : "";
  const source = typeof body.source === "string" ? body.source.trim().slice(0, 80) : "";
  const optionalRow = (label: string, value: string) =>
    value
      ? `<tr><td style="padding:8px 0;color:#9ca3af;"><strong style="color:#fff;">${label}:</strong></td><td style="padding:8px 0;">${escapeHtml(value)}</td></tr>`
      : "";

  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email address" }, { status: 400 });
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL || "Marss Real Estate <support@marssrealestate.com>";
  if (!RESEND_API_KEY) {
    console.error("[contact] Email delivery is not configured");
    return NextResponse.json({ ok: false, error: DELIVERY_ERROR }, { status: 503 });
  }

  const internalHtml = `
    <div style="font-family:sans-serif;max-width:600px;">
      <h2 style="color:#EAB308;">New Deal Inquiry &mdash; Marss Real Estate</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:8px 0;color:#9ca3af;"><strong style="color:#fff;">Name:</strong></td><td style="padding:8px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:8px 0;color:#9ca3af;"><strong style="color:#fff;">Email:</strong></td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:8px 0;color:#9ca3af;"><strong style="color:#fff;">Phone:</strong></td><td style="padding:8px 0;">${escapeHtml(phone) || "Not provided"}</td></tr>
        <tr><td style="padding:8px 0;color:#9ca3af;"><strong style="color:#fff;">Role:</strong></td><td style="padding:8px 0;">${escapeHtml(role) || "Not specified"}</td></tr>
        <tr><td style="padding:8px 0;color:#9ca3af;"><strong style="color:#fff;">Asset Type:</strong></td><td style="padding:8px 0;">${escapeHtml(assetType) || "Not specified"}</td></tr>
        <tr><td style="padding:8px 0;color:#9ca3af;"><strong style="color:#fff;">Deal Size:</strong></td><td style="padding:8px 0;">${escapeHtml(dealSize) || "Not specified"}</td></tr>
        ${optionalRow("Location", location)}${optionalRow("Revenue / EBITDA", revenueRange)}${optionalRow("Timeline", timeline)}${optionalRow("Heard About Us", source)}
      </table>
      <div style="margin-top:16px;padding:16px;background:#111;border-radius:8px;">
        <strong style="color:#EAB308;">Message:</strong>
        <p style="color:#d1d5db;margin-top:8px;white-space:pre-wrap;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  // Success means the lead notification was accepted by the email provider.
  // Acknowledgment failure must not invite duplicate lead submissions.
  try {
    const internalRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: sender,
        to: ["support@marssrealestate.com"],
        reply_to: email,
        subject: `New Deal Inquiry from ${name} — ${assetType || role || "Inquiry"}`,
        html: internalHtml,
      }),
    });
    const internalData = await internalRes.json();
    if (!internalRes.ok || typeof internalData.id !== "string" || !internalData.id) {
      console.error("[contact] Lead notification rejected", {
        status: internalRes.status,
        code: typeof internalData.name === "string" ? internalData.name : "invalid_response",
      });
      return NextResponse.json({ ok: false, error: DELIVERY_ERROR }, { status: 502 });
    }
    console.info("[contact] Lead notification accepted", { id: internalData.id });
  } catch {
    console.error("[contact] Lead notification request failed");
    return NextResponse.json({ ok: false, error: DELIVERY_ERROR }, { status: 502 });
  }

  // The lead email above is already delivered, so a failed alert is only logged.
  const inquiry = {
    name, email, phone, role, service, assetType, dealSize,
    location, revenueRange, timeline, source, message,
  };
  if (isDealRequest(inquiry)) {
    try {
      const alertRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
          from: sender,
          to: [process.env.DEAL_ALERT_EMAIL || "support@marssrealestate.com"],
          reply_to: email,
          subject: DEAL_ALERT_SUBJECT,
          text: buildDealAlert(inquiry),
        }),
      });
      if (!alertRes.ok) console.error("[contact] Deal alert rejected", { status: alertRes.status });
    } catch {
      console.error("[contact] Deal alert request failed");
    }
  }

  let acknowledgmentSent = false;
  try {
    const autoReplyRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: sender,
        to: [email],
        subject: "We received your inquiry — Marss Real Estate",
        html: AUTO_RESPONSE_HTML(name),
      }),
    });
    const autoReplyData = await autoReplyRes.json();
    acknowledgmentSent = autoReplyRes.ok && typeof autoReplyData.id === "string" && !!autoReplyData.id;
    if (!acknowledgmentSent) {
      console.warn("[contact] Acknowledgment rejected", { status: autoReplyRes.status });
    }
  } catch {
    console.warn("[contact] Acknowledgment request failed");
  }

  return NextResponse.json({ ok: true, acknowledgmentSent });
}
