import { drops } from "@/lib/config";

/** Minutes until the next weekly drop (Monday 10:00 in Lagos, UTC+1). */
export function minutesUntilDrop(now = new Date()) {
  const next = new Date(now);
  next.setUTCHours(drops.hourWAT - 1, 0, 0, 0); // Lagos is UTC+1.
  let daysAhead = (drops.weekday - now.getUTCDay() + 7) % 7;
  if (daysAhead === 0 && next <= now) daysAhead = 7;
  next.setUTCDate(next.getUTCDate() + daysAhead);
  return Math.ceil((next.getTime() - now.getTime()) / 60_000);
}

/** 0d 16h 05m */
export function countdown(minutes: number) {
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor(minutes / 60) % 24;
  return `${days}d ${hours}h ${String(minutes % 60).padStart(2, "0")}m`;
}
