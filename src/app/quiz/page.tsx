"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { careerConfigs, getAllCareerSlugs } from "@/lib/career-config";
import type { CareerSlug } from "@/lib/career-config";
import { quizQuestions as questions, careerNotes, compareSlug } from "@/lib/quiz-data";
import ShareButton from "@/components/ShareButton";
import { HandArrow, HandCheck, HandCircle, HandNote, HandSquiggle, HandUnderline } from "@/components/HandDrawn";

/** The first career listed on an answer is the closest fit, so it counts a little more. */
const positionWeight = [1, 0.8, 0.7, 0.6];

/**
 * How many answers in the whole quiz mention each career. Some careers are offered
 * more often than others, so scores are evened out by this, or a few broad careers
 * would win almost every time.
 */
const appearances = new Map<CareerSlug, number>();
questions.forEach((q) =>
  q.options.forEach((o) => o.careers.forEach((c) => appearances.set(c, (appearances.get(c) ?? 0) + 1)))
);

interface Ranked {
  slug: CareerSlug;
  weight: number;
  /** Indexes of the questions whose chosen answer points here. */
  because: number[];
}

function rankCareers(answers: number[]): Ranked[] {
  const map = new Map<CareerSlug, Ranked>();
  answers.forEach((optionIdx, qIdx) => {
    questions[qIdx].options[optionIdx].careers.forEach((slug, pos) => {
      const r = map.get(slug) ?? { slug, weight: 0, because: [] };
      r.weight += positionWeight[pos] ?? 0.5;
      r.because.push(qIdx);
      map.set(slug, r);
    });
  });
  const fit = (r: Ranked) => r.weight / Math.sqrt(appearances.get(r.slug) ?? 1);
  return [...map.values()].sort((a, b) => fit(b) - fit(a) || b.because.length - a.because.length);
}

const countWords = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven"];
const N = (k: number) => countWords[k] ?? String(k);
const n = (k: number) => N(k).toLowerCase();
const joinNums = (xs: number[]) =>
  xs.length === 1 ? `${xs[0]}` : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;

function AnswerList({ ranked, answers }: { ranked: Ranked; answers: number[] }) {
  return (
    <ol className="divide-y divide-sage border-y border-sage">
      {ranked.because.map((qIdx) => (
        <li key={qIdx} className="py-4 grid grid-cols-[2.25rem_1fr] gap-x-3">
          <span className="font-display text-xl text-marigold leading-none pt-1" aria-hidden>
            {qIdx + 1}
          </span>
          <div>
            <p className="text-sm text-ink-soft mb-1">{questions[qIdx].question}</p>
            <p className="font-display text-lg text-ink leading-snug">
              {questions[qIdx].options[answers[qIdx]].label}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

const PM_CHECK_URL = "https://prepare-me-pink.vercel.app/pm";

interface Step {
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

function Plan({ steps, storageKey }: { steps: Step[]; storageKey: string }) {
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

function Results({ answers, onRestart }: { answers: number[]; onRestart: () => void }) {
  const ranked = rankCareers(answers);
  const top = ranked[0];
  const runner = ranked[1];
  const career = careerConfigs[top.slug];
  const note = careerNotes[top.slug];
  const other = runner ? careerConfigs[runner.slug] : null;
  const total = questions.length;
  const order = getAllCareerSlugs();

  const spread = top.because.length <= 2;
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const steps: Step[] = [
    {
      when: "Today, 10 minutes",
      text: `Read what ${career.shortTitle} work is really like, and how people get their first role.`,
      href: `/careers/${top.slug}`,
      linkText: `Open the ${career.shortTitle} guide`,
    },
    { when: "This week", text: note.tryThis },
    top.slug === "product-management"
      ? {
          when: "Before day 7",
          text: "Answer one real product manager interview question out loud and get a score with the one thing to fix. Free, for ages 18 and over.",
          href: PM_CHECK_URL,
          linkText: "Take the free PM check",
          external: true,
        }
      : other && runner
        ? {
            when: "Day 7",
            text: `Decide: keep going with ${career.shortTitle}, or look harder at ${other.shortTitle}? Put them side by side before you choose.`,
            href: `/compare/${compareSlug(top.slug, runner.slug, order)}`,
            linkText: `Compare ${career.shortTitle} and ${other.shortTitle}`,
          }
        : {
            when: "Day 7",
            text: "Decide whether to keep going. If the task this week felt like a chore, retake the quiz and be honest about what you enjoy.",
          },
  ];

  return (
    <div className="bg-paper">
      {/* The answer */}
      <section>
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 pt-14 pb-10 sm:pt-20 sm:pb-14">
          <HandNote className="text-ink-soft block mb-3">Your result, from {n(total)} answers</HandNote>
          {spread ? (
            <h1 className="font-display text-forest-deep text-[2.4rem] sm:text-6xl leading-[1.05] max-w-[20ch]">
              Your answers are spread out. {career.shortTitle} is a fair place to start.
            </h1>
          ) : (
            <h1 className="font-display text-forest-deep text-[2.6rem] sm:text-7xl leading-[1.05]">
              Start with{" "}
              <span className="relative inline-block whitespace-nowrap ml-2 px-1">
                {career.shortTitle}
                <HandCircle draw className="absolute -inset-x-4 -inset-y-3 sm:-inset-x-6 sm:-inset-y-4 h-[calc(100%+1.5rem)] sm:h-[calc(100%+2rem)] w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] text-marigold" />
              </span>
            </h1>
          )}
          <div className="mt-8 flex items-start gap-3 max-w-[62ch]">
            <HandArrow className="hidden sm:block h-12 w-12 text-marigold shrink-0 -mt-2" />
            <p className="text-lg text-ink-soft leading-relaxed">
              {spread
                ? `No career collected more than ${n(top.because.length)} of your ${n(total)} answers, so treat this as a first look. The plan below is the quickest way to find out if it fits.`
                : `${N(top.because.length)} of your ${n(total)} answers point here. A quiz can only get you this far, so here is a short plan to find out for real.`}
            </p>
          </div>
        </div>
      </section>

      {/* What to do now */}
      <section className="pb-14 sm:pb-16">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-4xl text-forest-deep leading-tight">Your next 7 days</h2>
            <HandUnderline className="h-3 w-48 text-marigold mt-1" />
            <p className="mt-4 text-ink-soft leading-relaxed">
              Three small steps. Tick each one off as you go. By day 7 you will know whether {career.shortTitle} is
              worth more of your time.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Plan steps={steps} storageKey={`ct-quiz-plan-${top.slug}`} />
          </div>
        </div>
      </section>

      <div className="flex justify-center pb-2" aria-hidden>
        <HandSquiggle className="h-4 w-28 text-sage" />
      </div>

      {/* Why, and what it is really like */}
      <section>
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 py-12 sm:py-14 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl text-forest-deep mb-2">Why {career.shortTitle}</h2>
            <p className="text-ink-soft mb-6">These are the answers you gave that point to it.</p>
            <AnswerList ranked={top} answers={answers} />
          </div>

          <aside className="lg:col-span-5">
            <div className="bg-white border border-sage rounded-lg p-6 sm:p-7">
              <h2 className="font-display text-2xl text-forest-deep mb-5">What the work is like</h2>
              <dl className="space-y-5 text-[0.95rem] leading-relaxed">
                <div>
                  <dt className="font-semibold text-ink mb-1">A normal day</dt>
                  <dd className="text-ink-soft">{note.day}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink mb-1">What people find hard</dt>
                  <dd className="text-ink-soft">{note.hard}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink mb-1">Roles people grow into</dt>
                  <dd className="text-ink-soft">{career.stats.topRoles.join(", ")}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink mb-1">Typical salary (US figure)</dt>
                  <dd className="text-ink-soft">{career.stats.avgSalary} a year</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* The runner-up */}
      {runner && other && (
        <section className="bg-forest-deep text-white">
          <div className="max-w-[1040px] mx-auto px-5 sm:px-8 py-12 sm:py-14 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <HandNote className="text-marigold block mb-1">not far behind</HandNote>
              <h2 className="font-display text-3xl leading-tight">{other.shortTitle}</h2>
              <p className="mt-3 text-sage">
                {N(runner.because.length)} of your answers point here (question
                {runner.because.length > 1 ? "s" : ""} {joinNums(runner.because.map((q) => q + 1))}).
              </p>
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg leading-relaxed">{careerNotes[runner.slug].day}</p>
              <p className="mt-3 text-sage leading-relaxed">
                <span className="font-semibold text-white">The hard part: </span>
                {careerNotes[runner.slug].hard}
              </p>
              <Link href={`/careers/${runner.slug}`} className="group inline-block mt-6 font-semibold text-marigold-soft">
                <span className="ink-link">Read the {other.shortTitle} guide</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Honest close */}
      <section>
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 py-12 grid lg:grid-cols-12 gap-8 items-start">
          <p className="lg:col-span-7 text-ink-soft leading-relaxed">
            Seven questions can suggest where to start looking. They can&apos;t decide for you. If this result feels
            wrong, retake the quiz and answer for what you actually do with your time, not what sounds impressive. For
            a second opinion based on your skills, try{" "}
            <Link href="/skill-match" className="text-forest underline decoration-marigold underline-offset-4">
              Skill Match
            </Link>
            .
          </p>
          <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
            <button
              onClick={onRestart}
              className="px-5 py-3 text-sm font-semibold text-forest border border-forest hover:bg-sage-light rounded-md transition-colors"
            >
              Retake the quiz
            </button>
            <ShareButton
              url={shareUrl}
              title={`The CareerTalks quiz says start with ${career.shortTitle}`}
              prefilledMessage={`The CareerTalks quiz says I should start with ${career.shortTitle}. It takes 3 minutes:`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default function QuizPage() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const current = answers.length;
  const done = current >= questions.length;

  const toTop = () => {
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const choose = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    setTimeout(() => {
      setAnswers((a) => [...a, idx]);
      setSelected(null);
      toTop();
    }, 250);
  };

  const restart = () => {
    setAnswers([]);
    setSelected(null);
    toTop();
  };

  if (done) return <Results answers={answers} onRestart={restart} />;

  const question = questions[current];

  return (
    <div className="bg-paper min-h-[70vh]">
      <section className="border-b border-sage">
        <div className="max-w-[720px] mx-auto px-5 sm:px-8 pt-14 pb-10">
          <h1 className="font-display text-forest-deep text-4xl sm:text-5xl leading-[1.08]">
            Which career should you start with?
          </h1>
          <p className="mt-4 text-ink-soft text-lg leading-relaxed">
            Seven questions about what you enjoy. You&apos;ll get one career to start with, the reasons taken
            from your own answers, and something to try this week.
          </p>
        </div>
      </section>

      <section>
        <div className="max-w-[720px] mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="flex items-center justify-between text-sm text-ink-soft mb-3">
            <span>
              Question {current + 1} of {questions.length}
            </span>
            {current > 0 && (
              <button
                onClick={() => setAnswers((a) => a.slice(0, -1))}
                className="text-forest underline decoration-sage underline-offset-4 hover:decoration-marigold"
              >
                Back
              </button>
            )}
          </div>
          <div className="h-1 bg-sage rounded-full overflow-hidden mb-10" aria-hidden>
            <div
              className="h-full bg-forest transition-all duration-300"
              style={{ width: `${(current / questions.length) * 100}%` }}
            />
          </div>

          <h2 className="font-display text-3xl text-forest-deep mb-7 leading-snug">{question.question}</h2>

          <div className="space-y-3">
            {question.options.map((option, idx) => (
              <button
                key={`${current}-${idx}`}
                onClick={() => choose(idx)}
                aria-pressed={selected === idx}
                className={`w-full text-left px-5 py-4 rounded-lg border transition-colors ${
                  selected === idx ? "border-forest bg-sage-light" : "border-sage bg-white hover:border-forest"
                }`}
              >
                <span className="text-base text-ink leading-relaxed">{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
