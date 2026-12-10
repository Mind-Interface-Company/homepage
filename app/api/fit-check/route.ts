import { NextRequest, NextResponse } from "next/server";
import { clean, isBot, isEmail, saveLead, sendAlerts } from "../../lib/leads";

// D-1 fit check: name, email, chair model and a joystick photo. The lead is
// saved to the database; the photo is attached to the alert email (not stored).
const MAX_PHOTO_BYTES = 3_000_000;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "That upload was too large. Try a smaller photo." }, { status: 400 });
  }
  if (isBot(body)) return NextResponse.json({ ok: true });

  const name = clean(body.name);
  const email = clean(body.email).toLowerCase();
  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });

  const m = typeof body.photo === "string" ? body.photo.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/) : null;
  if (!m) return NextResponse.json({ error: "Please add a photo of your joystick." }, { status: 400 });
  const photo = m[1];
  if (photo.length * 0.75 > MAX_PHOTO_BYTES) {
    return NextResponse.json({ error: "That photo is too large. Try a smaller one." }, { status: 400 });
  }

  const lead = {
    type: "fit" as const,
    name,
    email,
    details: { "Chair make and model": clean(body.model), Photo: "attached to the alert email" },
    page: "/retrofitkit",
  };
  try {
    await saveLead(lead, req.headers.get("user-agent") ?? "");
  } catch (err) {
    console.error("Failed to store fit check:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
  await sendAlerts(lead, [{ filename: "joystick.jpg", content: photo }]);
  return NextResponse.json({ ok: true });
}
