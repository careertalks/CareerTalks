import { NextResponse } from "next/server";
import { sectors } from "@/lib/sectors";

// Saves a place on a career's waitlist. Prepare Me keeps the list (with the career tagged), so the browser only talks
// to our own site and CareerTalks stores nothing.
// PREPARE_ME_URL is only for trying it on this computer; the live site uses Prepare Me's own address.
const TARGET = `${process.env.PREPARE_ME_URL ?? "https://prepare-me-pink.vercel.app"}/api/sector-waitlist`;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { contact?: unknown; sector?: unknown } | null;
  const sector = typeof body?.sector === "string" ? body.sector : "";
  const contact = typeof body?.contact === "string" ? body.contact.slice(0, 120) : "";
  if (!contact || !sectors[sector as keyof typeof sectors]?.waitlist) return NextResponse.json({ error: "bad" }, { status: 400 });
  try {
    const res = await fetch(TARGET, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ contact, sector }),
      signal: AbortSignal.timeout(10000),
    });
    if (res.status === 400) return NextResponse.json({ error: "bad-contact" }, { status: 400 });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("sector-waitlist error", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "not saved" }, { status: 502 });
  }
}
