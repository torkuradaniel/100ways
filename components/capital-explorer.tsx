"use client";

import { useState } from "react";
import type { Idea } from "@/lib/types";
import { naira, range } from "@/lib/format";
import { Circled } from "@/components/pen";
import styles from "@/app/(notebook)/ideas/[slug]/detail.module.css";

export function CapitalExplorer({ idea }: { idea: Idea }) {
  const [tierIndex, setTierIndex] = useState(0);
  const tier = idea.tiers[tierIndex];

  return (
    <section>
      <h2>What you could make</h2>
      <fieldset className={styles.capital}>
        <legend>Starting with</legend>
        {idea.tiers.map((option, index) => (
          <button key={option.multiple} type="button" aria-pressed={index === tierIndex} onClick={() => setTierIndex(index)}>
            <Circled show={index === tierIndex}>{naira(option.capital)}</Circled>
          </button>
        ))}
      </fieldset>
      <div aria-live="polite" aria-atomic="true">
        <dl className={styles.earnings}>
          <div><dt>After 6 months</dt><dd>{range(tier.sixMonths)}</dd></div>
          <div><dt>After 1 year</dt><dd><span className="hl">{range(tier.twelveMonths)}</span></dd></div>
        </dl>
        <p>{tier.unlocks}</p>
      </div>
      <p className={styles.annotation}><strong>Assumptions</strong>{idea.assumptions.join(" · ")}</p>
      <p className={styles.estimateNote}>These figures are estimates.</p>
    </section>
  );
}
