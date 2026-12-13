/** ₦350k, ₦1.2M, ₦12M — compact naira for cards and headlines. */
export function naira(n: number): string {
  if (n >= 1_000_000_000) return `₦${trim(n / 1_000_000_000)}B`;
  if (n >= 1_000_000) return `₦${trim(n / 1_000_000)}M`;
  if (n >= 1_000) return `₦${trim(n / 1_000)}k`;
  return `₦${n}`;
}

/** ₦350,000 — full naira for breakdowns. */
export function nairaFull(n: number): string {
  return "₦" + Math.round(n).toLocaleString("en-NG");
}

export function range(r: { low: number; high: number }): string {
  return `${naira(r.low)}–${naira(r.high)}`;
}

export function serial(no: number): string {
  return String(no).padStart(4, "0");
}

function trim(x: number): string {
  return x >= 100 ? x.toFixed(0) : x.toFixed(1).replace(/\.0$/, "");
}
