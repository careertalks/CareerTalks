"use client";

import { KeyboardEvent, ReactNode, useRef, useState } from "react";

// The four tabs of the Get started box, shared by the Prepare Me box (PM) and the waitlist box (careers not open yet).
export type BoxTab = "how" | "learn" | "months" | "start";
export const BOX_TABS: { id: BoxTab; label: string; short: string; icon: ReactNode }[] = [
  { id: "how", label: "How it works", short: "How", icon: <path d="M4 6h16M4 12h10M4 18h6M17 15l3 3-3 3" /> },
  { id: "learn", label: "What you'll learn", short: "Learn", icon: <path d="M3 8l9-4 9 4-9 4-9-4Zm4 2v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5" /> },
  { id: "months", label: "Month by month", short: "Months", icon: <path d="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4" /> },
  { id: "start", label: "Get started", short: "Start", icon: <path d="M8 5v14l11-7L8 5Z" /> },
];

/** The tab state and the row of tabs. `go` is for the Next button: it brings the tabs back into view if the reader has scrolled past them. */
export function useBoxTabs(label: string) {
  const [tab, setTab] = useState<BoxTab>("how");
  const refs = useRef<Partial<Record<BoxTab, HTMLButtonElement | null>>>({});
  const tabRow = useRef<HTMLDivElement>(null);
  const next = BOX_TABS[BOX_TABS.findIndex((t) => t.id === tab) + 1];

  function go(id: BoxTab) {
    setTab(id);
    refs.current[id]?.focus({ preventScroll: true });
    const top = tabRow.current?.getBoundingClientRect().top ?? 0;
    if (top < 80) tabRow.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  function onKey(e: KeyboardEvent) {
    const i = BOX_TABS.findIndex((t) => t.id === tab);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1 + BOX_TABS.length, Home: 0, End: BOX_TABS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const id = BOX_TABS[to % BOX_TABS.length].id;
    setTab(id);
    refs.current[id]?.focus();
  }

  const row = (
    <div ref={tabRow} role="tablist" aria-label={label} onKeyDown={onKey} className="mt-6 grid scroll-mt-24 grid-cols-4 gap-1.5 px-3 sm:gap-2 sm:px-5">
      {BOX_TABS.map((t) => {
        const on = t.id === tab;
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            type="button"
            role="tab"
            id={`box-${t.id}`}
            aria-selected={on}
            aria-controls="box-panel"
            aria-label={t.label}
            tabIndex={on ? 0 : -1}
            onClick={() => setTab(t.id)}
            className={`relative flex cursor-pointer flex-col items-center gap-1 rounded-t-2xl border-2 border-b-0 border-ink px-1 pb-2.5 pt-2 text-center text-[0.8125rem] font-bold leading-tight sm:text-base ${
              on ? "z-10 -mb-0.5 bg-white pb-3 text-ink" : "bg-lilac text-ink"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {t.icon}
            </svg>
            <span className="sm:hidden">{t.short}</span>
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        );
      })}
    </div>
  );

  return { tab, go, next, row };
}

export function HowPanel({ heading, steps }: { heading: string; steps: { title: string; text: string }[] }) {
  return (
    <>
      <h3 className="text-xl font-bold">{heading}</h3>
      <ol className="mt-5 grid gap-5 sm:grid-cols-2">
        {steps.map((h, i) => (
          <li key={h.title} className="flex gap-4">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border-2 border-ink bg-marigold font-bold text-ink" aria-hidden>
              {i + 1}
            </span>
            <div>
              <p className="font-bold">{h.title}</p>
              <p className="mt-1 text-slate-700">{h.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

export function LearnPanel({ heading, rows }: { heading: string; rows: { skill: string; covers: string }[] }) {
  return (
    <>
      <h3 className="text-xl font-bold">{heading}</h3>
      <dl className="mt-4 divide-y divide-slate-200">
        {rows.map((l) => (
          <div key={l.skill} className="py-3 sm:flex sm:gap-6">
            <dt className="font-bold text-ink sm:w-48 sm:flex-none">{l.skill}</dt>
            <dd className="mt-1 text-slate-700 sm:mt-0">{l.covers}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/** One month: title, a small label (a date for PM, "Planned" for careers not open yet), its four weeks, then anything extra. */
export function MonthCard({ month, title, when, weeks, children }: { month: number; title: string; when: string; weeks: string[]; children?: ReactNode }) {
  return (
    <li className="rounded-lg border-2 border-ink p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-lg font-bold">
          Month {month}: {title}
        </h3>
        <span className="rounded-full bg-lilac px-3 py-0.5 text-sm font-bold text-ink">{when}</span>
      </div>
      <ul className="mt-2 grid gap-x-6 gap-y-1 text-slate-700 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-2">
        {weeks.map((w, i) => (
          <li key={w}>
            <span className="text-slate-500">Week {(month - 1) * 4 + i + 1}:</span> {w}
          </li>
        ))}
      </ul>
      {children}
    </li>
  );
}

export function NextBar({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <div className="flex justify-end border-t-2 border-ink bg-slate-50 p-4 sm:px-8">
      <button type="button" onClick={onClick} className="btn btn-primary w-full !py-3 sm:w-auto sm:!px-7">
        Next: {label}
        <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
