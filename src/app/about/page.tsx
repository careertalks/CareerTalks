import type { Metadata } from "next";
import { shareCard } from "@/lib/share";
import Link from "next/link";

import { ecosystem, buildUtmUrl } from "@/lib/ecosystem-config";
import { HandUnderline } from "@/components/HandDrawn";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  openGraph: shareCard("/about", "About CareerTalks", "CareerTalks provides free, comprehensive career guidance for students and young professionals across 25 careers. Learn about our mission and approach."),
  title: "About CareerTalks",
  description:
    "CareerTalks provides free, comprehensive career guidance for students and young professionals across 25 careers. Learn about our mission and approach.",
};

export default function AboutPage() {
  return (
    <>
      <article className="bg-paper">
        <header className="border-b border-sage">
          <div className="max-w-[720px] mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-20">
            <h1 className="font-display text-[2.75rem] sm:text-[3.5rem] leading-[1.05] text-forest-deep">
              About CareerTalks
            </h1>
            <HandUnderline draw className="mt-2 h-3 w-40 text-marigold" />
            <p className="mt-5 text-xl text-ink-soft leading-[1.6]">
              Clear, honest career guidance for students and for anyone thinking about a
              change. No paywalls on the guides, no gatekeeping, no fluff.
            </p>
          </div>
        </header>

        <div className="max-w-[720px] mx-auto px-5 sm:px-8 py-12 sm:py-16 article-content">
          <p>
            CareerTalks began with a simple frustration: most career advice is either too
            generic to use, locked behind expensive coaching, or written in jargon nobody
            reads.
          </p>
          <p>
            We think everyone deserves clear, practical information about work, whether
            you are in Class 9 wondering what to study, in college choosing an internship,
            or ten years into a job and wondering what&apos;s next.
          </p>

          <h2>What you&apos;ll find here</h2>
          <p>We cover 25 careers in four groups. For most of them there are:</p>
          <ul>
            <li><strong>Plain guides</strong> to what the work involves day to day.</li>
            <li><strong>Skill roadmaps</strong> that say what to learn, and in what order.</li>
            <li><strong>Ways in:</strong> the usual routes people take into the field.</li>
            <li><strong>Pay and job-market context</strong>, so you can plan with open eyes.</li>
          </ul>

          <h2>The four groups</h2>
          <ul>
            <li><strong>Tech &amp; Data:</strong> AI and data, software, FinTech, telecom, product management.</li>
            <li><strong>Business &amp; Commerce:</strong> business and startups, retail and logistics, digital marketing, real estate, hospitality, finance, sales, consulting.</li>
            <li><strong>Science &amp; Health:</strong> biotech, clean tech, healthcare, automotive, core engineering.</li>
            <li><strong>People &amp; Creative:</strong> law, fashion, HR, architecture, education, creative arts, UX design.</li>
          </ul>

          <h2>What&apos;s free, and what isn&apos;t</h2>
          <p>
            Every guide, article and tool on CareerTalks is free to read and use, with no
            sign-up. That will not change.
          </p>
          <p>
            Prepare Me, our interview practice app, is a separate product. Week 1 is free,
            and after that it costs ₹299 a month. We always say which part is paid before you
            start.
          </p>

          <h2>Our sister sites</h2>
          <p>
            CareerTalks sits alongside{" "}
            <a href={buildUtmUrl(ecosystem.tpg.url, "strip")} target="_blank" rel="noopener noreferrer">
              The Practise Ground
            </a>
            , free quizzes and language practice for school students, and{" "}
            <a href={buildUtmUrl(ecosystem.aitt.url, "strip")} target="_blank" rel="noopener noreferrer">
              AI Think Tank
            </a>
            , which helps people feel confident with AI.
          </p>
        </div>

        <div className="max-w-[720px] mx-auto px-5 sm:px-8 pb-16 flex flex-wrap items-center gap-6">
          <Link
            href="/#careers"
            className="px-6 py-3.5 rounded-md bg-forest text-paper font-semibold hover:bg-forest-deep transition-colors"
          >
            Browse the 25 careers
          </Link>
          <Link href="/faq" className="ink-link font-semibold text-forest">
            Read the FAQ
          </Link>
        </div>
      </article>

    </>
  );
}
