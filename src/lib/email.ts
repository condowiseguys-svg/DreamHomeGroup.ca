import "server-only";

/**
 * Sends one email through Resend (the same email service condowiseguys.com uses).
 * Settings (Vercel environment variables):
 *   RESEND_API_KEY  – the Resend key
 *   QUOTE_FROM      – sender, e.g. "DreamHomeGroup.ca <quotes@condowiseguys.com>" (must be on a domain verified in Resend)
 *   QUOTE_TO        – where quote requests go (defaults to DreamHomeCanada@gmail.com)
 */
export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export async function sendEmail(msg: { to: string; replyTo?: string; subject: string; text: string; html: string }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.RESEND_API_KEY!.trim()}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM?.trim() || "DreamHomeGroup.ca <quotes@condowiseguys.com>",
      to: [msg.to],
      reply_to: msg.replyTo,
      subject: msg.subject,
      text: msg.text,
      html: msg.html,
    }),
  });
  const body = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
  if (!res.ok) throw new Error(`Email failed: ${body.message ?? res.status}`);
  return body.id ?? "";
}
