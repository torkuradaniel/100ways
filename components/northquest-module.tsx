import { northquest } from "@/lib/config";
import { naira } from "@/lib/format";
import type { Idea } from "@/lib/types";
import styles from "@/app/(notebook)/ideas/[slug]/detail.module.css";

export function NorthquestModule({ idea, months = 3 }: { idea: Idea; months?: number }) {
  const earned = idea.baseCapital * northquest.planningRate * (months / 12);
  return (
    <aside className={`sticky-note ${styles.memo}`}>
      <h2>P.S. Not ready to start yet?</h2>
      <p>
        Keep your {naira(idea.baseCapital)} in Northquest. In {months} months it could grow by about{" "}
        <strong>{naira(earned)}</strong>.
      </p>
      <a href={`${northquest.appUrl}?utm_source=1000ways&utm_medium=idea&utm_campaign=${idea.slug}`}>
        Save it with Northquest
      </a>
      <small>{Math.round(northquest.planningRate * 100)}% a year, rates can change</small>
    </aside>
  );
}
