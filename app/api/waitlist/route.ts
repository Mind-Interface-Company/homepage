import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { ROLE_VALUES } from "../../early-access/roles";

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = clean(body?.email, 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  // Role is optional for older clients; reject unknown values.
  const role = clean(body?.role, 32);
  if (role && !ROLE_VALUES.includes(role)) {
    return NextResponse.json(
      { error: "Choose how you would like to be involved." },
      { status: 400 }
    );
  }

  const key = `waitlist/${Date.now()}-${randomUUID()}.json`;

  try {
    await put(
      key,
      JSON.stringify({
        email,
        role: role || null,
        name: clean(body?.name, 120) || null,
        note: clean(body?.note, 2000) || null,
        submittedAt: new Date().toISOString(),
      }),
      { access: "private", contentType: "application/json", addRandomSuffix: false }
    );
  } catch (err) {
    console.error("Failed to store waitlist signup:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
