export type Range = { low: number; high: number };

export type CapitalTier = {
  /** Multiple of base capital, e.g. 1, 2, 5 */
  multiple: number;
  capital: number;
  sixMonths: Range;
  twelveMonths: Range;
  /** What the extra money buys at this tier */
  unlocks: string;
};

export type Category =
  | "Food"
  | "Services"
  | "Retail"
  | "Agriculture"
  | "Digital"
  | "Fintech"
  | "Logistics"
  | "Fashion";

export type Idea = {
  /** Serial number shown on the card, 1–1000 */
  no: number;
  slug: string;
  title: string;
  hook: string;
  category: Category;
  tags: string[];
  summary: string;
  whoItSuits: string;
  skills: string[];
  time: "Part-time" | "Full-time" | "Either";
  mode: "Online" | "Offline" | "Hybrid";
  bestLocations: string[];
  baseCapital: number;
  breakdown: { item: string; amount: number }[];
  tiers: CapitalTier[];
  assumptions: string[];
  risks: string[];
  /** ISO date the figures were last checked */
  reviewed: string;
  /** ISO date the idea was released in a drop */
  released: string;
};

export type PlanInput = {
  slug: string;
  capital: number;
  state: string;
  city?: string;
  skills: string[];
  time: "Part-time" | "Full-time";
  notes?: string;
};
