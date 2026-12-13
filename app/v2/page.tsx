import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import { ideas as catalogue } from "@/data/ideas";
import { drops, northquest, site } from "@/lib/config";
import { naira, nairaFull, range } from "@/lib/format";
import type { Category, Idea } from "@/lib/types";
import { Magazine } from "./magazine";
import { BackPage } from "./back-page";
import s from "./magazine.module.css";

export const metadata: Metadata = {
  title: "The magazine (v2)",
  description: site.description,
  robots: { index: false },
};

/** Each category prints in its own colour, like a magazine section. */
const themes: Record<Category, string> = {
  Food: "orange",
  Services: "cobalt",
  Retail: "pink",
  Agriculture: "acid",
  Fintech: "red",
  Digital: "ink",
  Logistics: "mint",
  Fashion: "pink",
};

const hours: Record<Idea["time"], string> = {
  "Part-time": "Side hustle",
  "Full-time": "Full-time",
  Either: "Side or main",
};

const where: Record<Idea["mode"], string> = {
  Online: "From your phone",
  Offline: "On the ground",
  Hybrid: "Online + on the ground",
};

const pad = (n: number, width = 3) => String(n).padStart(width, "0");
const date = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

type Page =
  | { kind: "cover" }
  | { kind: "contents" }
  | { kind: "feature"; idea: Idea }
  | { kind: "ad" }
  | { kind: "back" };

export default function MagazinePage() {
  // An issue is one weekly drop. Features run in catalogue order.
  const ideas = [...catalogue].sort((a, b) => a.no - b.no);
  const releases = [...new Set(catalogue.map((i) => i.released))].sort();
  const issueNo = releases.length;
  const issueDate = date(releases[releases.length - 1]);

  const pages: Page[] = [{ kind: "cover" }, { kind: "contents" }];
  ideas.forEach((idea, i) => {
    pages.push({ kind: "feature", idea });
    if (i === Math.min(2, ideas.length - 1)) pages.push({ kind: "ad" });
  });
  pages.push({ kind: "back" });

  const pageOf = (slug: string) => pages.findIndex((p) => p.kind === "feature" && p.idea.slug === slug) + 1;
  const capitals = ideas.map((i) => i.baseCapital);
  const cheapest = Math.min(...capitals);
  const tags = [...new Set(ideas.flatMap((i) => i.tags))];

  return (
    <Magazine count={pages.length}>
      {pages.map((page, index) => {
        const folio = index + 1;
        switch (page.kind) {
          case "cover":
            return (
              <section key="cover" id="cover" className={`${s.page} ${s.cover}`} data-theme="red" aria-label="Cover">
                <div className={s.coverStrip}>
                  <span>Issue {pad(issueNo, 2)}</span>
                  <span>{issueDate}</span>
                  <span>{ideas.length} of {site.goal.toLocaleString("en")} ideas</span>
                </div>
                <h1 className={s.masthead}>
                  1,000 Ways
                  <span className={s.mastheadTag}>to make money</span>
                </h1>
                <div className={s.coverBody}>
                  <div className={s.coverLead}>
                    <p className={s.label}>Cover story</p>
                    <p className={s.coverBig}>
                      Start with <span>{naira(cheapest)}</span>
                    </p>
                    <p className={s.coverDeck}>
                      {ideas.length} businesses you could start this year — what they cost, and what they could make.
                    </p>
                  </div>
                  <ul className={s.coverLines}>
                    {ideas.slice(0, 4).map((idea) => (
                      <li key={idea.slug}>
                        <a href={`#${idea.slug}`}>
                          <span className={s.label}>{idea.category} · p.{pageOf(idea.slug)}</span>
                          <strong>{idea.title}</strong>
                          <em>{idea.hook}</em>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className={s.sticker} aria-label={`New this week: ${ideas.length} ideas`}>
                  <span>New drop</span>
                  <b>{ideas.length}</b>
                  <span>ideas</span>
                </p>
                <div className={s.ticker} aria-hidden="true">
                  <div>
                    {[0, 1].map((copy) => (
                      <span key={copy}>{tags.map((t) => `#${t.replace(/\s+/g, "")}`).join("   ")}   </span>
                    ))}
                  </div>
                </div>
                <p className={s.swipe} aria-hidden="true">Swipe to open</p>
              </section>
            );

          case "contents":
            return (
              <section key="contents" id="contents" className={`${s.page} ${s.contents}`} data-theme="paper" aria-label="Contents">
                <div className={s.contentsSide}>
                  <p className={s.label}>Issue {pad(issueNo, 2)} · {issueDate}</p>
                  <h2 className={s.contentsTitle}>In this issue</h2>
                  <p className={s.editors}>
                    One thousand ways to make money, released a few at a time. Every idea shows what it costs to
                    start and what it could make in a year. The numbers are estimates: use them to plan, not as a
                    promise.
                  </p>
                  <dl className={s.issueStats}>
                    <div><dt>Ideas this issue</dt><dd>{ideas.length}</dd></div>
                    <div><dt>Cheapest start</dt><dd>{naira(cheapest)}</dd></div>
                    <div><dt>Categories</dt><dd>{new Set(ideas.map((i) => i.category)).size}</dd></div>
                    <div><dt>Still to come</dt><dd>{(site.goal - catalogue.length).toLocaleString("en")}</dd></div>
                  </dl>
                </div>
                <ol className={s.toc}>
                  {ideas.map((idea) => (
                    <li key={idea.slug} data-theme={themes[idea.category]}>
                      <a href={`#${idea.slug}`}>
                        <span className={s.tocPage}>{pad(pageOf(idea.slug), 2)}</span>
                        <span className={s.tocText}>
                          <span className={s.label}>{idea.category}</span>
                          <strong>{idea.title}</strong>
                          <em>{idea.hook}</em>
                        </span>
                        <span className={s.tocMoney}>
                          <small>Start</small>
                          {naira(idea.baseCapital)}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
                <Folio n={folio} />
              </section>
            );

          case "feature":
            return <Feature key={page.idea.slug} idea={page.idea} folio={folio} />;

          case "ad":
            return (
              <section key="ad" id="northquest" className={`${s.page} ${s.ad}`} data-theme="cobalt" aria-label="From Northquest">
                <p className={s.label}>From Northquest</p>
                <h2 className={s.adTitle}>Not ready to start? <span>Let it grow first.</span></h2>
                <p className={s.adDeck}>
                  Park your starting capital in {northquest.planningProduct} while you plan. It earns{" "}
                  {Math.round(northquest.planningRate * 100)}% a year in the meantime.
                </p>
                <a className={s.adCta} href={`${northquest.appUrl}?utm_source=1000ways&utm_medium=magazine&utm_campaign=issue-${issueNo}`}>
                  Open Northquest
                </a>
                <p className={s.adSmall}>{Math.round(northquest.planningRate * 100)}% a year. Rates can change.</p>
                <p className={s.adRate} aria-hidden="true">{Math.round(northquest.planningRate * 100)}%</p>
                <Folio n={folio} />
              </section>
            );

          case "back":
            return (
              <section key="back" id="next-issue" className={`${s.page} ${s.back}`} data-theme="ink" aria-label="Next issue">
                <BackPage size={drops.size} teaser={drops.teaser} />
                <footer className={s.colophon}>
                  <p>{site.name} · Issue {pad(issueNo, 2)} · Brought to you by <a href={northquest.appUrl}>Northquest</a></p>
                  <p>Money figures are estimates. Results depend on you, your location and the market. Not financial advice.</p>
                </footer>
              </section>
            );
        }
      })}
    </Magazine>
  );
}

function Feature({ idea, folio }: { idea: Idea; folio: number }) {
  const year1 = idea.tiers[0].twelveMonths;
  const max = Math.max(...idea.tiers.map((t) => t.twelveMonths.high));
  return (
    <article id={idea.slug} className={`${s.page} ${s.feature}`} data-theme={themes[idea.category]} aria-labelledby={`h-${idea.slug}`}>
      <header className={s.hero}>
        <div className={s.kicker}>
          <span>No. {pad(idea.no)}</span>
          <span>{idea.category}</span>
          <span>{hours[idea.time]}</span>
        </div>
        <div>
          <h2 className={s.headline} id={`h-${idea.slug}`}>{idea.title}</h2>
          <p className={s.deck}>{idea.hook}</p>
        </div>
        <dl className={s.heroNumbers}>
          <div>
            <dt>Start with</dt>
            <dd>{naira(idea.baseCapital)}</dd>
          </div>
          <div>
            <dt>Could make in year one</dt>
            <dd>{range(year1)}</dd>
          </div>
        </dl>
        <Folio n={folio} />
      </header>

      <div className={s.story}>
        <p className={s.pitch}>{idea.summary}</p>

        <aside className={s.madeFor}>
          <p className={s.label}>Made for</p>
          <p>{idea.whoItSuits}</p>
        </aside>

        <dl className={s.facts}>
          <div><dt>Hours</dt><dd>{hours[idea.time]}</dd></div>
          <div><dt>Where</dt><dd>{where[idea.mode]}</dd></div>
          <div><dt>Best in</dt><dd>{idea.bestLocations.join(", ")}</dd></div>
          <div><dt>Skills</dt><dd>{idea.skills.join(", ")}</dd></div>
        </dl>

        <section className={s.receipt} aria-labelledby={`r-${idea.slug}`}>
          <h3 id={`r-${idea.slug}`}>The receipt</h3>
          <ul>
            {idea.breakdown.map((line) => (
              <li key={line.item}><span>{line.item}</span><span>{nairaFull(line.amount)}</span></li>
            ))}
          </ul>
          <p className={s.receiptTotal}><span>Total to start</span><span>{nairaFull(idea.baseCapital)}</span></p>
        </section>

        <section className={s.chart} aria-labelledby={`c-${idea.slug}`}>
          <h3 id={`c-${idea.slug}`}>Year one, three ways</h3>
          <p className={s.chartDeck}>Put in more, and here is what it could do in twelve months.</p>
          <ol>
            {idea.tiers.map((tier) => {
              const left = (tier.twelveMonths.low / max) * 100;
              const width = ((tier.twelveMonths.high - tier.twelveMonths.low) / max) * 100;
              return (
                <li key={tier.multiple}>
                  <p className={s.chartRow}>
                    <span>Put in <b>{naira(tier.capital)}</b></span>
                    <span>{range(tier.twelveMonths)}</span>
                  </p>
                  <span className={s.track} aria-hidden="true">
                    <span style={{ left: `${left}%`, width: `${width}%` }} />
                  </span>
                  <p className={s.unlocks}>{tier.unlocks}</p>
                </li>
              );
            })}
          </ol>
        </section>

        <section className={s.realTalk} aria-labelledby={`t-${idea.slug}`}>
          <h3 id={`t-${idea.slug}`}>Real talk</h3>
          <ol>
            {idea.risks.map((risk) => <li key={risk}>{risk}</li>)}
          </ol>
        </section>

        <p className={s.finePrint}>
          These numbers assume: {idea.assumptions.join("; ")}. Estimates, not promises. Figures checked {date(idea.reviewed)}.
        </p>

        <a className={s.cta} href={`/ideas/${idea.slug}`}>
          Get the full breakdown
          <small>and a ready-made question for your AI</small>
        </a>
      </div>
    </article>
  );
}

function Folio({ n }: { n: number }) {
  return <p className={s.folio} aria-hidden="true">{pad(n, 2)}</p>;
}
