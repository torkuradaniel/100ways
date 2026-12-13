import Link from "next/link";
import { northquest, site } from "@/lib/config";

export function NotebookHeader() {
  return (
    <header className="desk-header">
      <Link href="/" className="notebook-brand" aria-label={site.shortName + " home"}>
        <svg aria-hidden="true" viewBox="0 0 34 30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 5.2c4.9-1.6 9.6-1 14.2 1.7 4.6-2.4 9.6-3.7 14.8-3l.3 19c-4.9-.4-10 1.1-14.7 3.6-4.4-2.3-9.3-3.4-14.5-2.4z" />
          <path d="m16.7 7 .4 19m-11.2-17c2.1-.1 4.6.5 7 1.5m-7 2.1c2.1 0 4.4.4 6.2 1.1m8.5-4.3c2.3-1 4.1-1.5 7.4-1.6m-7.3 5.4c1.7-.8 3.7-1.4 6.2-1.6" />
        </svg>
        <span>{site.shortName}</span>
      </Link>
      <nav className="desk-nav" aria-label="Notebook navigation">
        <Link href="/#ideas">Idea index</Link>
        <a href={northquest.appUrl}>Northquest  </a>
      </nav>
    </header>
  );
}
