"use client";

import { useMemo, useState } from "react";
import type { Idea } from "@/lib/types";
import { nigerianStates } from "@/lib/config";
import { naira } from "@/lib/format";
import { assistants, buildPlanPrompt } from "@/lib/prompt";
import { Circled } from "@/components/pen";
import styles from "@/app/ideas/[slug]/detail.module.css";

const extraSkills = ["selling", "social media", "cooking", "design", "driving", "teaching", "tech"];

export function AskAI({ idea }: { idea: Idea }) {
  const amounts = [0.5, 1, 2, 5].map((m) => Math.round(idea.baseCapital * m));
  const [capital, setCapital] = useState(idea.baseCapital);
  const [state, setState] = useState("Lagos");
  const [skills, setSkills] = useState<string[]>([idea.skills[0].toLowerCase()]);
  const [time, setTime] = useState<"Part-time" | "Full-time">("Part-time");
  const [copiedPrompt, setCopiedPrompt] = useState("");
  const [manualCopy, setManualCopy] = useState(false);

  const skillWords = Array.from(new Set([...idea.skills.map((s) => s.toLowerCase()), ...extraSkills]));
  const prompt = useMemo(
    () => buildPlanPrompt(idea, { slug: idea.slug, capital, state, skills, time }),
    [idea, capital, state, skills, time],
  );
  const toggle = (s: string) => setSkills((xs) => (xs.includes(s) ? xs.filter((x) => x !== s) : [...xs, s]));

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedPrompt(prompt);
      setManualCopy(false);
    } catch {
      setManualCopy(true);
    }
  }

  return (
    <section id="plan">
      <h2>Get a plan</h2>
      <p>Fill in the blanks, then ask your AI.</p>

      <div className={styles.worksheet}>
        <p>
          I have{" "}
          <select aria-label="Starting capital" value={capital} onChange={(e) => setCapital(Number(e.target.value))}>
            {amounts.map((amount) => <option key={amount} value={amount}>{naira(amount)}</option>)}
          </select>{" "}
          and I live in{" "}
          <select aria-label="State" value={state} onChange={(e) => setState(e.target.value)}>
            {nigerianStates.map((place) => <option key={place}>{place}</option>)}
          </select>.
        </p>
        <p>
          I can work{" "}
          <select aria-label="Work schedule" value={time} onChange={(e) => setTime(e.target.value as typeof time)}>
            <option value="Part-time">part-time</option>
            <option value="Full-time">full-time</option>
          </select>.
        </p>
        <fieldset className={styles.skills}>
          <legend>I’m good at</legend>
          {skillWords.map((skill) => (
            <button key={skill} type="button" aria-pressed={skills.includes(skill)} onClick={() => toggle(skill)}>
              <Circled show={skills.includes(skill)}>{skill}</Circled>
            </button>
          ))}
        </fieldset>
      </div>

      <div className={styles.assistants} aria-label="Ask your AI">
        {assistants.map((assistant) => (
          <a key={assistant.id} href={assistant.url(prompt)} target="_blank" rel="noopener noreferrer">
            {assistant.name} <span aria-hidden>↗</span>
          </a>
        ))}
      </div>
      <button type="button" onClick={copyPrompt} className={styles.copy} aria-live="polite">
        {copiedPrompt === prompt ? "Copied ✓" : "Copy the question"}
      </button>
      {manualCopy && <textarea aria-label="Question to copy" readOnly value={prompt} onFocus={(e) => e.target.select()} className={styles.copyField} />}
    </section>
  );
}
