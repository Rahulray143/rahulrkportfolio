import { NextResponse } from "next/server";
import { personal } from "@/data/personal";

/**
 * POST /api/contact
 *
 * Contact form endpoint. Delivery is configured via environment variables:
 *
 *   RESEND_API_KEY      — Resend API key (https://resend.com)
 *   CONTACT_EMAIL       — inbox that receives messages (verified sender domain)
 *   CONTACT_WEBHOOK_URL — optional fallback: POST the JSON payload to any
 *                         HTTPS endpoint (Slack/Discord/CRM webhook)
 *
 * If neither is configured the endpoint returns 503 — no fake success.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Payload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown; // honeypot
};

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without doing anything
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter your name (2–120 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (subject.length < 3 || subject.length > 160) {
    return NextResponse.json(
      { error: "Please enter a subject (3–160 characters)." },
      { status: 400 }
    );
  }
  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { error: "Message must be between 10 and 5000 characters." },
      { status: 400 }
    );
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    "",
    message,
  ].join("\n");

  // Preferred path: Resend email API
  const resendKey = process.env.RESEND_API_KEY;
  const inbox = process.env.CONTACT_EMAIL ?? personal.email;
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `${personal.name} Portfolio <onboarding@resend.dev>`,
          to: [inbox],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text,
        }),
      });
      if (!res.ok) {
        const detail = await res.text();
        console.error("Resend error:", res.status, detail);
        return NextResponse.json(
          { error: "Failed to send message. Please email me directly." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("Resend request failed:", err);
      return NextResponse.json(
        { error: "Failed to send message. Please email me directly." },
        { status: 502 }
      );
    }
  }

  // Fallback path: generic webhook (Slack, Discord, CRM, etc.)
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          source: "portfolio-contact",
        }),
      });
      if (!res.ok) {
        console.error("Webhook error:", res.status);
        return NextResponse.json(
          { error: "Failed to send message. Please email me directly." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("Webhook request failed:", err);
      return NextResponse.json(
        { error: "Failed to send message. Please email me directly." },
        { status: 502 }
      );
    }
  }

  // Not configured — be honest rather than fake a success
  console.warn("Contact form submitted but no email/webhook is configured.");
  return NextResponse.json(
    {
      error:
        "The contact service isn't configured yet. Please reach me at " +
        personal.email +
        " directly.",
    },
    { status: 503 }
  );
}
