"use server";

import { emailConfigured, sendEmail } from "@/lib/email";
import { site } from "@/lib/site";
import { SERVICES, type QuoteState } from "./services";


const FIELDS = [
  ["name", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["service", "Service"],
  ["property", "Strata or property name"],
  ["location", "Address or community"],
  ["units", "Number of units or lots"],
  ["timing", "When it's needed"],
  ["message", "Message"],
] as const;

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function requestQuote(_prev: QuoteState, form: FormData): Promise<QuoteState> {
  // Spam traps: a hidden field people never fill in, and forms submitted impossibly fast.
  // Each block is logged (Vercel → Logs) so a real request caught by mistake can be found.
  if (String(form.get("hp_field") ?? "").trim()) {
    console.warn("quote form: blocked as spam (hidden field filled)");
    return { error: `We couldn't send that. Please wait a moment and try again, or email ${site.email}.` };
  }
  const started = Number(form.get("started") ?? 0);
  if (started && Date.now() - started < 2000) {
    console.warn("quote form: blocked as spam (sent within 2 seconds)");
    return { error: `We couldn't send that. Please wait a moment and try again, or email ${site.email}.` };
  }

  const values = Object.fromEntries(
    FIELDS.map(([key]) => [key, String(form.get(key) ?? "").trim().slice(0, key === "message" ? 4000 : 200)]),
  ) as Record<(typeof FIELDS)[number][0], string>;

  if (!values.name) return { error: "Please enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return { error: "Please enter a valid email address." };
  if (!SERVICES.includes(values.service as (typeof SERVICES)[number])) return { error: "Please choose a service." };

  if (!emailConfigured()) {
    return { error: `Our form isn't connected yet. Please email ${site.email} or call ${site.phone}.` };
  }

  const rows = FIELDS.filter(([key]) => values[key]);
  let ref = "";
  try {
    ref = await sendEmail({
      to: process.env.QUOTE_TO?.trim() || site.email,
      replyTo: values.email,
      subject: `Quote request: ${values.service}${values.property ? `, ${values.property}` : ""}`,
      text: rows.map(([key, label]) => `${label}: ${values[key]}`).join("\n") + "\n\nReply to this email to answer the client directly.",
      html:
        `<h2 style="font-family:sans-serif">New quote request from dreamhomegroup.ca</h2><table style="font-family:sans-serif;border-collapse:collapse">` +
        rows
          .map(
            ([key, label]) =>
              `<tr><td style="padding:6px 12px 6px 0;vertical-align:top;color:#555"><b>${label}</b></td><td style="padding:6px 0;white-space:pre-wrap">${escape(values[key])}</td></tr>`,
          )
          .join("") +
        `</table><p style="font-family:sans-serif;color:#555">Reply to this email to answer the client directly.</p>`,
    });
  } catch (e) {
    console.error("quote form: email failed", e);
    return { error: `Sorry, your request didn't go through. Please email ${site.email} or call ${site.phone}.` };
  }
  console.log("quote form: emailed", values.service, ref);
  return { ok: true, ref: ref.slice(0, 8) };
}
