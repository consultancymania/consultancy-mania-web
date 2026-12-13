import { NextResponse } from "next/server";

/**
 * Receives lead form submissions and forwards them to:
 *  - a Google Sheet (LEADS_SHEET_WEBHOOK_URL, see docs/google-sheet-webhook.gs), and/or
 *  - an email inbox via Resend (RESEND_API_KEY + LEADS_TO_EMAIL).
 * Configure at least one in your hosting environment variables.
 */

const FIELDS = [
  "name", "whatsapp", "email", "city", "interest", "level", "degree", "university", "cgpa",
  "passingYear", "gap", "english", "englishScore", "germanLevel", "intake", "message", "source", "page",
] as const;

const clean = (v: unknown, max = 1000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this field.
  if (clean(body.company)) return NextResponse.json({ ok: true });

  const lead: Record<string, string> = { submittedAt: new Date().toISOString() };
  for (const f of FIELDS) lead[f] = clean(body[f], f === "message" ? 3000 : 200);

  if (!lead.name || !lead.whatsapp) {
    return NextResponse.json({ ok: false, error: "Name and WhatsApp number are required" }, { status: 400 });
  }

  const tasks: Promise<Response>[] = [];

  const sheetUrl = process.env.LEADS_SHEET_WEBHOOK_URL;
  if (sheetUrl) {
    tasks.push(
      fetch(sheetUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }),
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_TO_EMAIL;
  if (resendKey && to) {
    const rows = Object.entries(lead)
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#667085">${k}</td><td>${escapeHtml(v)}</td></tr>`)
      .join("");
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEADS_FROM_EMAIL ?? "Consultancy Mania <onboarding@resend.dev>",
          to: to.split(",").map((s) => s.trim()),
          reply_to: lead.email || undefined,
          subject: `New lead: ${lead.name} (${lead.level || lead.interest || "profile"})`,
          html: `<h2>New profile from the website</h2><table>${rows}</table>`,
        }),
      }),
    );
  }

  if (tasks.length === 0) {
    // Nothing configured yet: log so the lead is not silently lost in development.
    console.warn("[lead] No delivery configured. Lead received:", lead);
    return NextResponse.json({ ok: true, delivered: false });
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    console.error("[lead] Delivery failed", results);
    return NextResponse.json({ ok: false, error: "Could not deliver lead" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
