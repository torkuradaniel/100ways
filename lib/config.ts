/** The paper bound into the notebook. */
export type Paper = "ruled" | "plain";

/**
 * Which paper the site is printed on.
 * "ruled" — feint rules every `--line` plus a red margin, like a school pad.
 * "plain" — bare paper: no rules, no margin. Writing keeps the same rhythm.
 */
export const paper: Paper = "plain";

export const site = {
  name: "1,000 Ways to Make Money",
  shortName: "1,000 Ways",
  description: "1,000 ways to make money. What you need to start, and what you could make.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  goal: 1000,
};

/** Weekly drop schedule (Africa/Lagos, UTC+1, no DST). */
export const drops = {
  weekday: 1, // 0 = Sunday, 1 = Monday
  hourWAT: 10,
  /** How many ideas land in each weekly drop */
  size: 6,
  /** One idea from the upcoming drop, named under the countdown */
  teaser: "Okrika (thrift) clothes store",
};

export const northquest = {
  appUrl: process.env.NEXT_PUBLIC_NORTHQUEST_APP_URL ?? "https://northquestfinance.com",
  // TODO(compliance): confirm product + rate before launch.
  planningProduct: "Q-Flex",
  planningRate: 0.15, // p.a., flexible, free withdrawals
  growthProduct: "Autosave",
};

export const nigerianStates = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT (Abuja)", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
  "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto",
  "Taraba", "Yobe", "Zamfara",
];
