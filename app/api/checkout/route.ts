import { NextRequest, NextResponse } from "next/server";
import { clean, isBot, isEmail } from "../../lib/leads";
import { savePending, stripe, unitsLeft } from "../../lib/reservations";
import { DEPOSIT_CENTS, EEG_ADDON, KIT_NAME, PRICE } from "../../kit";

// Starts a Stripe Checkout for the D-1 founding-batch deposit and returns its URL.
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (isBot(body)) return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 400 });

  const name = clean(body.name);
  const email = clean(body.email).toLowerCase();
  const control = clean(body.band);
  const useWith = clean(body.useWith);
  const model = clean(body.model);
  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });

  if ((await unitsLeft()) <= 0) {
    return NextResponse.json({ error: "The founding batch is fully reserved. Email us to join the waitlist." }, { status: 409 });
  }

  const origin = req.headers.get("origin") || `https://${req.headers.get("host")}`;
  try {
    const session = await stripe().checkout.sessions.create({
      mode: "payment",
      customer_email: email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "sgd",
            unit_amount: DEPOSIT_CENTS,
            product_data: {
              name: `${KIT_NAME} founding batch deposit`,
              description: `Holds one founding-batch ${KIT_NAME} kit (${control || "Armband control"}). Refundable until your kit ships. Price ${PRICE} (+${EEG_ADDON} with mind control), balance due before shipping.`,
            },
          },
        },
      ],
      metadata: { name, email, control, use_with: useWith, model },
      payment_intent_data: { description: `${KIT_NAME} founding batch deposit`, metadata: { name, control } },
      success_url: `${origin}/retrofitkit/reserved?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/retrofitkit#reserve`,
    });
    await savePending({ sessionId: session.id, name, email, control, useWith, model, amount: DEPOSIT_CENTS, currency: "sgd" }).catch((err) =>
      console.error("Could not save pending reservation:", err),
    );
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout failed:", err);
    return NextResponse.json({ error: "We couldn't start the payment. Please try again in a moment." }, { status: 500 });
  }
}
