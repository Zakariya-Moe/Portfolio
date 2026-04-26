import { contactSchema } from "@/lib/validation";
import { SITE } from "@/lib/constants";
import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid form data" },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;
    const toEmail = process.env.CONTACT_TO_EMAIL ?? SITE.email;

    if (!apiKey || !fromEmail) {
      console.error(
        "Contact form: missing RESEND_API_KEY or CONTACT_FROM_EMAIL env vars",
      );
      return NextResponse.json(
        { ok: false, error: "Email service is not configured" },
        { status: 500 },
      );
    }

    const resend = new Resend(apiKey);
    const { name, email, message } = parsed.data;

    const { error } = await resend.emails.send({
      from: `Portfolio Contact <${fromEmail}>`,
      to: [toEmail],
      replyTo: email,
      subject: `New message from ${name}`,
      text: [
        `From: ${name} <${email}>`,
        `Sent: ${new Date().toISOString()}`,
        "",
        message,
      ].join("\n"),
      html: renderEmailHtml({ name, email, message }),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to send message" },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected error" },
      { status: 500 },
    );
  }
}

function renderEmailHtml({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}): string {
  const esc = (s: string) =>
    s.replace(/[&<>"']/g, (c) =>
      c === "&"
        ? "&amp;"
        : c === "<"
          ? "&lt;"
          : c === ">"
            ? "&gt;"
            : c === '"'
              ? "&quot;"
              : "&#39;",
    );

  return `<!doctype html>
<html>
  <body style="font-family: ui-sans-serif, system-ui, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px; color: #141414;">
    <h1 style="font-size: 20px; margin: 0 0 24px;">New portfolio message</h1>
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 24px;">
      <tr>
        <td style="padding: 8px 0; color: #6b6b6b; width: 80px;">Name</td>
        <td style="padding: 8px 0;">${esc(name)}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #6b6b6b;">Email</td>
        <td style="padding: 8px 0;"><a href="mailto:${esc(email)}" style="color: #dc4423;">${esc(email)}</a></td>
      </tr>
    </table>
    <div style="border-top: 1px solid #e5e5e5; padding-top: 20px; white-space: pre-wrap; line-height: 1.6;">${esc(message)}</div>
  </body>
</html>`;
}
