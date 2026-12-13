import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getIdea, getIdeas, getRelated } from "@/lib/ideas";
import { naira, nairaFull } from "@/lib/format";
import { CapitalExplorer } from "@/components/capital-explorer";
import { AskAI } from "@/components/ask-ai";
import { NorthquestModule } from "@/components/northquest-module";
import { PageFooter } from "@/components/page-footer";
import { Circled } from "@/components/pen";
import styles from "./detail.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getIdeas().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idea = getIdea((await params).slug);
  if (!idea) return {};
  const title = `${idea.title} — start with ${naira(idea.baseCapital)}`;
  return { title, description: idea.hook, openGraph: { title, description: idea.hook } };
}

export default async function IdeaPage({ params }: Props) {
  const idea = getIdea((await params).slug);
  if (!idea) notFound();

  return (
    <main>
      <article className={`page detail-page ${styles.sheet}`}>
        <header>
          <div className={styles.pageHead}>
            <Link href="/#ideas">← Idea index</Link>
            <span>{idea.category} / No. {String(idea.no).padStart(3, "0")}</span>
          </div>
          <h1>{idea.title}</h1>
          <p className={styles.hook}>{idea.hook}</p>
        </header>

        <p>{idea.summary}</p>
        <p className={styles.annotation}><strong>Good for </strong>{idea.whoItSuits}</p>

        <section>
          <h2>What you need</h2>
          <dl className={styles.costs}>
            {idea.breakdown.map((entry) => (
              <div key={entry.item}>
                <dt>{entry.item}</dt>
                <dd>{nairaFull(entry.amount)}</dd>
              </div>
            ))}
            <div className={styles.total}>
              <dt>Starting capital</dt>
              <dd><Circled>{nairaFull(idea.baseCapital)}</Circled></dd>
            </div>
          </dl>
        </section>

        <CapitalExplorer idea={idea} />

        <NorthquestModule idea={idea} />

        <section>
          <h2>Watch out</h2>
          <ul className={styles.risks}>
            {idea.risks.map((risk) => <li key={risk}>{risk}</li>)}
          </ul>
        </section>

        <AskAI idea={idea} />

        <section>
          <h2>More ideas</h2>
          <ul className={styles.related}>
            {getRelated(idea, 3).map((related) => (
              <li key={related.slug}>
                <Link href={`/ideas/${related.slug}`}>
                  <span>{String(related.no).padStart(3, "0")}</span>
                  {related.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <PageFooter />
      </article>
    </main>
  );
}
