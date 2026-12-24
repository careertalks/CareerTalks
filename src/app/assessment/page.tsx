"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { careerConfigs, getAllCareerSlugs } from "@/lib/career-config";
import type { CareerSlug } from "@/lib/career-config";
import { careerNotes, compareSlug } from "@/lib/quiz-data";
import {
  assessmentQuestions,
  axes,
  fitLabel,
  partNames,
  portrait,
  scaleText,
  scoreAssessment,
  watchOut,
  whyItFits,
  type AssessmentResult,
  type Match,
} from "@/lib/assessment";
import { careerArt } from "@/lib/career-art";
import SevenDayPlan, { PM_CHECK_URL, type Step } from "@/components/SevenDayPlan";
import ShareButton from "@/components/ShareButton";
import { HandArrow, HandCircle, HandNote, HandSquiggle, HandUnderline } from "@/components/HandDrawn";
import { unlockBadge } from "@/lib/badges";
import { PM_OPEN, PM_OPENS, PM_SAVE } from "@/lib/prepare-me";

const TOTAL = assessmentQuestions.length;
const SAVE_KEY = "ct-assessment-answers";

/* ---------- Pieces of the result ---------- */

/** One work-style scale, with a pen dot where the person sits. */
function Scale({ result, axis }: { result: AssessmentResult; axis: (typeof axes)[number] }) {
  const v = result.style[axis.id]; // +1 is the left pole
  const pct = Math.round(((1 - v) / 2) * 100);
  return (
    <div>
      <div className="flex justify-between gap-4 text-sm font-semibold text-ink">
        <span className={v >= 0.2 ? "text-forest" : "text-ink-soft"}>{axis.left}</span>
        <span className={`text-right ${v <= -0.2 ? "text-forest" : "text-ink-soft"}`}>{axis.right}</span>
      </div>
      <div className="relative h-8 mt-1">
        <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 top-3 h-3 w-full text-ink-soft/60">
          <path d="M2 10 C 60 7, 120 13, 180 9 S 260 11, 298 10" fill="none" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
        <span
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-marigold border-2 border-forest-deep"
          style={{ left: `${Math.min(96, Math.max(4, pct))}%` }}
          aria-hidden
        />
      </div>
      <p className="mt-1 text-ink leading-relaxed">{scaleText(result.style, axis.id)}</p>
      <span className="sr-only">
        {Math.abs(v) < 0.2 ? "You sit in the middle." : `You lean towards ${v >= 0 ? axis.left : axis.right}.`}
      </span>
    </div>
  );
}

function Illustration({ slug, className = "" }: { slug: CareerSlug; className?: string }) {
  const art = careerArt[slug];
  if (!art) return null;
  return (
    <div className={`relative overflow-hidden rounded-lg border border-sage bg-sage-light ${className}`}>
      <Image src={art.src} alt={art.alt} width={1200} height={900} className="h-full w-full object-cover" />
    </div>
  );
}

function CareerFit({ match, result, rank }: { match: Match; result: AssessmentResult; rank: number }) {
  const career = careerConfigs[match.slug];
  const note = careerNotes[match.slug];
  const lead = rank === 0;
  const reasons = whyItFits(
    match,
    result,
    lead || careerConfigs[match.slug].cluster !== careerConfigs[result.matches[0].slug].cluster
  );
  const warn = watchOut(match);
  return (
    <article className={`rounded-xl border border-sage bg-white ${lead ? "p-6 sm:p-10" : "p-5 sm:p-7"}`}>
      <div className={lead && careerArt[match.slug] ? "grid gap-6 md:gap-8 md:grid-cols-[1.1fr_1fr] items-start" : ""}>
        {lead ? (
          <Illustration slug={match.slug} className="aspect-[4/3] md:order-last" />
        ) : (
          <Illustration slug={match.slug} className="aspect-[16/9] -mt-1 mb-5" />
        )}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className={`font-display text-forest-deep ${lead ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{career.title}</h3>
            <p className="text-ink-soft">
              <span className="font-semibold text-ink">{fitLabel(match.score)}</span>, {match.score} out of 100
            </p>
          </div>
          <h4 className="mt-5 font-semibold text-ink">Why it fits you</h4>
          <ul className="mt-2 space-y-2">
            {reasons.map((r) => (
              <li key={r} className="flex gap-3 text-ink leading-relaxed">
                <span aria-hidden className="text-marigold font-bold">+</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
          {warn && (
            <>
              <h4 className="mt-5 font-semibold text-ink">Worth checking</h4>
              <p className="mt-2 flex gap-3 text-ink leading-relaxed">
                <span aria-hidden className="text-rose-600 font-bold">!</span>
                <span>{warn}</span>
              </p>
            </>
          )}
          {lead && (
            <>
              <h4 className="mt-5 font-semibold text-ink">What a week looks like</h4>
              <p className="mt-2 text-ink leading-relaxed">{note.day}</p>
              <h4 className="mt-5 font-semibold text-ink">The hard part</h4>
              <p className="mt-2 text-ink leading-relaxed">{note.hard}</p>
            </>
          )}
          <Link href={`/careers/${match.slug}`} className="group inline-block mt-6 font-semibold text-forest">
            <span className="ink-link">Read the {career.shortTitle} guide</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/** A card made to be screenshotted and shared. */
function ResultCard({ result }: { result: AssessmentResult }) {
  const top3 = result.matches.slice(0, 3);
  return (
    <div className="mx-auto max-w-[420px] rounded-2xl bg-forest-deep text-[#F4F6F1] p-7 sm:p-8">
      <HandNote className="text-marigold block">my career portrait</HandNote>
      <p className="mt-2 font-display text-[2.1rem] leading-tight">{result.name}</p>
      <div className="mt-6 space-y-4">
        {axes.map((a) => {
          const v = result.style[a.id];
          const pct = Math.min(96, Math.max(4, Math.round(((1 - v) / 2) * 100)));
          return (
            <div key={a.id}>
              <div className="flex justify-between text-xs text-[#C9D6CF]">
                <span>{a.left}</span>
                <span>{a.right}</span>
              </div>
              <div className="relative mt-1 h-3">
                <div className="absolute inset-x-0 top-1/2 h-px bg-[#C9D6CF]/50" />
                <span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marigold" style={{ left: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-7 text-sm text-[#C9D6CF]">Careers that fit</p>
      <ol className="mt-2 space-y-1">
        {top3.map((m, i) => (
          <li key={m.slug} className="flex justify-between gap-4">
            <span className={i === 0 ? "font-semibold" : ""}>
              {i + 1}. {careerConfigs[m.slug].title}
            </span>
            <span className="text-[#C9D6CF]">{m.score}</span>
          </li>
        ))}
      </ol>
      <p className="mt-7 text-xs text-[#C9D6CF]">Take it free at careertalks.space/assessment</p>
    </div>
  );
}

/* ---------- Result ---------- */

function Results({ answers, onRestart }: { answers: number[]; onRestart: () => void }) {
  const result = useMemo(() => scoreAssessment(answers), [answers]);
  const [first, second, third] = result.matches;
  const career = careerConfigs[first.slug];
  const other = careerConfigs[second.slug];
  const order = getAllCareerSlugs();
  const lines = portrait(result, answers);
  const shareUrl = "https://careertalks.space/assessment";

  const steps: Step[] = [
    {
      when: "Today, 10 minutes",
      text: `Read what ${career.shortTitle} work is really like, and how people get their first role.`,
      href: `/careers/${first.slug}`,
      linkText: `Open the ${career.shortTitle} guide`,
    },
    { when: "This week", text: careerNotes[first.slug].tryThis },
    first.slug === "product-management"
      ? {
          when: "Before day 7",
          text: `Answer one real product manager interview question out loud and get a score with the one thing to fix. ${PM_OPEN ? "Free" : `Opens ${PM_OPENS}, free to start`}, for ages 18 and over.`,
          href: PM_CHECK_URL,
          linkText: PM_OPEN ? "Take the free PM check" : PM_SAVE,
          external: true,
        }
      : {
          when: "Day 7",
          text: `Decide: keep going with ${career.shortTitle}, or look harder at ${other.shortTitle}? Put them side by side before you choose.`,
          href: `/compare/${compareSlug(first.slug, second.slug, order)}`,
          linkText: `Compare ${career.shortTitle} and ${other.shortTitle}`,
        },
  ];

  return (
    <div className="bg-paper">
      {/* Portrait */}
      <section>
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 pt-14 pb-10 sm:pt-20">
          <HandNote className="text-ink-soft block mb-3">your portrait, from {TOTAL} answers</HandNote>
          <h1 className="font-display text-forest-deep text-[2.6rem] sm:text-6xl leading-[1.05]">
            <span className="relative inline-block px-1">
              {result.name}
              <HandCircle draw className="hidden sm:block absolute -inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)] text-marigold" />
              <HandUnderline draw className="sm:hidden absolute left-0 -bottom-2 h-3 w-2/3 text-marigold" />
            </span>
          </h1>
          <div className="mt-8 space-y-4 font-display text-[1.3rem] sm:text-[1.45rem] leading-[1.5] text-ink max-w-[62ch]">
            {lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Work style */}
      <section className="border-t border-sage">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <h2 className="font-display text-3xl sm:text-4xl text-forest-deep">How you like to work</h2>
          <p className="mt-2 text-ink-soft">From your answers to questions 7 to 12. The dot shows where you lean.</p>
          <div className="mt-8 grid gap-9 sm:grid-cols-2">
            {axes.map((a) => (
              <Scale key={a.id} result={result} axis={a} />
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="border-t border-sage">
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="flex flex-wrap items-end gap-x-5 gap-y-1">
            <h2 className="font-display text-3xl sm:text-4xl text-forest-deep">Careers that fit you</h2>
            <HandNote className="text-forest">best fit first</HandNote>
          </div>
          <p className="mt-2 text-ink-soft max-w-[62ch]">
            Each score out of 100 is 60% how well the career matches your interests and 40% how well its day-to-day work matches your style.
          </p>
          <div className="mt-8 space-y-5">
            <CareerFit match={first} result={result} rank={0} />
            <div className="grid gap-5 md:grid-cols-2">
              <CareerFit match={second} result={result} rank={1} />
              <CareerFit match={third} result={result} rank={2} />
            </div>
          </div>
        </div>
      </section>

      {/* Plan */}
      <section className="border-t border-sage bg-sage-light/60">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <h2 className="relative inline-block font-display text-3xl sm:text-4xl text-forest-deep">
            Your next 7 days
            <HandUnderline draw className="absolute left-0 -bottom-2 h-3 w-full text-marigold" />
          </h2>
          <p className="mt-4 text-ink-soft max-w-[60ch]">
            A test can only point. A week of small, real steps will tell you more about {career.shortTitle} than any score.
          </p>
          <div className="mt-8">
            <SevenDayPlan steps={steps} storageKey={`ct-assessment-plan-${first.slug}`} />
          </div>
        </div>
      </section>

      {/* Share */}
      <section className="border-t border-sage">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 py-12 sm:py-16 grid gap-10 md:grid-cols-[1fr_1.1fr] items-center">
          <div>
            <h2 className="font-display text-3xl text-forest-deep">Send it to a friend</h2>
            <p className="mt-3 text-ink leading-relaxed">
              Screenshot your card, or send the link. Comparing portraits with a friend is a good way to check whether it sounds like you.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ShareButton
                url={shareUrl}
                title="Career Assessment"
                prefilledMessage={`I'm ${result.name}. My best fit is ${career.title}. Take the free career assessment:`}
              />
              <button onClick={onRestart} className="px-4 py-2 rounded-lg border border-sage text-forest font-semibold hover:bg-sage-light">
                Retake
              </button>
            </div>
            <div className="hidden md:flex items-center gap-2 mt-8 text-forest">
              <HandNote>screenshot this</HandNote>
              <HandArrow className="w-16 h-8" />
            </div>
          </div>
          <ResultCard result={result} />
        </div>
      </section>

      {/* Honest close */}
      <section className="border-t border-sage">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 py-12">
          <HandSquiggle className="w-24 h-4 text-sage mb-6" />
          <p className="text-ink-soft leading-relaxed max-w-[64ch]">
            This is a starting point, not a verdict. It is built from 18 answers, and how you answer can change with your mood or the year you are in. If a result surprises you, read about it before you rule it out. Your answers stay on this device; we don&apos;t send them anywhere.
          </p>
          <p className="mt-4 text-ink-soft">
            Want a quicker read? The{" "}
            <Link href="/quiz" className="group font-semibold text-forest">
              <span className="ink-link">3-minute career quiz</span>
            </Link>{" "}
            picks one place to start.
          </p>
        </div>
      </section>
    </div>
  );
}

/* ---------- Page ---------- */

export default function AssessmentPage() {
  const [phase, setPhase] = useState<"welcome" | "questions" | "results">("welcome");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  // Returning visitors see their last result.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null");
      if (Array.isArray(saved) && saved.length === TOTAL) {
        setAnswers(saved);
        setPhase("results");
      }
    } catch {}
  }, []);

  const choose = (i: number) => {
    const next = [...answers.slice(0, current), i];
    setAnswers(next);
    if (current + 1 < TOTAL) {
      setCurrent(current + 1);
    } else {
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(next));
      } catch {}
      unlockBadge("assessment-master");
      setPhase("results");
      window.scrollTo({ top: 0 });
    }
  };

  const restart = () => {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {}
    setAnswers([]);
    setCurrent(0);
    setPhase("questions");
    window.scrollTo({ top: 0 });
  };

  if (phase === "results" && answers.length === TOTAL) {
    return <Results answers={answers} onRestart={restart} />;
  }

  if (phase === "welcome") {
    return (
      <div className="bg-paper">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <HandNote className="text-ink-soft block mb-3">18 questions, about 5 minutes</HandNote>
          <h1 className="font-display text-forest-deep text-[2.6rem] sm:text-6xl leading-[1.05] max-w-[18ch]">
            Find work that fits how you think
          </h1>
          <p className="mt-6 text-xl text-ink leading-relaxed max-w-[56ch]">
            Answer honestly, not the way you think you should. You&apos;ll get:
          </p>
          <ul className="mt-5 space-y-3 text-lg text-ink max-w-[56ch]">
            <li className="flex gap-3"><span aria-hidden className="text-marigold font-bold">+</span>a short portrait of how you work, written from your own answers</li>
            <li className="flex gap-3"><span aria-hidden className="text-marigold font-bold">+</span>three careers that fit, with the reasons and what to check</li>
            <li className="flex gap-3"><span aria-hidden className="text-marigold font-bold">+</span>a 7-day plan to test your best fit in real life</li>
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button
              onClick={() => setPhase("questions")}
              className="px-7 py-4 rounded-lg bg-forest text-[#F4F6F1] font-semibold text-lg hover:bg-forest-deep"
            >
              Start the assessment
            </button>
            <Link href="/quiz" className="group text-forest font-semibold">
              <span className="ink-link">Short on time? Take the 3-minute quiz</span>
            </Link>
          </div>
          <p className="mt-8 text-sm text-ink-soft">No sign-up. Your answers stay on this device.</p>
        </div>
      </div>
    );
  }

  const q = assessmentQuestions[current];
  return (
    <div className="bg-paper min-h-[80vh]">
      <div className="max-w-[760px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="flex items-center justify-between gap-4">
          <HandNote className="text-forest">
            part {q.part} of 3: {partNames[q.part]}
          </HandNote>
          <span className="text-sm text-ink-soft">
            {current + 1} of {TOTAL}
          </span>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-sage" aria-hidden>
          <div className="h-full rounded-full bg-forest transition-all" style={{ width: `${(current / TOTAL) * 100}%` }} />
        </div>
        <h2 className="mt-10 font-display text-3xl sm:text-4xl text-forest-deep leading-tight">{q.question}</h2>
        <div className="mt-8 grid gap-3">
          {q.options.map((o, i) => (
            <button
              key={o.label}
              onClick={() => choose(i)}
              aria-pressed={answers[current] === i}
              className={`text-left px-5 py-4 rounded-lg border text-lg transition-colors ${
                answers[current] === i ? "border-forest bg-sage-light" : "border-sage bg-white hover:border-forest"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        {current > 0 && (
          <button onClick={() => setCurrent(current - 1)} className="mt-6 text-forest font-semibold">
            Back
          </button>
        )}
      </div>
    </div>
  );
}
