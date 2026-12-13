import { ideas } from "@/data/ideas";
import type { Category, Idea } from "@/lib/types";

// Data access layer. Swap the internals for a DB/CMS later — callers stay the same.

export function getIdeas(): Idea[] {
  return [...ideas].sort((a, b) => b.no - a.no);
}

export function getIdea(slug: string): Idea | undefined {
  return ideas.find((i) => i.slug === slug);
}

export function getCategories(): Category[] {
  return Array.from(new Set(ideas.map((i) => i.category)));
}

export function getRelated(idea: Idea, n = 3): Idea[] {
  return ideas
    .filter((i) => i.slug !== idea.slug)
    .sort((a, b) => Number(b.category === idea.category) - Number(a.category === idea.category))
    .slice(0, n);
}

export function getLatestDrop(): Idea[] {
  const latest = ideas.reduce((m, i) => (i.released > m ? i.released : m), "");
  return ideas.filter((i) => i.released === latest);
}

export const capitalBands = [
  { id: "u50", label: "Under ₦50k", min: 0, max: 50_000 },
  { id: "50-500", label: "₦50k–₦500k", min: 50_000, max: 500_000 },
  { id: "500-5m", label: "₦500k–₦5M", min: 500_000, max: 5_000_000 },
  { id: "5m+", label: "₦5M+", min: 5_000_000, max: Infinity },
] as const;
