import { NextResponse } from "next/server";

// Prepare Me picks the stories twice a day and writes the practice question for each. This passes them on, so the
// browser only talks to our own site. Failed answers aren't kept, so the next visit tries again.
const SOURCE = `${process.env.PREPARE_ME_URL ?? "https://prepare-me-pink.vercel.app"}/api/sector-news?sector=`;
const SECTORS = new Set(["product-management", "fintech", "software-development", "ai-data-science", "digital-marketing", "human-resources", "business-entrepreneurship", "healthcare-management", "law-legal", "retail-logistics", "finance-accounting", "sales-business-development", "consulting", "core-engineering", "ux-design", "clean-tech", "telecommunications", "biotech-pharma", "automotive", "real-estate", "fashion-design", "architecture-planning", "hospitality-management", "education-social-work", "creative-arts"]);

export async function GET(req: Request) {
  const sector = new URL(req.url).searchParams.get("sector") ?? "";
  if (!SECTORS.has(sector)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  try {
    const res = await fetch(SOURCE + sector, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`status ${res.status}`);
    const { news } = (await res.json()) as { news?: { url?: unknown }[] };
    const safe = (news ?? []).filter((n) => typeof n.url === "string" && n.url.startsWith("https://"));
    if (!safe.length) throw new Error("no stories");
    return NextResponse.json({ news: safe });
  } catch (err) {
    console.error("sector-news error", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "No stories right now" }, { status: 502 });
  }
}
