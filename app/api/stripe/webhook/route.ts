import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { markPaid, markRefunded, stripe } from "../../../lib/reservations";

// Stripe calls this when a deposit is paid (or refunded). Add it in Stripe under
// Developers → Webhooks: https://mindinterface.co/api/stripe/webhook with the events
// checkout.session.completed, checkout.session.async_payment_succeeded and charge.refunded,
// then put its signing secret in STRIPE_WEBHOOK_SECRET.
export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const sig = req.headers.get("stripe-signature");
  if (!secret || !sig) return NextResponse.json({ error: "Not configured" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(await req.text(), sig, secret);
  } catch {
    return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  }

  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      await markPaid(event.data.object as Stripe.Checkout.Session);
    } else if (event.type === "charge.refunded") {
      const charge = event.data.object as Stripe.Charge;
      const pi = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
      if (pi && charge.refunded) await markRefunded(pi);
    }
  } catch (err) {
    console.error("Webhook handling failed:", err);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 });
  }
  return NextResponse.json({ received: true });
}
