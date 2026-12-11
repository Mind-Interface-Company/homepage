import { neon } from "@neondatabase/serverless";
import Stripe from "stripe";
import { BATCH_SIZE, PRE_RESERVED } from "../kit";
import { sendAlerts } from "./leads";

// D-1 founding-batch reservations paid by deposit through Stripe Checkout.
// A row is written as "pending" when someone starts checkout, and becomes
// "paid" when Stripe confirms the payment (webhook, or the return page as a
// fallback). "refunded" is set when a refund comes through the webhook.

let stripeClient: Stripe | null = null;
export function stripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  if (!stripeClient) stripeClient = new Stripe(key);
  return stripeClient;
}

function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}

let ready: Promise<unknown> | null = null;
function ensureTable() {
  if (!ready) {
    ready = sql()`
      CREATE TABLE IF NOT EXISTS reservations (
        id BIGSERIAL PRIMARY KEY,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        session_id TEXT UNIQUE NOT NULL,
        payment_intent TEXT,
        status TEXT NOT NULL DEFAULT 'pending',
        name TEXT,
        email TEXT NOT NULL,
        control TEXT,
        use_with TEXT,
        model TEXT,
        amount INTEGER,
        currency TEXT,
        paid_at TIMESTAMPTZ,
        refunded_at TIMESTAMPTZ
      )`
      .then(() => sql()`ALTER TABLE reservations ADD COLUMN IF NOT EXISTS livemode BOOLEAN`)
      .catch((err) => {
      ready = null;
      throw err;
    });
  }
  return ready;
}

export type Pending = { sessionId: string; name: string; email: string; control: string; useWith: string; model: string; amount: number; currency: string };

export async function savePending(r: Pending) {
  await ensureTable();
  await sql()`
    INSERT INTO reservations (session_id, name, email, control, use_with, model, amount, currency)
    VALUES (${r.sessionId}, ${r.name}, ${r.email}, ${r.control}, ${r.useWith}, ${r.model}, ${r.amount}, ${r.currency})
    ON CONFLICT (session_id) DO NOTHING`;
}

// Marks a Checkout Session paid. Returns true only the first time, so the alert goes out once.
export async function markPaid(session: Stripe.Checkout.Session) {
  if (session.payment_status !== "paid") return false;
  await ensureTable();
  const pi = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;
  const m = session.metadata ?? {};
  const email = session.customer_details?.email || session.customer_email || m.email || "";
  const rows = await sql()`
    INSERT INTO reservations (session_id, payment_intent, status, name, email, control, use_with, model, amount, currency, paid_at, livemode)
    VALUES (${session.id}, ${pi}, 'paid', ${m.name ?? null}, ${email}, ${m.control ?? null}, ${m.use_with ?? null}, ${m.model ?? null},
            ${session.amount_total ?? null}, ${session.currency ?? null}, now(), ${session.livemode})
    ON CONFLICT (session_id) DO UPDATE SET status = 'paid', payment_intent = EXCLUDED.payment_intent, paid_at = now(), livemode = EXCLUDED.livemode
      WHERE reservations.status = 'pending'
    RETURNING id`;
  if (!rows.length) return false;
  await sendAlerts({
    type: "deposit",
    name: m.name,
    email,
    details: {
      Amount: `${((session.amount_total ?? 0) / 100).toFixed(2)} ${(session.currency ?? "").toUpperCase()}`,
      Control: m.control ?? "",
      "Use it with": m.use_with ?? "",
      "Make and model": m.model ?? "",
      "Stripe session": session.id,
      Mode: session.livemode ? "LIVE" : "test (not counted)",
    },
    page: "/retrofitkit",
  });
  return true;
}

export async function markRefunded(paymentIntent: string) {
  await ensureTable();
  await sql()`UPDATE reservations SET status = 'refunded', refunded_at = now() WHERE payment_intent = ${paymentIntent}`;
}

// Founding-batch units still available. Only live-mode payments count; Stripe sandbox
// (test) payments are recorded but never use up a kit. Falls back to the whole batch if the database can't be reached.
export async function unitsLeft() {
  try {
    await ensureTable();
    const rows = await sql()`SELECT count(*)::int AS n FROM reservations WHERE status = 'paid' AND livemode IS TRUE`;
    return Math.max(0, BATCH_SIZE - PRE_RESERVED - (rows[0]?.n ?? 0));
  } catch (err) {
    console.error("Could not count reservations:", err);
    return Math.max(0, BATCH_SIZE - PRE_RESERVED);
  }
}
