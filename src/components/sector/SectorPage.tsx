"use client";

import { KeyboardEvent, ReactNode, useEffect, useRef, useState } from "react";
import type { MarkedAnswer, QuizQuestion, Sector, SectorNews } from "@/lib/sectors/types";
import Link from "next/link";

/** Counts the few steps that matter in Google Analytics, which the site already uses. */
function count(event: string) {
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", event);
}

type TabId = "news" | "quiz" | "interview" | "courses";
const TABS: { id: TabId; label: string; icon: ReactNode }[] = [
  { id: "news", label: "News", icon: <path d="M4 5h13v14H6a2 2 0 0 1-2-2V5Zm13 4h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5" /> },
  { id: "quiz", label: "Quiz me", icon: <path d="M9 9a3 3 0 1 1 4.2 2.7c-.8.4-1.2 1-1.2 1.8M12 17h.01M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0Z" /> },
  { id: "interview", label: "Interview", icon: <path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /> },
  { id: "courses", label: "Courses", icon: <path d="M7 5h10M7 9h10M7 5h3a4 4 0 0 1 0 8H7l7 7" /> },
];
const isTab = (v: string): v is TabId => TABS.some((t) => t.id === v);

type News = { state: "loading" } | { state: "ready"; items: SectorNews[] } | { state: "none" };

export default function SectorPage({
  sector,
  guides,
}: {
  sector: Sector;
  guides: { title: string; href: string; readTime?: string }[];
}) {
  const { weeks, sample } = sector;
  const dayTitles = Object.fromEntries(weeks.flatMap((w) => w.days).map((d) => [d.day, d.title]));
  const [tab, setTab] = useState<TabId>("news");
  const [news, setNews] = useState<News>({ state: "loading" });
  // Kept here, not in the quiz, so looking at another tab doesn't lose their place.
  const [answers, setAnswers] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const quiz = sector.quiz[round];
  const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const fromLink = () => {
      const h = window.location.hash.slice(1);
      if (isTab(h)) setTab(h);
    };
    fromLink();
    window.addEventListener("hashchange", fromLink);
    fetch(`/api/sector-news?sector=${sector.slug}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { news: SectorNews[] }) => setNews({ state: "ready", items: d.news }))
      .catch(() => setNews({ state: "none" }));
    return () => window.removeEventListener("hashchange", fromLink);
  }, [sector.slug]);

  function open(id: TabId, focus = false) {
    setTab(id);
    window.history.replaceState(null, "", `#${id}`);
    if (focus) tabRefs.current[id]?.focus();
  }
  function onKey(e: KeyboardEvent) {
    const i = TABS.findIndex((t) => t.id === tab);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1 + TABS.length, Home: 0, End: TABS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    open(TABS[to % TABS.length].id, true);
  }

  return (
    <div className="mx-auto max-w-[960px] px-4 pb-20 pt-8 sm:px-8 sm:pt-12">
      <div>
        <div role="tablist" aria-label={sector.title} onKeyDown={onKey} className="grid grid-cols-4 gap-1.5 px-3 sm:gap-2 sm:px-5">
          {TABS.map((t) => {
            const on = t.id === tab;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[t.id] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls="sector-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => open(t.id)}
                className={`relative flex cursor-pointer flex-col items-center gap-1 rounded-t-2xl border-2 border-b-0 border-ink px-1 pb-2.5 pt-2 text-[0.8125rem] font-bold text-ink sm:text-base ${
                  on ? "z-10 -mb-0.5 bg-white pb-3" : "bg-lilac"
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {t.icon}
                </svg>
                {t.label}
              </button>
            );
          })}
        </div>
        <div role="tabpanel" id="sector-panel" aria-labelledby={`tab-${tab}`} className="pop min-h-[21rem] !rounded-xl p-5 sm:p-7">
          {tab === "news" && <NewsTab news={news} onQuiz={() => open("quiz", true)} />}
          {tab === "quiz" && (
            <QuizTab
              quiz={quiz}
              dayTitles={dayTitles}
              answers={answers}
              picked={picked}
              onPick={setPicked}
              onNext={() => {
                if (picked === null) return;
                const next = [...answers, picked];
                setAnswers(next);
                setPicked(null);
                if (next.length === quiz.length) count("pm_quiz_done");
              }}
              onRestart={() => {
                setRound((round + 1) % sector.quiz.length);
                setAnswers([]);
                setPicked(null);
              }}
              onInterview={() => open("interview", true)}
            />
          )}
          {tab === "interview" && <InterviewTab sector={sector} />}
          {tab === "courses" && <CoursesTab sector={sector} />}
        </div>
      </div>

      <section className="mt-8 rounded-3xl bg-ink p-6 text-white sm:p-8" aria-labelledby="product">
        <h2 id="product" className="font-display text-2xl font-bold leading-tight sm:text-3xl">
          {sector.product.name}
        </h2>
        <p className="mt-2 max-w-[68ch] text-white/85">{sector.product.summary}</p>
        {sample && <Marked sample={sample} />}
        <a href={sector.product.href} onClick={() => count("pm_day1_tap")} className="btn btn-primary mt-6 w-full !py-4 text-lg sm:w-auto sm:!px-8">
          {sector.product.cta}
        </a>
        <p className="mt-4 text-sm text-white/85">{sector.product.price} For ages 18 and over.</p>
        <h3 className="mt-8 text-lg font-bold">What the 28 days cover</h3>
        <ol className="mt-3 divide-y divide-white/20 border-y border-white/20">
          {weeks.map((w) => (
            <li key={w.week}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="w-16 flex-none text-white/75">Week {w.week}</span>
                  <span className="flex-1 font-bold">{w.title}</span>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>
                <ul className="space-y-1.5 pb-4">
                  {w.days.map((d) => (
                    <li key={d.day} className="flex gap-4">
                      <span className="w-16 flex-none text-white/75">Day {d.day}</span>
                      <span>{d.title}</span>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ol>
      </section>

      {guides.length > 0 && (
        <section className="mt-12" aria-labelledby="guides">
          <h2 id="guides" className="font-display text-2xl font-bold text-ink">
            New to product management?
          </h2>
          <ul className="mt-3 divide-y-2 divide-slate-200 border-y-2 border-slate-200">
            {guides.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="flex items-baseline justify-between gap-4 py-3 text-ink">
                  <span className="font-bold underline underline-offset-4">{g.title}</span>
                  {g.readTime && <span className="flex-none text-sm text-slate-600">{g.readTime}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function ScoreLine({ label, score }: { label: string; score: number }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h4 className="font-bold">{label}</h4>
      <p className="font-display flex-none text-3xl font-bold leading-none">
        {score}
        <span className="text-base font-semibold"> out of 10</span>
      </p>
    </div>
  );
}

/** One answer with its score, the words that cost marks, the fix, and a stronger version. */
function Marked({ sample }: { sample: MarkedAnswer }) {
  return (
    <div className="mt-6">
      <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">See an answer get marked</h3>
      <p className="mt-2 max-w-[68ch] text-white/85">The interviewer asks: {sample.question}</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-4 text-ink sm:p-5">
          <ScoreLine label="First try" score={sample.score} />
          <p className="mt-3">
            {sample.answer.before}
            <mark className="bg-violet-200 box-decoration-clone px-0.5 font-bold text-ink">{sample.answer.weakSpot}</mark>
            {sample.answer.after}
          </p>
          <h4 className="mt-4 border-t-2 border-slate-200 pt-4 font-bold">What went well</h4>
          <p className="mt-1">{sample.good}</p>
          <div className="mt-4 rounded-xl bg-violet-100 p-3">
            <h4 className="font-bold">Fix this first</h4>
            <p className="mt-1">{sample.fix}</p>
          </div>
        </div>
        <div className="self-start rounded-2xl bg-mint p-4 text-ink sm:p-5">
          <ScoreLine label="Made stronger" score={sample.strongerScore} />
          <p className="mt-3">{sample.stronger}</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-white/85">
        We wrote the first answer as a sample. The scores and feedback come from the marking in our daily practice.
      </p>
    </div>
  );
}

const shortDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" });

function NewsTab({ news, onQuiz }: { news: News; onQuiz: () => void }) {
  // One story at first, so the Prepare Me box below isn't pushed out of reach on a phone.
  const [all, setAll] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const more = news.state === "ready" ? news.items.length - 1 : 0;
  function showAll() {
    setAll(true);
    // The button goes away, so move keyboard and screen-reader users on to the first new story.
    requestAnimationFrame(() => list.current?.querySelectorAll("a")[1]?.focus({ preventScroll: true }));
  }
  return (
    <>
      <h2 className="font-display text-2xl font-bold text-ink">Product news worth talking about</h2>
      {news.state === "loading" && (
        <p className="mt-4 text-slate-700" role="status">
          Finding this week&apos;s stories…
        </p>
      )}
      {news.state === "none" && (
        <p className="mt-4 text-slate-700">The stories didn&apos;t load. Try again in a few minutes, or start with the quiz.</p>
      )}
      {news.state === "ready" && (
        <ul ref={list} className="mt-2 divide-y-2 divide-slate-200">
          {(all ? news.items : news.items.slice(0, 1)).map((n) => (
            <li key={n.url} className="py-5">
              <h3 className="text-lg font-bold leading-snug text-ink">
                <a href={n.url} target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-4">
                  {n.title}
                </a>
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {n.source}, {shortDate(n.date)}
              </p>
              <div className="mt-3 grid gap-3 md:grid-cols-2 md:gap-6">
                <p className="text-ink">{n.why}</p>
                <p className="self-start rounded-xl bg-violet-50 p-3 text-ink">
                  <span className="font-bold">Try answering:</span> {n.ask}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
      {news.state !== "loading" && (
        <div className="mt-3 flex flex-wrap gap-3">
          <button type="button" onClick={onQuiz} className="btn btn-lilac">
            Quiz me
          </button>
          {!all && more > 0 && (
            <button type="button" onClick={showAll} className="btn">
              {more === 1 ? "1 more story" : `${more} more stories`}
            </button>
          )}
        </div>
      )}
    </>
  );
}

function QuizTab({
  quiz,
  dayTitles,
  answers,
  picked,
  onPick,
  onNext,
  onRestart,
  onInterview,
}: {
  quiz: QuizQuestion[];
  dayTitles: Record<number, string>;
  answers: number[];
  picked: number | null;
  onPick: (i: number) => void;
  onNext: () => void;
  onRestart: () => void;
  onInterview: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const count = answers.length;
  const moved = useRef(count);
  useEffect(() => {
    if (moved.current === count) return; // only when the question changes, not on opening the tab
    moved.current = count;
    heading.current?.focus();
  }, [count]);

  const total = quiz.length;
  if (count >= total) {
    const gaps = quiz.filter((q, i) => answers[i] !== q.best);
    const solid = total - gaps.length;
    return (
      <>
        <h2 ref={heading} tabIndex={-1} className="font-display text-2xl font-bold text-ink outline-none">
          Where you stand today
        </h2>
        <p className="mt-2 text-ink">
          {gaps.length === 0
            ? "You got all five. Now see if you can say answers like these out loud, which is harder than picking one."
            : solid === 0
              ? "All five are new to you, and that's a fine place to start. Here's what to learn first."
              : `You're solid on ${solid} of ${total}. Here's where to work.`}
        </p>
        <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
          {quiz.map((q, i) => {
            const ok = answers[i] === q.best;
            return (
              <li key={q.id} className="flex items-start justify-between gap-4 py-3">
                <span className="text-ink">
                  <span className="font-bold">{q.skill}</span>
                  {!ok && (
                    <span className="block text-sm text-slate-700">
                      Day {q.day}: {dayTitles[q.day]}
                    </span>
                  )}
                </span>
                <span className={`flex-none rounded-full border-2 border-ink px-3 py-0.5 text-sm font-bold text-ink ${ok ? "bg-mint" : "bg-violet-100"}`}>
                  {ok ? "Solid" : "Gap"}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-sm text-slate-700">Five questions only give a hint. An interview shows much more.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={onInterview} className="btn btn-lilac">
            Try the interview
          </button>
          <button type="button" onClick={onRestart} className="btn">
            Try five more
          </button>
        </div>
      </>
    );
  }

  const q = quiz[count];
  return (
    <>
      <p className="text-sm font-semibold text-slate-600">
        Question {count + 1} of {total}
      </p>
      <h2 ref={heading} tabIndex={-1} className="font-display mt-1 text-xl font-bold leading-snug text-ink outline-none sm:text-2xl">
        {q.question}
      </h2>
      <div className="mt-4 space-y-2.5">
        {q.options.map((o, i) => {
          const done = picked !== null;
          const best = done && i === q.best;
          const wrong = done && i === picked && i !== q.best;
          return (
            <button
              key={o}
              type="button"
              aria-disabled={done}
              onClick={() => !done && onPick(i)}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 border-ink px-4 py-3 text-left text-ink ${
                best ? "bg-mint font-bold" : wrong ? "bg-violet-100" : "bg-white"
              } ${done ? "cursor-default" : "cursor-pointer hover:bg-slate-50"}`}
            >
              {o}
              {best && <span className="flex-none text-sm">Best answer</span>}
              {wrong && <span className="flex-none text-sm font-bold">Your pick</span>}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked !== null && (
          <p className="mt-4 max-w-[68ch] text-ink">
            <span className="font-bold">{picked === q.best ? "Yes." : "Not quite."}</span> {q.why}
          </p>
        )}
      </div>
      {picked !== null && (
        <button type="button" onClick={onNext} className="btn btn-lilac mt-4">
          {count + 1 === total ? "See where you stand" : "Next question"}
        </button>
      )}
    </>
  );
}

function InterviewTab({ sector }: { sector: Sector }) {
  return (
    <>
      <h2 className="font-display text-2xl font-bold text-ink">Could you answer this out loud?</h2>
      <p className="font-display mt-4 rounded-2xl bg-lilac p-5 text-xl font-semibold leading-snug text-ink">{sector.interview.question}</p>
      <p className="mt-5 font-bold text-ink">What a good answer covers</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink">
        {sector.interview.checks.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p className="mt-5 max-w-[68ch] text-ink">
        The practice interview has five questions and takes about 6 minutes. Speak or type, and get a score with the one thing to fix first.
      </p>
      <a href={sector.interview.href} onClick={() => count("pm_day1_tap")} className="btn btn-lilac mt-5">
        Start the interview
      </a>
      <p className="mt-3 text-sm text-slate-700">Free, for ages 18 and over.</p>
    </>
  );
}

function CoursesTab({ sector }: { sector: Sector }) {
  return (
    <>
      <h2 className="font-display text-2xl font-bold text-ink">What courses charge</h2>
      <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
        {sector.courses.list.map((c) => (
          <li key={c.url} className="py-3">
            <div className="flex items-baseline justify-between gap-4">
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-bold text-ink underline underline-offset-4">
                {c.provider}
              </a>
              <span className="flex-none font-bold text-ink">{c.fee}</span>
            </div>
            <p className="text-sm text-slate-700">
              {c.programme}. {c.detail}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-slate-700">
        From each provider&apos;s own website, checked on {sector.courses.checked}. Fees change, so check before you pay. Nobody paid to be listed.
      </p>
      <h3 className="mt-6 text-lg font-bold text-ink">Do you need a course?</h3>
      <p className="mt-1 max-w-[68ch] text-ink">
        Choose a course if you want teachers, classmates, a certificate or placement support. Choose practice if you know the basics but struggle to
        explain them in an interview.
      </p>
    </>
  );
}
