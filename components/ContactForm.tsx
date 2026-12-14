"use client";
import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/data";

export default function ContactForm() {
  const [state, setState] = useState<{ msg: string; cls: string }>({ msg: "", cls: "" });
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    for (const k in d) d[k] = String(d[k]).trim();
    if (!d.name || !d.message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) {
      setState({ msg: "Name, a valid email and a few words about the product, please!", cls: "err" });
      return;
    }
    setBusy(true); setState({ msg: "Sending...", cls: "" });
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      setState({ msg: "Got it! Check your inbox, a thank-you mail is on its way.", cls: "ok" });
    } catch {
      setState({ msg: `Couldn't send right now. Please email ${CONTACT_EMAIL} directly.`, cls: "err" });
    } finally { setBusy(false); }
  }

  return (
    <form className="brief" onSubmit={onSubmit} noValidate>
      <h3 className="tag p">Send a brief</h3>
      <label>Your name<input name="name" autoComplete="name" required maxLength={80} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={120} /></label>
      <label>Brand / company<input name="brand" autoComplete="organization" maxLength={100} /></label>
      <label>What do you need?
        <select name="need" defaultValue="UGC videos">
          <option>UGC videos</option><option>Ad creatives</option><option>Both</option><option>Not sure yet</option>
        </select>
      </label>
      <label>Tell us about the product<textarea name="message" rows={4} maxLength={1500} required /></label>
      {/* honeypot: bots fill this, people don't see it */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <button className="send" type="submit" disabled={busy}>Send it! ★</button>
      <p className={`status ${state.cls}`} role="status" aria-live="polite">{state.msg}</p>
    </form>
  );
}
