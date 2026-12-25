"use client";

import { KeyboardEvent, ReactNode, useEffect, useRef, useState } from "react";
import type { QuizQuestion, Sector, SectorNews } from "@/lib/sectors/types";
import WaitlistBox from "./WaitlistBox";
import { count } from "./count";
import { PM_OPEN, PM_OPENS, PM_SAVE } from "@/lib/prepare-me";

type TabId = "news" | "quiz" | "interview" | "courses";
const TABS: { id: TabId; label: string; icon: ReactNode }[] = [
  { id: "news", label: "News", icon: <path d="M4 5h13v14H6a2 2 0 0 1-2-2V5Zm13 4h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5" /> },
  { id: "quiz", label: "Quiz me", icon: <path d="M9 9a3 3 0 1 1 4.2 2.7c-.8.4-1.2 1-1.2 1.8M12 17h.01M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0Z" /> },
  { id: "interview", label: "Interview", icon: <path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /> },
  { id: "courses", label: "Courses", icon: <path d="M7 5h10M7 9h10M7 5h3a4 4 0 0 1 0 8H7l7 7" /> },
];
const isTab = (v: string): v is TabId => TABS.some((t) => t.id === v);

type News = { state: "loading" } | { state: "ready"; items: SectorNews[] } | { state: "none" };

export default function SectorPage({ sector }: { sector: Sector }) {
  const { weeks = [] } = sector;
  const ga = sector.slug === "product-management" ? "pm" : sector.slug.replace(/-/g, "_");
  const boxName = sector.product?.name ?? sector.waitlist?.name ?? "";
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

  const tabRow = useRef<HTMLDivElement>(null);
  const smooth = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  function open(id: TabId, focus = false) {
    setTab(id);
    window.history.replaceState(null, "", `#${id}`);
    if (focus) tabRefs.current[id]?.focus({ preventScroll: true });
    const top = tabRow.current?.getBoundingClientRect().top ?? 0;
    if (focus && top < 80) tabRow.current?.scrollIntoView({ block: "start", behavior: smooth() });
  }
  const nextTab = TABS[TABS.findIndex((t) => t.id === tab) + 1];
  /** From the last tab, the Next button leads down to the Prepare Me box. */
  function toProduct() {
    const el = document.getElementById("product");
    el?.scrollIntoView({ block: "start", behavior: smooth() });
    el?.focus({ preventScroll: true });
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
      <div ref={tabRow} className="scroll-mt-20">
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
        <div role="tabpanel" id="sector-panel" aria-labelledby={`tab-${tab}`} className="pop overflow-hidden !rounded-xl">
          <div className="min-h-[21rem] p-5 sm:p-7">
          {tab === "news" && <NewsTab news={news} title={sector.newsTitle} />}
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
                if (next.length === quiz.length) count(`${ga}_quiz_done`);
              }}
              onRestart={() => {
                setRound((round + 1) % sector.quiz.length);
                setAnswers([]);
                setPicked(null);
              }}
            />
          )}
          {tab === "interview" && <InterviewTab sector={sector} onSave={toProduct} />}
          {tab === "courses" && <CoursesTab sector={sector} />}
          </div>
          <div className="flex justify-end border-t-2 border-ink bg-slate-50 p-4 sm:px-7">
            <button
              type="button"
              onClick={() => (nextTab ? open(nextTab.id, true) : toProduct())}
              className="btn btn-primary w-full !py-3 sm:w-auto sm:!px-7"
            >
              Next: {nextTab ? nextTab.label : boxName}
              <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d={nextTab ? "m9 6 6 6-6 6" : "m6 9 6 6 6-6"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {sector.product && <ProductBox product={sector.product} weeks={weeks} />}
      {sector.waitlist && <WaitlistBox sector={sector.slug} waitlist={sector.waitlist} />}

      {sector.quote && (
        <figure className="mx-auto mt-12 max-w-[42rem] text-center text-ink">
          <blockquote className="text-balance font-display text-2xl font-bold leading-snug sm:text-3xl">“{sector.quote.words}”</blockquote>
          <figcaption className="mt-3 text-slate-700">
            {sector.quote.who}, {sector.quote.where}
          </figcaption>
        </figure>
      )}
    </div>
  );
}

const shortDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" });

function NewsTab({ news, title }: { news: News; title: string }) {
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
      <h2 className="font-display text-2xl font-bold text-ink">{title}</h2>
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
}: {
  quiz: QuizQuestion[];
  dayTitles: Record<number, string>;
  answers: number[];
  picked: number | null;
  onPick: (i: number) => void;
  onNext: () => void;
  onRestart: () => void;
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
                  {!ok && (q.day ? dayTitles[q.day] : q.tip) && (
                    <span className="block text-sm text-slate-700">{q.day ? `Day ${q.day}: ${dayTitles[q.day]}` : q.tip}</span>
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

function InterviewTab({ sector, onSave }: { sector: Sector; onSave: () => void }) {
  const { interview } = sector;
  const [shown, setShown] = useState(false);
  const answers = useRef<HTMLDivElement>(null);
  return (
    <>
      <h2 className="font-display text-2xl font-bold text-ink">Could you answer this out loud?</h2>
      <p className="font-display mt-4 rounded-2xl bg-lilac p-5 text-xl font-semibold leading-snug text-ink">{interview.question}</p>
      <p className="mt-5 font-bold text-ink">What a good answer covers</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink">
        {interview.checks.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      {interview.href ? (
        <>
          <p className="mt-5 max-w-[68ch] text-ink">
            The practice interview has five questions and takes about 6 minutes. Speak or type, and get a score with the one thing to fix first.
          </p>
          <a href={interview.href} onClick={() => { count("pm_day1_tap"); count("pm_day1_tap_taster"); }} className="btn btn-lilac mt-5">
            {PM_OPEN ? "Start the interview" : PM_SAVE}
          </a>
          <p className="mt-3 text-sm text-slate-700">{PM_OPEN ? "Free" : `Opens ${PM_OPENS}, free to start`}, for ages 18 and over.</p>
        </>
      ) : (
        interview.weak &&
        interview.strong && (
          <>
            {!shown ? (
              <>
                <p className="mt-5 max-w-[68ch] text-ink">Say your answer out loud first, then compare it with two others.</p>
                <button
                  type="button"
                  onClick={() => {
                    setShown(true);
                    count(`${sector.slug.replace(/-/g, "_")}_answers_shown`);
                    requestAnimationFrame(() => answers.current?.focus());
                  }}
                  className="btn btn-lilac mt-4"
                >
                  Show a weak and a strong answer
                </button>
              </>
            ) : (
              <div ref={answers} tabIndex={-1} className="mt-6 outline-none">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border-2 border-ink bg-violet-50 p-4">
                    <p className="font-bold text-ink">A weak answer</p>
                    <p className="mt-2 text-ink">{interview.weak}</p>
                  </div>
                  <div className="rounded-xl border-2 border-ink bg-mint p-4">
                    <p className="font-bold text-ink">A strong answer</p>
                    <p className="mt-2 text-ink">{interview.strong}</p>
                  </div>
                </div>
                <p className="mt-5 max-w-[68ch] text-ink">
                  {sector.waitlist?.name} will let you practise answers like this out loud and tell you what to fix. It isn&apos;t open yet.
                </p>
                <button type="button" onClick={onSave} className="btn btn-lilac mt-4">
                  {PM_SAVE}
                </button>
              </div>
            )}
          </>
        )
      )}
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

type BoxTab = "how" | "learn" | "months" | "start";
const BOX_TABS: { id: BoxTab; label: string; short: string; icon: ReactNode }[] = [
  { id: "how", label: "How it works", short: "How", icon: <path d="M4 6h16M4 12h10M4 18h6M17 15l3 3-3 3" /> },
  { id: "learn", label: "What you'll learn", short: "Learn", icon: <path d="M3 8l9-4 9 4-9 4-9-4Zm4 2v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5" /> },
  { id: "months", label: "Month by month", short: "Months", icon: <path d="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4" /> },
  { id: "start", label: "Get started", short: "Start", icon: <path d="M8 5v14l11-7L8 5Z" /> },
];

/** The Prepare Me box: what it is, in four short tabs. The way in sits under the last tab, Get started. */
function ProductBox({ product, weeks }: { product: NonNullable<Sector["product"]>; weeks: NonNullable<Sector["weeks"]> }) {
  const [tab, setTab] = useState<BoxTab>("how");
  const refs = useRef<Partial<Record<BoxTab, HTMLButtonElement | null>>>({});
  const tabRow = useRef<HTMLDivElement>(null);
  const next = BOX_TABS[BOX_TABS.findIndex((t) => t.id === tab) + 1];
  /** From the Next button: open the next tab, and bring the tabs back into view if the reader has scrolled past them. */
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

  return (
    <section className="mt-14" aria-labelledby="product">
      <h2 id="product" tabIndex={-1} className="scroll-mt-20 outline-none font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
        {product.name}
      </h2>
      <p className="mt-3 max-w-[56ch] text-lg text-slate-700">{product.summary}</p>

      <div ref={tabRow} role="tablist" aria-label="About Prepare Me" onKeyDown={onKey} className="mt-6 grid scroll-mt-24 grid-cols-4 gap-1.5 px-3 sm:gap-2 sm:px-5">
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

      <div className="pop overflow-hidden !rounded-xl text-ink">
        <div role="tabpanel" id="box-panel" aria-labelledby={`box-${tab}`} className="min-h-[19rem] p-5 sm:p-8">
          {tab === "how" && (
            <>
              <h3 className="text-xl font-bold">One small task a day, about 8 minutes</h3>
              <ol className="mt-5 grid gap-5 sm:grid-cols-2">
                {product.how.map((h, i) => (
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
          )}

          {tab === "learn" && (
            <>
              <h3 className="text-xl font-bold">The skills PM interviews test</h3>
              <dl className="mt-4 divide-y divide-slate-200">
                {product.learn.map((l) => (
                  <div key={l.skill} className="py-3 sm:flex sm:gap-6">
                    <dt className="font-bold text-ink sm:w-48 sm:flex-none">{l.skill}</dt>
                    <dd className="mt-1 text-slate-700 sm:mt-0">{l.covers}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-6 font-bold">Companies you&apos;ll practise on</h3>
              <dl className="mt-2 space-y-1">
                {product.companies.map((c) => (
                  <div key={c.from} className="sm:flex sm:gap-4">
                    <dt className="text-slate-500 sm:w-20 sm:flex-none">{c.from}</dt>
                    <dd className="text-slate-700">{c.names.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {tab === "months" && (
            <ol className="space-y-4">
              {product.months.map((m) => (
                <li key={m.month} className="rounded-lg border-2 border-ink p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-lg font-bold">
                      Month {m.month}: {m.title}
                    </h3>
                    <span className="rounded-full bg-lilac px-3 py-0.5 text-sm font-bold text-ink">{m.when}</span>
                  </div>
                  <ul className="mt-2 grid gap-x-6 gap-y-1 text-slate-700 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-2">
                    {m.weeks.map((w, i) => (
                      <li key={w}>
                        <span className="text-slate-500">Week {(m.month - 1) * 4 + i + 1}:</span> {w}
                      </li>
                    ))}
                  </ul>
                  {m.month === 1 && (
                    <details className="group mt-3">
                      <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold [&::-webkit-details-marker]:hidden">
                        See every day of Month 1
                        <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </summary>
                      <div className="mt-3 grid gap-5 sm:grid-cols-2">
                        {weeks.map((w) => (
                          <ul key={w.week} className="space-y-1 text-sm text-slate-700">
                            {w.days.map((d) => (
                              <li key={d.day} className="flex gap-3">
                                <span className="w-12 flex-none text-slate-500">Day {d.day}</span>
                                <span>{d.title}</span>
                              </li>
                            ))}
                          </ul>
                        ))}
                      </div>
                    </details>
                  )}
                </li>
              ))}
            </ol>
          )}

          {tab === "start" && (
            <>
              <h3 className="text-xl font-bold">How it works on your phone</h3>
              <ul className="mt-3 max-w-[60ch] list-disc space-y-2 pl-5 text-slate-700">
                {product.start.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <h3 className="mt-6 text-xl font-bold">What it costs</h3>
              <ul className="mt-3 max-w-[60ch] list-disc space-y-2 pl-5 text-slate-700">
                {product.cost.map((c) => (PM_OPEN ? c : c.replace(" Start now.", ""))).map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="mt-5 max-w-[60ch] text-slate-700">{product.about}</p>
            </>
          )}
        </div>

        {next ? (
          <div className="flex justify-end border-t-2 border-ink bg-slate-50 p-4 sm:px-8">
            <button type="button" onClick={() => go(next.id)} className="btn btn-primary w-full !py-3 sm:w-auto sm:!px-7">
              Next: {next.label}
              <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 border-t-2 border-ink bg-lilac p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8">
            <p className="text-sm text-ink">{PM_OPEN ? "Free, about 6 minutes. Then ₹299 a month." : `Opens ${PM_OPENS}. Week 1 is free, then ₹299 a month.`} For ages 18 and over.</p>
            <a href={product.href} onClick={() => { count("pm_day1_tap"); count("pm_day1_tap_course"); }} className="btn btn-primary w-full flex-none !py-4 text-lg sm:w-auto sm:!px-10">
              {PM_OPEN ? product.cta : PM_SAVE}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
