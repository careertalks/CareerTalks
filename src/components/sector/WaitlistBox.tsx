"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { Sector } from "@/lib/sectors/types";
import { count } from "./count";
import { HowPanel, LearnPanel, MonthCard, NextBar, useBoxTabs } from "./BoxTabs";

// Saved by Prepare Me (through our own /api/sector-waitlist), tagged with the career, so we can see which one to build next.
const PRIVACY = "https://prepare-me-pink.vercel.app/pm/privacy";

type State = "idle" | "saving" | "done" | "bad" | "error";

/** For careers whose Prepare Me isn't built yet: what it will be, and a place to save a spot. */
export default function WaitlistBox({ sector, waitlist }: { sector: string; waitlist: NonNullable<Sector["waitlist"]> }) {
  const [contact, setContact] = useState("");
  const { tab, go, next, row } = useBoxTabs(`About ${waitlist.name}`);
  const plan = waitlist.plan;
  const [state, setState] = useState<State>("idle");

  async function save(e: FormEvent) {
    e.preventDefault();
    if (state === "saving") return;
    setState("saving");
    try {
      const res = await fetch("/api/sector-waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ contact, sector }),
      });
      if (res.status === 400) return setState("bad");
      if (!res.ok) throw new Error();
      setState("done");
      count(`${sector.replace(/-/g, "_")}_waitlist_saved`);
    } catch {
      setState("error");
    }
  }

  return (
    <section className="mt-14" aria-labelledby="product">
      <h2 id="product" tabIndex={-1} className="scroll-mt-20 outline-none font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
        {waitlist.name}
      </h2>
      <p className="mt-3 max-w-[56ch] text-lg text-slate-700">{waitlist.summary}</p>

      {plan && row}

      <div className={`pop overflow-hidden !rounded-xl text-ink ${plan ? "" : "mt-6"}`}>
        {plan ? (
          <div role="tabpanel" id="box-panel" aria-labelledby={`box-${tab}`} className="min-h-[19rem] p-5 sm:p-8">
            {tab === "how" && <HowPanel heading="One small task a day, about 8 minutes" steps={plan.how} />}
            {tab === "learn" && <LearnPanel heading="The skills these interviews test" rows={plan.learn} />}
            {tab === "months" && (
              <>
                <p className="mb-4 max-w-[60ch] text-slate-700">This is the plan. We&apos;ll share dates once we start building.</p>
                <ol className="space-y-4">
                  {plan.months.map((m) => (
                    <MonthCard key={m.month} month={m.month} title={m.title} when="Planned" weeks={m.weeks}>
                      <p className="mt-3 rounded-lg bg-violet-50 p-3 text-sm text-ink">
                        <span className="font-bold">A question from this month:</span> {m.sample}
                      </p>
                    </MonthCard>
                  ))}
                </ol>
              </>
            )}
            {tab === "start" && <Jobs waitlist={waitlist} />}
          </div>
        ) : (
          <div className="p-5 sm:p-8">
            <Jobs waitlist={waitlist} />
          </div>
        )}

        {plan && next && <NextBar label={next.label} onClick={() => go(next.id)} />}

        {(!plan || !next) && (
        <div className="border-t-2 border-ink bg-lilac p-5 sm:px-8">
          {state === "done" ? (
            <p role="status" className="font-bold text-ink">
              Your place is saved. We&apos;ll message you once, when {waitlist.name} opens.
            </p>
          ) : (
            <form onSubmit={save} className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
              <label className="flex-1 text-sm font-bold text-ink">
                Your WhatsApp number or email
                <input
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (state === "bad" || state === "error") setState("idle");
                  }}
                  required
                  maxLength={120}
                  autoComplete="email"
                  className="mt-1 block w-full rounded-xl border-2 border-ink bg-white px-4 py-3 text-base font-normal text-ink"
                />
              </label>
              <button type="submit" disabled={state === "saving"} className="btn btn-primary w-full flex-none !py-3 sm:w-auto sm:!px-8">
                {state === "saving" ? "Saving…" : "Save your place"}
              </button>
            </form>
          )}
          <div aria-live="polite">
            {state === "bad" && <p className="mt-2 text-sm font-bold text-ink">That doesn&apos;t look like a WhatsApp number or an email. If you live outside India, put your country code first, like +44.</p>}
            {state === "error" && <p className="mt-2 text-sm font-bold text-ink">It didn&apos;t save. Please try again in a minute.</p>}
          </div>
          <p className="mt-3 text-sm text-ink">
            One message when it opens, nothing else. We delete your details once it opens, or within a year. For ages 18 and over.{" "}
            <a href={PRIVACY} className="underline underline-offset-4">
              Privacy
            </a>
          </p>
        </div>
        )}
      </div>
    </section>
  );
}

/** Which jobs it covers first, and why saving a place matters. */
function Jobs({ waitlist }: { waitlist: NonNullable<Sector["waitlist"]> }) {
  return (
    <>
      <h3 className="text-xl font-bold">It starts with the jobs most students apply for</h3>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
        {waitlist.jobs.map((j) => (
          <li key={j}>{j}</li>
        ))}
      </ul>
      <p className="mt-5 max-w-[60ch] text-slate-700">
        The more people save a place, the sooner we build it. We open careers in the order people ask for them.
      </p>
      {waitlist.pm && (
        <p className="mt-3 max-w-[60ch] text-slate-700">
          {waitlist.pm}{" "}
          <Link href="/careers/product-management" className="font-bold text-ink underline underline-offset-4">
            See PM practice
          </Link>
        </p>
      )}
    </>
  );
}
