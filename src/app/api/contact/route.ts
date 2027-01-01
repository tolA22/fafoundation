import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Runs on the server, so the SMTP password never reaches the browser.
export const runtime = "nodejs";

const MAX_LENGTH = { name: 200, email: 320, phone: 40, message: 5000 };

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden "website" field: people never fill it in, spam bots usually do.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, MAX_LENGTH.name);
  const email = clean(body.email, MAX_LENGTH.email);
  const phone = clean(body.phone, MAX_LENGTH.phone);
  const message = clean(body.message, MAX_LENGTH.message);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please fill in your name, a valid email and a message." },
      { status: 400 }
    );
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } =
    process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL) {
    console.error("Contact form: SMTP settings are missing. See .env.example.");
    return NextResponse.json(
      { error: "Messages can't be sent right now. Please call or email us instead." },
      { status: 500 }
    );
  }

  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    phone: escapeHtml(phone || "Not given"),
    message: escapeHtml(message).replace(/\n/g, "<br>"),
  };

  try {
    await transporter.sendMail({
      from: `"FAF Website" <${CONTACT_FROM_EMAIL || SMTP_USER}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: { name, address: email },
      subject: `New contact form message from ${name.replace(/[\r\n]/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not given"}\n\n${message}`,
      html: `
        <h2>New message from the website contact form</h2>
        <p><strong>Name:</strong> ${safe.name}</p>
        <p><strong>Email:</strong> ${safe.email}</p>
        <p><strong>Phone:</strong> ${safe.phone}</p>
        <p><strong>Message:</strong></p>
        <p>${safe.message}</p>
      `,
    });
  } catch (error) {
    console.error("Contact form: sending failed", error);
    return NextResponse.json(
      { error: "Something went wrong sending your message. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
