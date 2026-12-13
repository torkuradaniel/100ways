"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { countdown, minutesUntilDrop } from "@/lib/drops";
import s from "./magazine.module.css";

/** Back page: when the next issue lands, and a way to be told. */
export function BackPage({ size, teaser }: { size: number; teaser: string }) {
  const [minutes, setMinutes] = useState<number | null>(null);
  const [contact, setContact] = useState("");
  const [state, setState] = useState<"ready" | "sending" | "done">("ready");
  const [error, setError] = useState("");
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
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ contact: contact.trim(), source: "drop" }),
      });
      if (response.ok) return setState("done");
      setError(response.status === 400 ? "Use an email or a Nigerian WhatsApp number." : "Couldn’t send that. Try again.");
    } catch {
      setError("Couldn’t send that. Try again.");
    }
    setState("ready");
  }

  return (
    <div className={s.backBody}>
      <p className={s.label}>Next issue</p>
      <p className={s.backCount} role="timer">{minutes === null ? "—" : countdown(minutes)}</p>
      <p className={s.backDeck}>
        {size} new {size === 1 ? "idea" : "ideas"}, including <em>{teaser}</em>.
      </p>
      {state === "done" ? (
        <p className={s.backDone} role="status">You’re on the list.</p>
      ) : (
        <form className={s.backForm} onSubmit={notify}>
          <input
            type="text"
            name="contact"
            aria-label="Email or WhatsApp number"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Email or WhatsApp"
            required
            readOnly={state === "sending"}
            value={contact}
            onChange={(event) => { setContact(event.target.value); setError(""); }}
          />
          <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Tell me"}</button>
        </form>
      )}
      {error && <p id={errorId} className={s.backError} role="alert">{error}</p>}
    </div>
  );
}
