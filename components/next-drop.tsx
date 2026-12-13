"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { drops } from "@/lib/config";
import styles from "./next-drop.module.css";

function minutesUntilDrop() {
  const now = new Date();
  const next = new Date(now);
  next.setUTCHours(drops.hourWAT - 1, 0, 0, 0); // Lagos is UTC+1.
  let daysAhead = (drops.weekday - now.getUTCDay() + 7) % 7;
  if (daysAhead === 0 && next <= now) daysAhead = 7;
  next.setUTCDate(next.getUTCDate() + daysAhead);
  return Math.ceil((next.getTime() - now.getTime()) / 60_000);
}

function countdown(minutes: number) {
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor(minutes / 60) % 24;
  return `${days}d ${hours}h ${String(minutes % 60).padStart(2, "0")}m`;
}

export function NextDrop({ size, teaser }: { size: number; teaser: string }) {
  const [minutes, setMinutes] = useState<number | null>(null);
  const [contact, setContact] = useState("");
  const [state, setState] = useState<"ready" | "sending" | "done">("ready");
  const [error, setError] = useState("");
  const [invalidContact, setInvalidContact] = useState(false);
  const errorId = useId();

  useEffect(() => {
    const tick = () => setMinutes(minutesUntilDrop());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  async function notify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state !== "ready") return;
    setState("sending");
    setError("");
    setInvalidContact(false);
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ contact: contact.trim(), source: "drop" }),
      });
      if (response.ok) {
        setState("done");
        return;
      }
      if (response.status === 400) {
        setInvalidContact(true);
        setError("Use an email or a Nigerian WhatsApp number.");
      } else {
        setError("Couldn’t send your request. Try again.");
      }
    } catch {
      setError("Couldn’t send your request. Try again.");
    }
    setState("ready");
  }

  return (
    <aside className={styles.note} aria-label="Next drop">
      <div className={styles.top}>
        <p className={styles.label}>
          <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true">
            <path d="M9.3 2.1c.4 4.1.7 10.8 1.3 15.4M2.3 8.2c4.2 1.1 10.5 1.6 15.1 2.6M4.8 15.3C8.4 12 12.5 7.6 15 4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
          Next drop
        </p>
        <span className={styles.countdown} role="timer">
          {minutes === null ? "…" : `in ${countdown(minutes)}`}
        </span>
      </div>
      <p className={styles.teaser}>
        {size} new idea{size === 1 ? "" : "s"}
      </p>
      <p className={styles.including}>including {teaser}</p>
      {state === "done" ? (
        <p className={styles.confirmation} role="status">✓ Request received.</p>
      ) : (
        <form onSubmit={notify} className={styles.form}>
          <input
            type="text"
            name="contact"
            aria-label="Email or WhatsApp number"
            aria-invalid={invalidContact || undefined}
            aria-describedby={error ? errorId : undefined}
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Email or WhatsApp"
            required
            readOnly={state === "sending"}
            value={contact}
            onChange={(event) => {
              setContact(event.target.value);
              setError("");
              setInvalidContact(false);
            }}
          />
          <button type="submit" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : <>Tell me </>}
          </button>
        </form>
      )}
      {error && <p id={errorId} className={styles.error} role="alert">{error}</p>}
    </aside>
  );
}
