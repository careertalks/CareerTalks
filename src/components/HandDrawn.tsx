/**
 * Hand-drawn marks: a pen loop, underline, arrow, tick box and squiggle.
 * They are drawn as if by a careers teacher marking up your answer sheet,
 * so use them to point at what matters, never as decoration.
 * All use currentColor; set the colour with a text-* class.
 */

type MarkProps = { className?: string; draw?: boolean };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

/** A loose pen loop. Place it absolutely over the word it circles. */
export function HandCircle({ className = "", draw = false }: MarkProps) {
  return (
    <svg
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
      aria-hidden
      className={`pointer-events-none ${draw ? "hand-draw" : ""} ${className}`}
    >
      <path
        {...stroke}
        strokeWidth={2.5}
        pathLength={1}
        d="M262 14C214 3 120 2 62 10 22 16 4 33 8 54c5 26 58 40 140 40 78 0 136-12 144-38 7-23-30-40-92-46-38-4-70-2-96 3"
      />
    </svg>
  );
}

/** A slightly uneven underline. */
export function HandUnderline({ className = "", draw = false }: MarkProps) {
  return (
    <svg
      viewBox="0 0 300 16"
      preserveAspectRatio="none"
      aria-hidden
      className={`pointer-events-none ${draw ? "hand-draw" : ""} ${className}`}
    >
      <path {...stroke} strokeWidth={3} pathLength={1} d="M3 11C60 5 140 3 200 6c36 2 66 4 94 1" />
      <path {...stroke} strokeWidth={2} pathLength={1} d="M40 14c60-4 130-5 200-2" opacity={0.6} />
    </svg>
  );
}

/** A curved arrow pointing down and to the right. Rotate or flip with classes. */
export function HandArrow({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden className={`pointer-events-none ${className}`}>
      <path {...stroke} strokeWidth={2.5} d="M8 10c4 30 22 50 56 56" />
      <path {...stroke} strokeWidth={2.5} d="M50 56l15 10-13 9" />
    </svg>
  );
}

/** An empty or ticked hand-drawn box. */
export function HandCheck({ checked, className = "" }: { checked: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={`shrink-0 ${className}`}>
      <path {...stroke} strokeWidth={2} d="M5 6c7-1 15-1 22 0 1 7 1 14 0 21-7 1-15 1-22 0-1-7-1-14 0-21z" />
      {checked && <path {...stroke} strokeWidth={3} className="text-marigold" stroke="currentColor" d="M8 16l6 6L28 4" />}
    </svg>
  );
}

/** A short squiggle, for separating sections. */
export function HandSquiggle({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 120 14" aria-hidden className={`pointer-events-none ${className}`}>
      <path {...stroke} strokeWidth={2.5} d="M3 8c8-8 14 8 22 0s14 8 22 0 14 8 22 0 14 8 22 0 14 8 22 0" />
    </svg>
  );
}

/** A handwritten margin note. */
export function HandNote({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`font-hand text-[1.45rem] leading-tight ${className}`}>{children}</span>;
}
