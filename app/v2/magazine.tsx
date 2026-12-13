"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { StyleSwitch } from "@/components/style-switch";
import s from "./magazine.module.css";

/**
 * The flip-through. Pages sit side by side and snap one at a time; swipe,
 * use the arrow keys, or the buttons. Each page scrolls on its own if it runs
 * longer than the screen.
 */
export function Magazine({ count, children }: { count: number; children: React.ReactNode }) {
  const pages = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const go = useCallback((target: number) => {
    const el = pages.current;
    if (!el) return;
    const next = Math.max(0, Math.min(count - 1, target));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: still ? "auto" : "smooth" });
  }, [count]);

  useEffect(() => {
    const el = pages.current;
    if (!el) return;
    const current = () => Math.round(el.scrollLeft / el.clientWidth);
    const onScroll = () => setIndex(current());
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable]")) return;
      if (event.key === "ArrowRight") { event.preventDefault(); go(current() + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(current() - 1); }
    };
    // Open on the page named in the link (#contents, #pos-agent-business…).
    const open = () => {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      const at = target ? Array.from(el.children).indexOf(target) : -1;
      if (at >= 0) el.scrollTo({ left: at * el.clientWidth, behavior: "auto" });
    };
    open();
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [go]);

  return (
    <main className={s.mag}>
      <div ref={pages} className={s.pages}>
        {children}
      </div>
      <div className={s.dock}>
      <StyleSwitch current="serious" className={s.styleSwitch} />
      <nav className={s.controls} aria-label="Turn pages">
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous page">
          <Chevron flip />
        </button>
        <span aria-live="polite">
          <b>{String(index + 1).padStart(2, "0")}</b> / {String(count).padStart(2, "0")}
        </span>
        <button type="button" onClick={() => go(index + 1)} disabled={index === count - 1} aria-label="Next page">
          <Chevron />
        </button>
        <span className={s.progress} aria-hidden="true">
          <span style={{ width: `${((index + 1) / count) * 100}%` }} />
        </span>
      </nav>
      </div>
    </main>
  );
}

function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M8 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
    </svg>
  );
}
