import type { Idea, PlanInput } from "@/lib/types";
import { naira, nairaFull, range } from "@/lib/format";
import { northquest, site } from "@/lib/config";

// The preset prompt. Users never write prompts — we fill this with the idea + their inputs
// and hand it to their AI of choice. Iterate on this file; it is the product.
// Keep it compact: it travels in a URL (~2,000 chars is the safe ceiling).

export function buildPlanPrompt(idea: Idea, input: PlanInput): string {
  const where = [input.city, input.state].filter(Boolean).join(", ") || "Nigeria";
  const base = idea.tiers[0];
  return [
    `Act as a practical small-business coach who knows Nigerian markets well.`,
    `Give me a step-by-step plan to start "${idea.title}" in ${where}.`,
    ``,
    `About me: I have ${nairaFull(input.capital)} to start, I can work ${input.time.toLowerCase()}, and my skills are: ${input.skills.join(", ") || "not specified"}.${input.notes ? ` ${input.notes}` : ""}`,
    ``,
    `About the idea: ${idea.summary} Typical start-up cost is ${naira(idea.baseCapital)} (${idea.breakdown.map((b) => `${b.item} ${naira(b.amount)}`).join("; ")}). Projected earnings at that level: ${range(base.sixMonths)} in 6 months, ${range(base.twelveMonths)} in 12 months, assuming ${idea.assumptions.join("; ")}. Risks: ${idea.risks.join("; ")}.`,
    ``,
    `Include: 1) how to split my budget, 2) week-by-week first 30 days, 3) months 2–6, 4) months 7–12, 5) where to buy and where to sell in ${where}, 6) milestones to track, 7) how to protect my money (keep unspent capital in a flexible savings account like Northquest ${northquest.planningProduct}, and auto-save a share of monthly profit with Northquest ${northquest.growthProduct}).`,
    `Use naira, be specific, and be honest — these are projections, not guarantees.`,
    ``,
    `(Idea from ${site.shortName}: ${site.url}/ideas/${idea.slug})`,
  ].join("\n");
}

export const assistants = [
  { id: "chatgpt", name: "ChatGPT", url: (p: string) => `https://chatgpt.com/?q=${encodeURIComponent(p)}` },
  { id: "claude", name: "Claude", url: (p: string) => `https://claude.ai/new?q=${encodeURIComponent(p)}` },
  { id: "perplexity", name: "Perplexity", url: (p: string) => `https://www.perplexity.ai/search?q=${encodeURIComponent(p)}` },
] as const;
