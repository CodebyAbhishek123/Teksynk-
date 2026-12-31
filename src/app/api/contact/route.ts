import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactSchema } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        message: "Too many inquiries sent from this network. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request payload. Please submit the form again." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!errors[key]) {
        errors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        message: "Please review the highlighted fields and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Reject automated bot submissions silently via honeypot field
  if (data.website && data.website.length > 0) {
    return NextResponse.json(
      { message: "Unable to accept submission." },
      { status: 400 }
    );
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || "587");
  const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || smtpUser;
  const toEmail = process.env.CONTACT_TO_EMAIL || "info@teksynk.com";

  // Never simulate successful email delivery when mail transport is not configured.
  if (!smtpHost || !smtpUser || !smtpPass || !fromEmail) {
    return NextResponse.json(
      {
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Email delivery is not configured on this server yet. Please contact us directly by email or phone so your inquiry reaches our team.",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = escapeHtml(data.name);
    const safeEmail = escapeHtml(data.email);
    const safePhone = escapeHtml(data.phone || "Not provided");
    const safeCompany = escapeHtml(data.company || "Not provided");
    const safeService = escapeHtml(data.service);
    const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");

    await transporter.sendMail({
      from: `"TEKSYNK Website" <${fromEmail}>`,
      to: toEmail,
      replyTo: data.email,
      subject: `New Inquiry: ${data.service} — ${data.name}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || "Not provided"}`,
        `Company: ${data.company || "Not provided"}`,
        `Topic: ${data.service}`,
        "",
        "Message:",
        data.message,
      ].join("\n"),
      html: `
        <div style="font-family: Inter, system-ui, sans-serif; color: #101828; max-width: 600px; line-height: 1.6;">
          <h2 style="margin: 0 0 16px; color: #101828;">New Website Inquiry — TEKSYNK</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr><td style="padding: 6px 0; color: #667085; width: 120px;"><strong>Name:</strong></td><td>${safeName}</td></tr>
            <tr><td style="padding: 6px 0; color: #667085;"><strong>Email:</strong></td><td>${safeEmail}</td></tr>
            <tr><td style="padding: 6px 0; color: #667085;"><strong>Phone:</strong></td><td>${safePhone}</td></tr>
            <tr><td style="padding: 6px 0; color: #667085;"><strong>Company:</strong></td><td>${safeCompany}</td></tr>
            <tr><td style="padding: 6px 0; color: #667085;"><strong>Topic:</strong></td><td>${safeService}</td></tr>
          </table>
          <div style="padding: 16px; background: #F5F8FF; border: 1px solid #E5EAF2; border-radius: 12px;">
            <p style="margin: 0 0 6px; font-size: 12px; color: #2563EB; font-weight: 600; text-transform: uppercase;">Message</p>
            <p style="margin: 0;">${safeMessage}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      {
        message:
          "Thank you for reaching out. Your message has been sent to our team, and we will get back to you during business hours.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Failed to send contact email:", err);
    return NextResponse.json(
      {
        message:
          "We encountered an error delivering your message. Please email us directly at info@teksynk.com or call +91 70167 86959.",
      },
      { status: 500 }
    );
  }
}
