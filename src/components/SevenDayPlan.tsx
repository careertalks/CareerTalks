"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HandCheck, HandNote } from "@/components/HandDrawn";

export const PM_CHECK_URL = "https://prepare-me-pink.vercel.app/pm";

export interface Step {
  when: string;
  text: string;
  href?: string;
  linkText?: string;
  external?: boolean;
}

/** Ticks are saved on this device only, per career. */
function usePlanTicks(key: string, count: number) {
  const [ticks, setTicks] = useState<boolean[]>(() => Array(count).fill(false));
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null");
      if (Array.isArray(saved) && saved.length === count) setTicks(saved);
    } catch {}
  }, [key, count]);
  const toggle = (i: number) =>
    setTicks((t) => {
      const next = t.map((v, j) => (j === i ? !v : v));
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {}
      return next;
    });
  return [ticks, toggle] as const;
}

export default function SevenDayPlan({ steps, storageKey }: { steps: Step[]; storageKey: string }) {
  const [ticks, toggle] = usePlanTicks(storageKey, steps.length);
  const done = ticks.filter(Boolean).length;
  return (
    <div>
      <ol className="space-y-4">
        {steps.map((step, i) => (
          <li
            key={i}
            className={`grid grid-cols-[2.5rem_1fr] gap-x-4 rounded-lg border px-4 py-5 sm:px-6 transition-colors ${
              ticks[i] ? "bg-sage-light border-sage" : "bg-white border-sage"
            }`}
          >
            <button
              onClick={() => toggle(i)}
              aria-pressed={ticks[i]}
              aria-label={ticks[i] ? `Mark step ${i + 1} as not done` : `Mark step ${i + 1} as done`}
              className="text-forest -mt-1 h-10 w-10 grid place-items-center rounded-md hover:bg-sage-light"
            >
              <HandCheck checked={ticks[i]} className="h-8 w-8" />
            </button>
            <div>
              <HandNote className="text-forest block mb-1">{step.when}</HandNote>
              <p className={`text-lg leading-snug ${ticks[i] ? "text-ink-soft line-through decoration-sage" : "text-ink"}`}>
                {step.text}
              </p>
              {step.href && (
                step.external ? (
                  <a href={step.href} target="_blank" rel="noopener" className="group inline-block mt-2 font-semibold text-forest">
                    <span className="ink-link">{step.linkText}</span>
                  </a>
                ) : (
                  <Link href={step.href} className="group inline-block mt-2 font-semibold text-forest">
                    <span className="ink-link">{step.linkText}</span>
                  </Link>
                )
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-ink-soft" aria-live="polite">
        {done === steps.length ? (
          <HandNote className="text-forest">
            All three done. You now know more about this career than most people who only read about it.
          </HandNote>
        ) : (
          <>
            {done} of {steps.length} done. Your ticks are saved on this device.
          </>
        )}
      </p>
    </div>
  );
}

