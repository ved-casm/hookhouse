import nodemailer from "nodemailer";
import { clientThankYou, ownerNotification, type Brief } from "@/lib/emails";

export const runtime = "nodejs";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return Response.json({ error: "bad request" }, { status: 400 }); }

  // honeypot: real people never fill this hidden field
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const raw = {
    name: clean(body.name, 80),
    email: clean(body.email, 120),
    brand: clean(body.brand, 100) || "-",
    need: clean(body.need, 40) || "Not sure yet",
    message: clean(body.message, 1500),
  };
  if (!raw.name || !raw.message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(raw.email)) {
    return Response.json({ error: "missing fields" }, { status: 400 });
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return Response.json({ error: "email not configured" }, { status: 500 });

  const sentAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const d: Brief = {
    name: esc(raw.name), email: esc(raw.email), brand: esc(raw.brand), need: esc(raw.need),
    message: esc(raw.message).replace(/\n/g, "<br>"), sent_at: sentAt,
  };

  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
  const from = `"Hookhouse" <${user}>`;
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

  try {
    await transporter.sendMail({
      from, to: user, replyTo: raw.email,
      subject: oneLine(`New brief from ${raw.name} (${raw.brand})`),
      html: ownerNotification(d),
    });
    await transporter.sendMail({
      from, to: raw.email, replyTo: user,
      subject: oneLine(`Thanks ${raw.name}! Hookhouse got your brief`),
      html: clientThankYou(d),
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("contact mail failed", err);
    return Response.json({ error: "send failed" }, { status: 502 });
  }
}
