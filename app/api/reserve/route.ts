import { NextRequest, NextResponse } from "next/server";
import { clean, isBot, isEmail, saveLead, sendAlerts } from "../../lib/leads";

// Stores a D1 founding-batch reservation request and alerts the team. Payment
// of the deposit is not taken here yet: connect a checkout (e.g. a Stripe Payment Link) next.
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (isBot(body)) return NextResponse.json({ ok: true });

  const name = clean(body.name);
  const email = clean(body.email).toLowerCase();
  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });

  const lead = {
    type: "reserve" as const,
    name,
    email,
    details: { "Use it with": clean(body.useWith), "Control band": clean(body.band), "Make and model": clean(body.model) },
    page: "/retrofitkit",
  };
  try {
    await saveLead(lead, req.headers.get("user-agent") ?? "");
  } catch (err) {
    console.error("Failed to store reservation:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
  await sendAlerts(lead);
  return NextResponse.json({ ok: true });
}
