import Link from "next/link";

/**
 * Two ways to read the same 1,000 ideas. Playful is the handwritten notebook
 * at /, the default; Serious is the magazine at /v2.
 */
export function StyleSwitch({ current, className = "switch" }: { current: "playful" | "serious"; className?: string }) {
  return (
    <nav className={className} aria-label="Style">
      <span>Style</span>
      <Link href="/" aria-current={current === "playful" ? "page" : undefined}>Playful</Link>
      <Link href="/v2" aria-current={current === "serious" ? "page" : undefined}>Serious</Link>
    </nav>
  );
}
