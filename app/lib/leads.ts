import { neon } from "@neondatabase/serverless";

// One table for every form on the site. Each submission is saved to Postgres
// (Neon, DATABASE_URL), then alerts go out by email (Resend, RESEND_API_KEY)
// and, if configured, Telegram (TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID).
// Alerts never block or fail a submission: the row is what matters.

export type LeadType = "contact" | "reserve" | "waitlist" | "fit" | "deposit";

export type Lead = {
  type: LeadType;
  name?: string;
  email: string;
  topic?: string;
  message?: string;
  details?: Record<string, string>;
  page?: string;
};

const ALERT_TO = process.env.LEAD_ALERT_TO || "jackie@mindinterface.co";
const ALERT_FROM = process.env.LEAD_ALERT_FROM || "Mind Interface website <alerts@mindinterface.co>";

let tableReady: Promise<unknown> | null = null;

function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}

function ensureTable() {
  if (!tableReady) {
    const q = sql();
    tableReady = q`
      CREATE TABLE IF NOT EXISTS leads (
        id BIGSERIAL PRIMARY KEY,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        type TEXT NOT NULL,
        name TEXT,
        email TEXT NOT NULL,
        topic TEXT,
        message TEXT,
        details JSONB,
        page TEXT,
        user_agent TEXT
      )`.catch((err) => {
      tableReady = null;
      throw err;
    });
  }
  return tableReady;
}

export async function saveLead(lead: Lead, userAgent = "") {
  await ensureTable();
  const q = sql();
  const rows = await q`
    INSERT INTO leads (type, name, email, topic, message, details, page, user_agent)
    VALUES (${lead.type}, ${lead.name ?? null}, ${lead.email}, ${lead.topic ?? null}, ${lead.message ?? null},
            ${lead.details ? JSON.stringify(lead.details) : null}, ${lead.page ?? null}, ${userAgent.slice(0, 300)})
    RETURNING id`;
  return rows[0]?.id as number | undefined;
}

const LABEL: Record<LeadType, string> = {
  contact: "New enquiry",
  reserve: "New D-1 reservation",
  waitlist: "New waitlist signup",
  fit: "New D-1 fit check",
  deposit: "D-1 deposit paid",
};

function summary(lead: Lead) {
  const lines = [
    lead.name && `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    lead.topic && `Topic: ${lead.topic}`,
    ...Object.entries(lead.details ?? {})
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`),
    lead.message && `\n${lead.message}`,
  ].filter(Boolean);
  return lines.join("\n");
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export type Attachment = { filename: string; content: string }; // base64

async function emailAlert(lead: Lead, attachments?: Attachment[]) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const subject = `${LABEL[lead.type]}: ${lead.name || lead.email}${lead.topic ? ` (${lead.topic})` : ""}`;
  const text = summary(lead);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: ALERT_FROM,
      to: [ALERT_TO],
      reply_to: lead.email,
      subject,
      text,
      ...(attachments?.length ? { attachments } : {}),
      html: `<pre style="font-family:ui-monospace,Menlo,monospace;font-size:14px;white-space:pre-wrap">${esc(text)}</pre>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

async function telegramAlert(lead: Lead) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text: `${LABEL[lead.type]}\n\n${summary(lead)}`, disable_web_page_preview: true }),
  });
  if (!res.ok) throw new Error(`Telegram ${res.status}: ${await res.text()}`);
}

export async function sendAlerts(lead: Lead, attachments?: Attachment[]) {
  const results = await Promise.allSettled([emailAlert(lead, attachments), telegramAlert(lead)]);
  results.forEach((r) => r.status === "rejected" && console.error("Lead alert failed:", r.reason));
}

// Shared request helpers for the form routes.
export const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
// Hidden "website" field: people never fill it in, bots usually do.
export const isBot = (body: Record<string, unknown>) => clean(body.website) !== "";
