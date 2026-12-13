// Hand-drawn marks: wobbly underline, a circle around words, an arrow.
// SVG, stretched to fit, so they feel drawn rather than typeset.

export function Underline({ color = "currentColor", double = false }: { color?: string; double?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full">
      <path d="M2 7 C 40 3, 80 10, 120 6 S 180 4, 198 7" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      {double && (
        <path d="M6 11 C 50 8, 110 12, 194 9" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
}

export function Circled({ children, color = "var(--color-redpen)", show = true }: { children: React.ReactNode; color?: string; show?: boolean }) {
  return (
    <span className="relative inline-block px-2">
      {children}
      {show && (
        <svg aria-hidden viewBox="0 0 100 40" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-1 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+8px)]">
          <path
            d="M54 4 C 82 3, 98 12, 96 22 C 94 33, 70 38, 46 37 C 20 36, 3 30, 4 20 C 5 9, 26 3, 58 6"
            stroke={color}
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}
    </span>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 16" className={`inline-block h-4 w-10 ${className}`}>
      <path d="M2 9 C 14 7, 28 10, 44 8 M36 3 L45 8 L37 13" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
