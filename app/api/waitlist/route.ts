import { NextRequest, NextResponse } from "next/server";
import { clean, isBot, isEmail, saveLead, sendAlerts } from "../../lib/leads";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (isBot(body)) return NextResponse.json({ ok: true });

  const email = clean(body.email).toLowerCase();
  if (!isEmail(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });

  const lead = { type: "waitlist" as const, email, page: clean(body.page, 200) };
  try {
    await saveLead(lead, req.headers.get("user-agent") ?? "");
  } catch (err) {
    console.error("Failed to store waitlist signup:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
  await sendAlerts(lead);
  return NextResponse.json({ ok: true });
}
