"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Category, Idea } from "@/lib/types";
import { naira, range } from "@/lib/format";
import { Underline } from "@/components/pen";
import styles from "./idea-list.module.css";

const pageSize = 3;
const budgets = [50_000, 500_000, 5_000_000];

export function IdeaList({ ideas, categories }: { ideas: Idea[]; categories: Category[] }) {
  const [category, setCategory] = useState("");
  const [budget, setBudget] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const list = useRef<HTMLOListElement>(null);

  const search = query.trim().toLowerCase();
  const filtered = ideas.filter((idea) =>
    (!category || idea.category === category) &&
    (!budget || idea.baseCapital < Number(budget)) &&
    (!search || [idea.title, idea.hook, idea.category, ...idea.tags].join(" ").toLowerCase().includes(search))
  );
  const pageCount = Math.ceil(filtered.length / pageSize);
  const start = (page - 1) * pageSize;
  const entries = filtered.slice(start, start + pageSize);
  const hasFilters = Boolean(category || budget || query);

  function clearFilters() {
    setCategory("");
    setBudget("");
    setQuery("");
    setPage(1);
  }

  function turnPage(next: number) {
    setPage(next);
    if (list.current && list.current.getBoundingClientRect().top < 0) {
      list.current.focus({ preventScroll: true });
      list.current.scrollIntoView({ block: "start" });
    }
  }

  return (
    <section className={styles.index} id="ideas" aria-labelledby="index-title">
      <header className={styles.header}>
        <h2 className={styles.title} id="index-title">
          Idea index
          <span className={styles.underline} aria-hidden="true"><Underline /></span>
        </h2>
        <span className={styles.count} role="status">
          ({filtered.length} {filtered.length === 1 ? "idea" : "ideas"})
        </span>
      </header>

      <div className={styles.filters}>
        <label className={styles.search}>
          <span>Find</span>
          <input type="search" aria-label="Find ideas" placeholder="catering, POS, poultry…" value={query} onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }} />
        </label>
        <div className={styles.filterRow}>
          <span className={styles.filterPhrase}>In <label className={styles.select}>
            <span className="sr-only">Category</span>
            <select value={category} onChange={(event) => {
              setCategory(event.target.value);
              setPage(1);
            }}>
              <option value="">all categories</option>
              {categories.map((name) => <option value={name} key={name}>{name}</option>)}
            </select>
          </label></span>
          <span className={styles.filterPhrase}>with <label className={styles.select}>
            <span className="sr-only">Budget</span>
            <select value={budget} onChange={(event) => {
              setBudget(event.target.value);
              setPage(1);
            }}>
              <option value="">any budget</option>
              {budgets.map((limit) => <option value={limit} key={limit}>under {naira(limit)}</option>)}
            </select>
          </label></span>
          {hasFilters && <button type="button" className={styles.clear} onClick={clearFilters}>Clear filters</button>}
        </div>
      </div>

      <ol ref={list} className={styles.entries} start={start + 1} tabIndex={-1} aria-label={`Ideas, page ${page}`}>
        {entries.map((idea) => (
          <li key={idea.slug} className={styles.entry}>
            <Link className={styles.entryLink} href={`/ideas/${idea.slug}`} aria-labelledby={`idea-${idea.no}`}>
              <span className={styles.number}>{idea.no}.</span>
              <div>
                <h3 className={styles.entryTitle} id={`idea-${idea.no}`}>{idea.title}</h3>
                <p className={styles.hook}>
                  <span className={styles.category}>{idea.category}</span> — {idea.hook}
                </p>
                <p className={styles.money}>
                  <span>Start with <span className={styles.capital}>{naira(idea.baseCapital)}</span></span>
                  <span className={styles.year}><span aria-hidden="true">↳ </span>year 1 <span className={styles.amount}>{range(idea.tiers[0].twelveMonths)}</span></span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
      {entries.length === 0 && <p className={styles.empty}>No ideas match these filters.</p>}

      {pageCount > 0 && (
        <nav className={styles.pagination} aria-label="Idea index pages">
          <button type="button" disabled={page <= 1} onClick={() => turnPage(page - 1)}>
            <span aria-hidden="true">←</span> Previous
          </button>
          <span className={styles.pageNumber} aria-live="polite">Page {page} of {pageCount}</span>
          <button type="button" disabled={page >= pageCount} onClick={() => turnPage(page + 1)}>
            Next <span aria-hidden="true">→</span>
          </button>
        </nav>
      )}
    </section>
  );
}
