import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";

// Stores a D1 founding-batch reservation request. Payment of the deposit
// is not taken here yet: connect a checkout (e.g. a Stripe Payment Link) next.
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const name = str(body.name);
  const email = str(body.email).toLowerCase();
  const useWith = str(body.useWith);
  const band = str(body.band);
  const model = str(body.model);

  if (!name) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  try {
    await put(
      `reservations/${Date.now()}-${randomUUID()}.json`,
      JSON.stringify({ name, email, useWith, band, model, submittedAt: new Date().toISOString() }),
      { access: "private", contentType: "application/json", addRandomSuffix: false }
    );
  } catch (err) {
    console.error("Failed to store reservation:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
