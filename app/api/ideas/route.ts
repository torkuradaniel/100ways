import { NextResponse } from "next/server";
import { getIdeas } from "@/lib/ideas";
import { site } from "@/lib/config";

// GET /api/ideas?category=Food&maxCapital=500000&q=catering
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const maxCapital = Number(searchParams.get("maxCapital") ?? Infinity);
  const q = searchParams.get("q")?.toLowerCase();

  const items = getIdeas().filter(
    (i) =>
      (!category || i.category === category) &&
      i.baseCapital <= maxCapital &&
      (!q || `${i.title} ${i.hook} ${i.tags.join(" ")}`.toLowerCase().includes(q)),
  );

  return NextResponse.json({ total: getIdeas().length, goal: site.goal, items });
}
