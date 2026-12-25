"use client";

import type { Sector } from "@/lib/sectors/types";
import { count } from "./count";

/** How a sector's articles end: one real interview question that opens Day 1, instead of more reading. */
export default function ArticleEnd({ sector }: { sector: Sector }) {
  if (!sector.product) return <WaitlistEnd sector={sector} />;
  return (
    <section className="bg-paper pb-16" aria-labelledby="try-it">
      <div className="mx-auto max-w-[720px] px-5 sm:px-8">
        <div className="rounded-lg bg-forest-deep p-6 text-paper sm:p-9">
          <p className="text-paper/85">You&apos;ve read about it. An interviewer might ask you:</p>
          <h2 id="try-it" className="mt-3 font-display text-[1.6rem] leading-[1.25] sm:text-[2rem]">
            {sector.interview.question}
          </h2>
          <p className="mt-4 text-paper/85">
            Answer it, take four follow-up questions, and get a score with the one thing to fix first. Speak or type. It takes about 6 minutes.
          </p>
          <a
            href={sector.interview.href}
            onClick={() =>
              (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "pm_article_day1_tap")
            }
            className="mt-6 inline-block w-full rounded-md bg-marigold px-7 py-3.5 text-center text-lg font-semibold text-forest-deep hover:bg-marigold-soft sm:w-auto"
          >
            Answer it free
          </a>
          <p className="mt-4 text-sm text-paper/85">{sector.product.price} For ages 18 and over.</p>
        </div>
      </div>
    </section>
  );
}

/** Careers without a Prepare Me yet: the question, then the weak and strong answers on the career page. */
function WaitlistEnd({ sector }: { sector: Sector }) {
  return (
    <section className="bg-paper pb-16" aria-labelledby="try-it">
      <div className="mx-auto max-w-[720px] px-5 sm:px-8">
        <div className="rounded-lg bg-forest-deep p-6 text-paper sm:p-9">
          <p className="text-paper/85">You&apos;ve read about it. An interviewer might ask you:</p>
          <h2 id="try-it" className="mt-3 font-display text-[1.6rem] leading-[1.25] sm:text-[2rem]">
            {sector.interview.question}
          </h2>
          <p className="mt-4 text-paper/85">Say your answer out loud, then compare it with a weak answer and a strong one.</p>
          <a
            href={`/careers/${sector.slug}#interview`}
            onClick={() => count(`${sector.slug.replace(/-/g, "_")}_article_tap`)}
            className="mt-6 inline-block w-full rounded-md bg-marigold px-7 py-3.5 text-center text-lg font-semibold text-forest-deep hover:bg-marigold-soft sm:w-auto"
          >
            See both answers
          </a>
        </div>
      </div>
    </section>
  );
}
