import { NextResponse } from "next/server";

// POST /api/subscribe  { contact: "email or WhatsApp number", source?: "drop" | "plan" }
// TODO: persist (Supabase/Postgres) and sync to email/WhatsApp tool. Add NDPA consent.
export async function POST(req: Request) {
  const { contact, source } = (await req.json().catch(() => ({}))) as {
    contact?: string;
    source?: string;
  };
  const value = contact?.trim() ?? "";
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const isPhone = /^(\+?234|0)[789][01]\d{8}$/.test(value.replace(/\s/g, ""));
  if (!isEmail && !isPhone) {
    return NextResponse.json({ error: "Enter a valid email or Nigerian phone number" }, { status: 400 });
  }
  console.log("[subscribe]", { contact: value, source, at: new Date().toISOString() });
  return NextResponse.json({ ok: true });
}
