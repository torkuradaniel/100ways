"use client";

import { useEffect, useState } from "react";
import type { Paper } from "@/lib/config";

export const PAPER_KEY = "thousand-ways:paper";
const isPaper = (v: unknown): v is Paper => v === "ruled" || v === "plain";

/**
 * Runs before first paint (in the root layout) so a returning visitor never
 * sees the other paper flash. Sets data-paper on <html>; globals.css reads it.
 */
export const paperScript = `try{var p=localStorage.getItem(${JSON.stringify(PAPER_KEY)});if(p==="ruled"||p==="plain")document.documentElement.dataset.paper=p}catch(e){}`;

export function PaperSwitch({ initial }: { initial: Paper }) {
  const [paper, setPaper] = useState<Paper>(initial);

  useEffect(() => {
    const current = document.documentElement.dataset.paper;
    if (isPaper(current)) setPaper(current);
  }, []);

  function choose(next: Paper) {
    setPaper(next);
    document.documentElement.dataset.paper = next;
    try { localStorage.setItem(PAPER_KEY, next); } catch {}
  }

  return (
    <div className="switch" role="group" aria-label="Paper">
      <span>Paper</span>
      {(["ruled", "plain"] as const).map((option) => (
        <button key={option} type="button" aria-pressed={paper === option} onClick={() => choose(option)}>
          <svg viewBox="0 0 14 18" width="12" height="15" aria-hidden="true">
            <rect x=".75" y=".75" width="12.5" height="16.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
            {option === "ruled" && <path d="M3 6h8M3 9h8M3 12h8" stroke="currentColor" strokeWidth="1.2" />}
          </svg>
          {option === "ruled" ? "Ruled" : "Plain"}
        </button>
      ))}
    </div>
  );
}
